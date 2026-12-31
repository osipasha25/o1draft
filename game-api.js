const gameServer=location.hostname==='o1draft.onrender.com'
 ?'https://o1draft-online.onrender.com'
 :''
let gameServerReady=false
let gameSocket
let reconnectAfter=0
let reconnectDelay=30_000
let requestId=0
const waitingRequests=new Map()
const connectionFailure=message=>Object.assign(Error(message),{transient:true})

function connectGameSocket(){
 if(gameSocket)return gameSocket
 if(Date.now()<reconnectAfter)return
 const url=new URL('/game-socket',gameServer||location.origin)
 url.protocol=url.protocol==='https:'?'wss:':'ws:'
 try{gameSocket=new WebSocket(url)}catch{return}
 const socket=gameSocket
 const handshakeTimer=setTimeout(()=>socket.close(),3500)
 socket.addEventListener('open',()=>{clearTimeout(handshakeTimer);gameServerReady=true})
 socket.addEventListener('message',event=>{
  let reply
  try{reply=JSON.parse(event.data)}catch{return}
  if(reply?.event==='parkour-positions'&&gameSocket===socket){
   window.dispatchEvent(new CustomEvent('parkour-positions',{detail:reply}))
   return
  }
  const request=waitingRequests.get(reply?.id)
  if(request?.socket===socket){
   reconnectDelay=30_000
   request.finish(reply.result)
  }
 })
 socket.addEventListener('close',()=>{
  clearTimeout(handshakeTimer)
  if(gameSocket===socket){
   gameSocket=undefined
   reconnectAfter=Date.now()+reconnectDelay
   reconnectDelay=Math.min(reconnectDelay*2,120_000)
  }
  for(const request of waitingRequests.values())if(request.socket===socket)request.finish()
 })
 return socket
}

function streamGamePosition(round,pos){
 if(gameSocket?.readyState!==WebSocket.OPEN||gameSocket.bufferedAmount>4096)return false
 try{gameSocket.send(JSON.stringify({event:'parkour-position',round,pos}));return true}catch{return false}
}

function waitForGameSocket(socket){
 if(socket?.readyState===WebSocket.OPEN)return Promise.resolve(true)
 if(socket?.readyState!==WebSocket.CONNECTING)return Promise.resolve(false)
 return new Promise(resolve=>{
  const finish=()=>{
   clearTimeout(timer)
   socket.removeEventListener('open',finish)
   socket.removeEventListener('close',finish)
   resolve(socket.readyState===WebSocket.OPEN)
  }
  const timer=setTimeout(finish,260)
  socket.addEventListener('open',finish)
  socket.addEventListener('close',finish)
 })
}

function socketRequest(socket,path,data,timeout){
 return new Promise((resolve,reject)=>{
  const id=++requestId
  const finish=result=>{
   clearTimeout(timer)
   waitingRequests.delete(id)
   if(!result||typeof result!=='object')reject(connectionFailure('Oyun bağlantısı kesildi. Tekrar dene.'))
   else if(result.error)reject(Error(result.error))
   else resolve(result)
  }
  const timer=setTimeout(()=>{finish();socket.close()},timeout)
  waitingRequests.set(id,{socket,finish})
  try{socket.send(JSON.stringify({id,path,data}))}catch{finish();socket.close()}
 })
}

async function requestGame(path,data){
 if(location.protocol==='file:'){
  throw Error('Çevrimiçi oyun için Baslat.cmd ile O1 Draft sunucusunu aç.')
 }
 // Retrying a heartbeat or current input is safe. Room creation and game moves
 // can already have been applied if a connection dies before the reply.
 const retryable=data?.key&&(
  (path==='/room'&&!data.action)||
  (path==='/paint-arena'&&data.action==='move')||
  (path==='/word-chain'&&data.action==='poll')||
  (path==='/draw'&&data.action==='read')||
  (path==='/duel'&&!data.action)||
  (path==='/draft-room'&&!data.messages?.length)
 )
 if(typeof WebSocket!=='undefined'){
  const socket=connectGameSocket()
  if(await waitForGameSocket(socket)){
   try{return await socketRequest(socket,path,data,retryable?1600:6000)}
   catch(error){if(!retryable||!error.transient)throw error}
  }
 }
 return requestGameHttp(path,data)
}

async function requestGameHttp(path,data){
 let response
 try{
  response=await fetch(gameServer+path,{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify(data),
   signal:AbortSignal.timeout(gameServer&&!gameServerReady?65000:6000)
  })
 }catch{
  throw connectionFailure('Oyun sunucusuna bağlanılamadı. Biraz sonra tekrar dene.')
 }

 if(response.status>=500||!response.headers.get('content-type')?.includes('application/json')){
  throw connectionFailure('Oyun sunucusuna ulaşılamıyor. Bağlantı düzelince tekrar dene.')
 }
 let result
 try{result=await response.json()}
 catch{throw connectionFailure('Oyun sunucusundan eksik yanıt geldi. Tekrar dene.')}
 if(!result||typeof result!=='object'){
  throw connectionFailure('Oyun sunucusundan geçersiz yanıt geldi.')
 }
 gameServerReady=true
 if(result.error)throw Error(result.error)
 if(!response.ok)throw Error('Oyun sunucusu isteği tamamlayamadı.')
 return result
}

const gameServer=location.hostname==='o1draft.onrender.com'
 ?'https://o1draft-online.onrender.com'
 :''
let gameServerReady=false
let gameSocket
let reconnectAfter=0
let requestId=0
const waitingRequests=new Map()
const connectionFailure=message=>Object.assign(Error(message),{transient:true})

function connectGameSocket(){
 if(gameSocket?.readyState<=WebSocket.OPEN)return gameSocket
 if(Date.now()<reconnectAfter)return
 const url=new URL('/game-socket',gameServer||location.origin)
 url.protocol=url.protocol==='https:'?'wss:':'ws:'
 try{gameSocket=new WebSocket(url)}catch{return}
 const socket=gameSocket
 socket.addEventListener('open',()=>{gameServerReady=true})
 socket.addEventListener('message',event=>{
  let reply
  try{reply=JSON.parse(event.data)}catch{return}
  waitingRequests.get(reply?.id)?.finish(reply.result)
 })
 socket.addEventListener('close',()=>{
  if(gameSocket===socket){
   gameSocket=undefined
   reconnectAfter=Date.now()+4000
  }
  for(const request of waitingRequests.values())if(request.socket===socket)request.finish()
 })
 return socket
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
  const timer=setTimeout(finish,420)
  socket.addEventListener('open',finish)
  socket.addEventListener('close',finish)
 })
}

function socketRequest(socket,path,data){
 return new Promise((resolve,reject)=>{
  const id=++requestId
  const finish=result=>{
   clearTimeout(timer)
   waitingRequests.delete(id)
   if(!result||typeof result!=='object')reject(connectionFailure('Oyun bağlantısı kesildi. Tekrar dene.'))
   else if(result.error)reject(Error(result.error))
   else resolve(result)
  }
  const timer=setTimeout(()=>{finish();socket.close()},6000)
  waitingRequests.set(id,{socket,finish})
  try{socket.send(JSON.stringify({id,path,data}))}catch{finish()}
 })
}

async function requestGame(path,data){
 if(location.protocol==='file:'){
  throw Error('Çevrimiçi oyun için Baslat.cmd ile O1 Draft sunucusunu aç.')
 }
 if(typeof WebSocket!=='undefined'){
  const socket=connectGameSocket()
  if(await waitForGameSocket(socket))return socketRequest(socket,path,data)
 }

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

 if(!response.headers.get('content-type')?.includes('application/json')){
  throw Error('Oyun sunucusu hazır değil. Biraz sonra tekrar dene.')
 }
 let result
 try{result=await response.json()}
 catch{throw Error('Oyun sunucusundan eksik yanıt geldi. Tekrar dene.')}
 if(!result||typeof result!=='object'){
  throw Error('Oyun sunucusundan geçersiz yanıt geldi.')
 }
 gameServerReady=true
 if(result.error)throw Error(result.error)
 if(!response.ok)throw Error('Oyun sunucusu isteği tamamlayamadı.')
 return result
}

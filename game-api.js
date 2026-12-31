const gameServer=location.hostname==='o1draft.onrender.com'
 ?'https://o1draft-online.onrender.com'
 :''
let gameServerReady=false

async function requestGame(path,data){
 if(location.protocol==='file:'){
  throw Error('Çevrimiçi oyun için Baslat.cmd ile O1 Draft sunucusunu aç.')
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
  throw Error('Oyun sunucusuna bağlanılamadı. Biraz sonra tekrar dene.')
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

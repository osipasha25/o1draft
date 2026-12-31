const {randomBytes,randomInt,randomUUID,scryptSync,timingSafeEqual}=require('node:crypto')
const {readFileSync}=require('node:fs')
const {Chess}=require('./vendor/package/dist/cjs/chess.js')
const games=new Map(),attempts=new Map()
const error=message=>({error:message})
function online(data){
 const {game,action,code,key}=data
 if(!['chess','arena'].includes(game))return error('Oyun bulunamadı.')
 const nick=String(data.nick||'').trim().slice(0,20)
 let room=games.get(code)
 if(action==='create'){
 if(games.size>=100)return error('Oda sınırına ulaşıldı.')
 let id
 do{
  id=game==='chess'?String(randomInt(1000,10000)):randomBytes(4).toString('hex').toUpperCase()
 }while(games.has(id))
 room={code:id,game,players:[randomUUID()],time:Date.now(),moves:[],input:[],picks:[]}
 if(game==='chess'){
  room.board=new Chess()
  room.names=[nick||'Beyaz']
  room.offer=null
  room.serial=0
 }
 games.set(id,room)
 return reply(room,0)
 }
 if(!room||room.game!==game)return error('Oda bulunamadı.')
 if(action==='join'){
 if(room.players.length!==1||room.result)return error('Oda dolu.')
 room.players.push(randomUUID())
 if(room.board){room.names.push(nick||'Siyah');room.serial++}
 return reply(room,1)
 }
 const side=room.players.indexOf(key)
 if(side===-1)return error('Odaya yeniden katıl.')
 room.time=Date.now()
 if(room.board&&['offer','accept','decline','resign','move'].includes(action)){
  if(room.result||room.board.isGameOver())return error('Maç sona erdi.')
  if(action==='resign'){
   room.result=room.players.length===1?'Oda kapandı':room.names[1-side]+' kazandı · Terk'
   room.offer=null
   room.serial++
  }else if(room.players.length<2)return error('Rakip bekleniyor.')
  if(action==='offer'&&room.offer===null){room.offer=side;room.serial++}
  if(['accept','decline'].includes(action)&&room.offer===1-side&&data.serial===room.serial){
   if(action==='accept')room.result='Anlaşmayla beraberlik'
   room.offer=null
   room.serial++
  }
 }
 if(action==='move'){
 if(!room.board||room.players.length!==2||room.board.isGameOver()||room.board.turn()!==(side?'b':'w')||data.revision!==room.moves.length)return error('Bu hamle artık geçerli değil.')
 try{room.moves.push(room.board.move(data.move).san);room.offer=null;room.serial++}catch{return error('Geçersiz hamle.')}
 }
 if(game==='arena'){
 const rosterSizes=[7,6,7,3,3,3,3,3,3,3,3,3,3,3,3,4,3,3,3,3,3]
 if(Array.isArray(data.pick)&&data.pick.length===2&&!room.state){
  const [team,player]=data.pick
  if(Number.isInteger(team)&&Number.isInteger(player)&&team>=0&&team<rosterSizes.length&&player>=0&&player<rosterSizes[team]){
   room.picks[side]=data.pick
  }
 }
 if(side===1&&Array.isArray(data.input)){
 room.input=data.input.filter(k=>['ArrowUp','ArrowLeft','ArrowRight','Enter','NumpadEnter'].includes(k))
 room.inputTime=Date.now()
 }
 if(side===0&&room.picks[0]&&room.picks[1]&&data.state&&typeof data.state==='object')room.state=data.state
 }
 return reply(room,side)
}
function reply(room,side){
 return {serial:room.serial,names:room.names,offer:room.offer,result:room.result,code:room.code,key:room.players[side],side,ready:room.players.length===2,moves:room.moves,picks:room.picks,input:Date.now()-room.inputTime<1000?room.input:[],state:room.state}
}
function authenticate(password,ip){
 const now=Date.now(),attempt=attempts.get(ip)
 if(attempt&&attempt.until>now&&attempt.count>=5)return false
 attempts.set(ip,{count:attempt?.until>now?attempt.count+1:1,until:attempt?.until>now?attempt.until:now+60000})
 if(typeof password!=='string'||password.length>128)return false
 let secret
 try{secret=JSON.parse(readFileSync(__dirname+'/.admin-secret','utf8'))}catch{return false}
 const valid=timingSafeEqual(scryptSync(password,secret.salt,32),Buffer.from(secret.hash,'hex'))
 if(valid)attempts.delete(ip)
 return valid
}
function activeGames(){
 return [...games.values()].map(r=>({game:r.game,code:r.code,count:r.players.length}))
}
setInterval(()=>{
 for(const [code,room] of games)if(Date.now()-room.time>600000)games.delete(code)
 for(const [ip,attempt] of attempts)if(Date.now()>attempt.until)attempts.delete(ip)
},30000).unref()
module.exports={online,authenticate,activeGames}

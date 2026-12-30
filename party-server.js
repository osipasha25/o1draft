const {randomBytes,randomUUID}=require('node:crypto')
const drawingRooms=new Map(),draftRooms=new Map()
const words=['uçurtma','kaplumbağa','mikroskop','denizaltı','çaydanlık','roket','pusula','kardan adam','bisiklet','rüzgâr gülü','piyano','ahtapot','fener','şemsiye','dondurma','gökkuşağı']
const clean=value=>String(value??'').trim()
const normalized=value=>clean(value).toLocaleLowerCase('tr').normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/ı/g,'i')
const expire=rooms=>{
 for(const [code,room] of rooms)if(Date.now()-room.touched>45*60*1000)rooms.delete(code)
}
function drawing(data){
 expire(drawingRooms)
 let code=clean(data.code).toUpperCase(),room=drawingRooms.get(code),key=data.key
 if(data.action==='create'){
  if(drawingRooms.size>=100)return {error:'Oda sınırına ulaşıldı.'}
  do{code=randomBytes(3).toString('hex').toUpperCase()}while(drawingRooms.has(code))
  room={players:new Map(),segments:[],revision:0,round:0,touched:Date.now()}
  drawingRooms.set(code,room)
 }
 if(!room)return {error:'Oda bulunamadı.'}
 if(['create','join'].includes(data.action)){
  const name=clean(data.name).slice(0,24)
  if(!name||room.players.size>=8)return {error:'Geçerli bir ad gir veya başka bir odaya katıl.'}
  key=randomUUID()
  room.players.set(key,{name,score:0,correct:false})
 }
 const player=room.players.get(key)
 if(!player)return {error:'Odaya tekrar katıl.'}
 room.touched=Date.now()
 const ids=[...room.players.keys()],host=ids[0]===key
 if(room.until&&Date.now()>=room.until)room.until=0
 if(data.action==='start'&&host&&!room.until&&ids.length>=2){
  room.artist=ids[room.round%ids.length]
  room.round++
  const available=words.filter(word=>word!==room.word)
  room.word=available[Math.floor(Math.random()*available.length)]
  room.until=Date.now()+70000
  room.segments=[]
  room.revision++
  for(const member of room.players.values())member.correct=false
 }
 const artist=room.artist===key
 if(room.until&&artist&&data.action==='clear'){room.segments=[];room.revision++}
 if(room.until&&artist&&data.action==='draw'&&Array.isArray(data.lines)){
  for(const line of data.lines.slice(0,96)){
   if(Array.isArray(line)&&line.length===6&&line.slice(0,4).every(v=>Number.isFinite(v)&&v>=0&&v<=1)&&/^#[0-9a-f]{6}$/i.test(line[4])&&[3,7,14].includes(line[5])&&room.segments.length<4000)room.segments.push(line)
  }
 }
 let feedback=''
 if(room.until&&!artist&&!player.correct&&data.action==='guess'){
  if(normalized(data.guess)===normalized(room.word)){
   player.correct=true;player.score+=100+Math.floor((room.until-Date.now())/1000)
   room.players.get(room.artist).score+=30
   if([...room.players].every(([id,member])=>id===room.artist||member.correct))room.until=0
   feedback='Doğru tahmin!'
  }else feedback='Tekrar dene.'
 }
 const same=room.revision===data.revision
 return {code,key,host,artist,round:room.round,revision:room.revision,until:room.until,word:artist||!room.until?room.word:null,letters:room.word?.length,artistName:room.players.get(room.artist)?.name,correct:player.correct,players:[...room.players.values()],feedback,lines:room.segments.slice(same?Math.max(0,Number(data.cursor)||0):0),cursor:room.segments.length}
}
function draftRelay(data){
 expire(draftRooms)
 const code=clean(data.code),sender=clean(data.sender).slice(0,96)
 if(!/^\d{6}$/.test(code)||!sender)return {error:'Geçersiz oda.'}
 let room=draftRooms.get(code)
 if(!room){
  if(data.role!=='host'||draftRooms.size>=100)return {error:'Oda bulunamadı.'}
  room={touched:Date.now(),sequence:0,messages:[],keys:new Map()}
  draftRooms.set(code,room)
 }
 let key=data.key
 if(!key){
  if(room.keys.size>=24)return {error:'Oda dolu.'}
  key=randomUUID()
  room.keys.set(key,sender)
 }
 if(room.keys.get(key)!==sender)return {error:'Odaya tekrar katıl.'}
 room.touched=Date.now()
 const queue=Array.isArray(data.messages)?data.messages.slice(0,12):[]
 for(const message of queue){
  if(message&&typeof message.type==='string'&&JSON.stringify(message).length<200000){
   room.messages.push({id:++room.sequence,body:{...message,senderId:sender,roomCode:code}})
  }
 }
 if(room.messages.length>48)room.messages.splice(0,room.messages.length-48)
 return {key,cursor:room.sequence,messages:room.messages.filter(m=>m.id>Number(data.cursor||0)&&m.body.senderId!==sender).map(m=>m.body)}
}
module.exports={drawing,draftRelay}

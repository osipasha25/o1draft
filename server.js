const {drawing,draftRelay}=require('./party-server.js')
const {wordChain,activeWordRooms}=require('./son-harf-server.js')
const {paintArena,activePaintRooms}=require('./renk-server.js')
const {attachGameSocket}=require('./game-socket.js')
const http=require('node:http'),fs=require('node:fs'),os=require('node:os'),crypto=require('node:crypto')
const {online,authenticate,activeGames}=require('./online-server.js')
const rooms=new Map(),maps=require('./parkur/maps.js')
const files=['admin.js','online.js','chess.html','chess.css','chess-ui.js','vendor/package/dist/cjs/chess.js','o1.png','quiz-host.png','futdraft/draft.html','futdraft/data.js','futdraft/draft.js','futdraft/draft.css',...Array.from({length:6},(_,i)=>'oyuncular/yeni-'+i+'.png'),'index.html','site.css','apex.png','arena.png','milyoner.jpg','arena.html','arena.css','footballers.js',...['gs','fb','bjk','ts','erz','diy'].map(t=>'oyuncular/'+t+'-2d.png'),'arena.js','milyoner.html','milyoner.css','milyoner-questions.js','milyoner.js','fx.js',...['index.html','style.css','effects.js','art.js','sky.js','maps.js','game.js','room.js','three.min.js'].map(s=>'parkur/'+s)]


files.push(...["oyuncular/optimize-portreler/galatasaray/abdulkerim.webp","oyuncular/O1Draft-Portreler/galatasaray/abdulkerim.webp","oyuncular/optimize-portreler/galatasaray/deniz-gul.webp","oyuncular/O1Draft-Portreler/galatasaray/deniz-gul.webp","oyuncular/optimize-portreler/galatasaray/baris-alper.webp","oyuncular/O1Draft-Portreler/galatasaray/baris-alper.webp","oyuncular/optimize-portreler/galatasaray/leroy-sane.webp","oyuncular/O1Draft-Portreler/galatasaray/leroy-sane.webp","oyuncular/optimize-portreler/galatasaray/osimhen.webp","oyuncular/O1Draft-Portreler/galatasaray/osimhen.webp","oyuncular/optimize-portreler/galatasaray/rafa-leao.webp","oyuncular/O1Draft-Portreler/galatasaray/rafa-leao.webp","oyuncular/optimize-portreler/galatasaray/alexey-batrakov.webp","oyuncular/O1Draft-Portreler/galatasaray/alexey-batrakov.webp","oyuncular/optimize-portreler/fenerbahce/marco-asensio.webp","oyuncular/O1Draft-Portreler/fenerbahce/marco-asensio.webp","oyuncular/optimize-portreler/fenerbahce/skriniar.webp","oyuncular/O1Draft-Portreler/fenerbahce/skriniar.webp","oyuncular/optimize-portreler/fenerbahce/jayden-oosterwolde.webp","oyuncular/O1Draft-Portreler/fenerbahce/jayden-oosterwolde.webp","oyuncular/optimize-portreler/fenerbahce/mason-greenwood.webp","oyuncular/O1Draft-Portreler/fenerbahce/mason-greenwood.webp","oyuncular/optimize-portreler/fenerbahce/oguz-aydin.webp","oyuncular/O1Draft-Portreler/fenerbahce/oguz-aydin.webp","oyuncular/optimize-portreler/fenerbahce/archie-brown.webp","oyuncular/O1Draft-Portreler/fenerbahce/archie-brown.webp","oyuncular/optimize-portreler/besiktas/amir-murillo.webp","oyuncular/O1Draft-Portreler/besiktas/amir-murillo.webp","oyuncular/optimize-portreler/besiktas/olaitan.webp","oyuncular/O1Draft-Portreler/besiktas/olaitan.webp","oyuncular/optimize-portreler/besiktas/ilhan-fakili.webp","oyuncular/O1Draft-Portreler/besiktas/ilhan-fakili.webp","oyuncular/optimize-portreler/besiktas/nubel.webp","oyuncular/O1Draft-Portreler/besiktas/nubel.webp","oyuncular/optimize-portreler/besiktas/trossard.webp","oyuncular/O1Draft-Portreler/besiktas/trossard.webp","oyuncular/optimize-portreler/besiktas/vlahovic.webp","oyuncular/O1Draft-Portreler/besiktas/vlahovic.webp","oyuncular/optimize-portreler/besiktas/orkun-kokcu.webp","oyuncular/O1Draft-Portreler/besiktas/orkun-kokcu.webp","oyuncular/optimize-portreler/trabzonspor/salah.webp","oyuncular/O1Draft-Portreler/trabzonspor/salah.webp","oyuncular/optimize-portreler/trabzonspor/richarlison.webp","oyuncular/O1Draft-Portreler/trabzonspor/richarlison.webp","oyuncular/optimize-portreler/trabzonspor/ernest-muci.webp","oyuncular/O1Draft-Portreler/trabzonspor/ernest-muci.webp","oyuncular/optimize-portreler/erzurumspor/eren-tozlu.webp","oyuncular/O1Draft-Portreler/erzurumspor/eren-tozlu.webp","oyuncular/optimize-portreler/erzurumspor/mustafa-fettahoglu.webp","oyuncular/O1Draft-Portreler/erzurumspor/mustafa-fettahoglu.webp","oyuncular/optimize-portreler/erzurumspor/miguel-cardoso.webp","oyuncular/O1Draft-Portreler/erzurumspor/miguel-cardoso.webp","oyuncular/optimize-portreler/diyarbakir/gift-orban.webp","oyuncular/O1Draft-Portreler/diyarbakir/gift-orban.webp","oyuncular/optimize-portreler/diyarbakir/dia-saba.webp","oyuncular/O1Draft-Portreler/diyarbakir/dia-saba.webp","oyuncular/optimize-portreler/diyarbakir/alban-lafont.webp","oyuncular/O1Draft-Portreler/diyarbakir/alban-lafont.webp","oyuncular/optimize-portreler/corum-fk/cengiz-under.webp","oyuncular/O1Draft-Portreler/corum-fk/cengiz-under.webp","oyuncular/optimize-portreler/corum-fk/caglar-soyuncu.webp","oyuncular/O1Draft-Portreler/corum-fk/caglar-soyuncu.webp","oyuncular/optimize-portreler/corum-fk/moukoko.webp","oyuncular/O1Draft-Portreler/corum-fk/moukoko.webp","oyuncular/optimize-portreler/real-madrid/arda-guler.webp","oyuncular/O1Draft-Portreler/real-madrid/arda-guler.webp","oyuncular/optimize-portreler/real-madrid/mbappe.webp","oyuncular/O1Draft-Portreler/real-madrid/mbappe.webp","oyuncular/optimize-portreler/real-madrid/bellingham.webp","oyuncular/O1Draft-Portreler/real-madrid/bellingham.webp","oyuncular/optimize-portreler/barcelona/raphinha.webp","oyuncular/O1Draft-Portreler/barcelona/raphinha.webp","oyuncular/optimize-portreler/barcelona/yamal.webp","oyuncular/O1Draft-Portreler/barcelona/yamal.webp","oyuncular/optimize-portreler/barcelona/pedri.webp","oyuncular/O1Draft-Portreler/barcelona/pedri.webp","oyuncular/optimize-portreler/rizespor/qazim-laci.webp","oyuncular/O1Draft-Portreler/rizespor/qazim-laci.webp","oyuncular/optimize-portreler/rizespor/ali-sowe.webp","oyuncular/O1Draft-Portreler/rizespor/ali-sowe.webp","oyuncular/optimize-portreler/rizespor/taha-sahin.webp","oyuncular/O1Draft-Portreler/rizespor/taha-sahin.webp","oyuncular/optimize-portreler/bayern-munih/harry-kane.webp","oyuncular/O1Draft-Portreler/bayern-munih/harry-kane.webp","oyuncular/optimize-portreler/bayern-munih/olise.webp","oyuncular/O1Draft-Portreler/bayern-munih/olise.webp","oyuncular/optimize-portreler/bayern-munih/kimmich.webp","oyuncular/O1Draft-Portreler/bayern-munih/kimmich.webp","oyuncular/optimize-portreler/al-nasr/ronaldo.webp","oyuncular/O1Draft-Portreler/al-nasr/ronaldo.webp","oyuncular/optimize-portreler/al-nasr/sadio-mane.webp","oyuncular/O1Draft-Portreler/al-nasr/sadio-mane.webp","oyuncular/optimize-portreler/al-nasr/joao-felix.webp","oyuncular/O1Draft-Portreler/al-nasr/joao-felix.webp","oyuncular/optimize-portreler/inter-miami/messi.webp","oyuncular/O1Draft-Portreler/inter-miami/messi.webp","oyuncular/optimize-portreler/inter-miami/luis-suarez.webp","oyuncular/O1Draft-Portreler/inter-miami/luis-suarez.webp","oyuncular/optimize-portreler/inter-miami/casemiro.webp","oyuncular/O1Draft-Portreler/inter-miami/casemiro.webp","oyuncular/optimize-portreler/manchester-united/matheus-cunha.webp","oyuncular/O1Draft-Portreler/manchester-united/matheus-cunha.webp","oyuncular/optimize-portreler/manchester-united/bruno-fernandes.webp","oyuncular/O1Draft-Portreler/manchester-united/bruno-fernandes.webp","oyuncular/optimize-portreler/manchester-united/marcus-rashford.webp","oyuncular/O1Draft-Portreler/manchester-united/marcus-rashford.webp","oyuncular/optimize-portreler/psg/desire-doue.webp","oyuncular/O1Draft-Portreler/psg/desire-doue.webp","oyuncular/optimize-portreler/psg/ousmane-dembele.webp","oyuncular/O1Draft-Portreler/psg/ousmane-dembele.webp","oyuncular/optimize-portreler/psg/khvicha-kvaratskhelia.webp","oyuncular/O1Draft-Portreler/psg/khvicha-kvaratskhelia.webp","oyuncular/optimize-portreler/diger/neymar.webp","oyuncular/O1Draft-Portreler/diger/neymar.webp","oyuncular/optimize-portreler/diger/erling-haaland.webp","oyuncular/O1Draft-Portreler/diger/erling-haaland.webp","oyuncular/optimize-portreler/diger/cole-palmer.webp","oyuncular/O1Draft-Portreler/diger/cole-palmer.webp","oyuncular/optimize-portreler/diger/morgan-rogers.webp","oyuncular/O1Draft-Portreler/diger/morgan-rogers.webp","oyuncular/O1Draft-Portreler/index.html","oyuncular/O1Draft-Portreler/kadro.json"])
files.push(...["oyuncular/optimize-portreler/getafe/enes-unal.webp","oyuncular/optimize-portreler/getafe/ivan-azon.webp","oyuncular/optimize-portreler/getafe/dani-carvajal.webp","oyuncular/optimize-portreler/deportivo-a-coruna/pierre-emerick-aubameyang.webp","oyuncular/optimize-portreler/deportivo-a-coruna/angelino.webp","oyuncular/optimize-portreler/deportivo-a-coruna/adama-traore.webp","oyuncular/optimize-portreler/villarreal/georges-mikautadze.webp","oyuncular/optimize-portreler/villarreal/ilias-akhomach.webp","oyuncular/optimize-portreler/villarreal/nicolas-pepe.webp","oyuncular/optimize-portreler/real-betis/antony.webp","oyuncular/optimize-portreler/real-betis/isco.webp","oyuncular/optimize-portreler/real-betis/troy-parrott.webp","oyuncular/optimize-portreler/atletico-madrid/julian-alvarez.webp","oyuncular/optimize-portreler/atletico-madrid/marcos-llorente.webp","oyuncular/optimize-portreler/atletico-madrid/alexander-sorloth.webp"])
files.push('kariyer.html','career.js','career.css','career-cover-v1.webp','chess-cover-v1.webp','drawing-cover-v1.webp','draft-cover-v1.webp','quiz-cover-v1.webp','clean-urls.js','game-api.js','live-site.js','mobile.css','touch-input.js','ciz-bul.html','ciz-bul.css','ciz-bul.js','lobby.css','chess-cover.webp','draft-cover.webp','drawing-cover.webp')
const types={webp:'image/webp',html:'text/html; charset=utf-8',js:'application/javascript; charset=utf-8',css:'text/css',png:'image/png',jpg:'image/jpeg'}
function tally(r){
 const votes=Array(maps.length).fill(0)
 for(const p of r.players.values())if(p.vote>=0)votes[p.vote]++
 return votes
}
function advance(r,now){
 if(!r.end||now<r.end)return
 const votes=tally(r),max=Math.max(...votes)
 const winners=votes.flatMap((v,i)=>v===max?[i]:[])
 r.map=max?winners[crypto.randomInt(winners.length)]:(r.map+1)%maps.length
 r.round++;r.end=0;r.start=now
 for(const p of r.players.values()){p.vote=-1;p.pos=null}
}
const parkourReconnectGrace=60000
setInterval(()=>{
 const now=Date.now()
 for(const [code,r] of rooms){
 for(const [key,p] of r.players)if(now-p.seen>parkourReconnectGrace)r.players.delete(key)
 if(!r.players.size)rooms.delete(code)
 else advance(r,now)
 }
},1000)
function api(data){
 const now=Date.now()
 let {code,key,action}=data
 const nick=typeof data.nick==='string'?data.nick.trim():''
 if(['create','join','public'].includes(action)&&(!/^[\p{L}\p{N}_ -]{1,16}$/u.test(nick)))return {error:'Geçerli bir oyuncu adı gir.'}
 if(action==='public'){
 code='APEX'
 const publicRoom=rooms.get(code)
 const occupied=publicRoom&&[...publicRoom.players.values()].some(player=>now-player.seen<=parkourReconnectGrace)
 if(!occupied){
  rooms.set(code,{players:new Map(),map:crypto.randomInt(maps.length),start:now,end:0,round:1,serial:0})
 }
 }
 if(action==='create'){
 if(rooms.size>=64)return {error:'Oda sınırına ulaşıldı.'}
 do{code=crypto.randomBytes(3).toString('hex').slice(0,5).toUpperCase()}while(rooms.has(code))
 rooms.set(code,{players:new Map(),map:0,start:now,end:0,round:1,serial:0})
 }
 const r=rooms.get(code)
 if(!r)return {error:'Oda bulunamadı.'}
 advance(r,now)
 if(action==='create'||action==='join'||action==='public'){
 if(code!=='APEX'&&r.players.size>=8)return {error:'Oda dolu.'}
 key=crypto.randomUUID()
 r.players.set(key,{nick,id:++r.serial,seen:now,vote:-1,pos:null})
 }
 const p=r.players.get(key)
 if(!p)return {error:'Bağlantı kesildi. Tekrar katıl.'}
 if(action==='leave'){
  r.players.delete(key)
  if(!r.players.size)rooms.delete(code)
  return {}
 }
 p.seen=now
 if(data.round===r.round){
 updateParkourPosition(r,code,p,data.pos)
 const goal=maps[r.map].blocks.at(-1)
 if(data.finish&&!r.end&&p.pos&&goal.pos.every((x,i)=>Math.abs(x-p.pos[i])<=goal.size[i]/2+.4))r.end=now+15000
 if(r.end&&Number.isInteger(data.vote)&&data.vote>=0&&data.vote<maps.length)p.vote=data.vote
 }
 return {code,key,id:p.id,map:r.map,round:r.round,age:now-r.start,remaining:r.end?r.end-now:0,votes:tally(r),peers:[...r.players.values()].map(({id,pos,nick})=>({id,pos,nick}))}
}
function updateParkourPosition(room,code,player,pos){
 if(!Array.isArray(pos)||pos.length!==3||!pos.every(x=>Number.isFinite(x)&&Math.abs(x)<500))return
 if(player.pos?.every((x,i)=>Math.abs(x-pos[i])<.01))return
 player.pos=pos
 publishParkour(code,room.round,{id:player.id,nick:player.nick,pos})
}
function streamParkourPosition(code,key,round,pos){
 const room=rooms.get(code),player=room?.players.get(key)
 if(player&&room.round===round){
  player.seen=Date.now()
  updateParkourPosition(room,code,player,pos)
 }
}
const pageFiles=new Map([
 ['/','index.html'],
 ['/parkur','parkur/index.html'],
 ['/parkur/','parkur/index.html'],
 ['/arena','arena.html'],
 ['/chess','chess.html'],
 ['/ciz-bul','ciz-bul.html'],
 ['/milyoner','milyoner.html'],
 ['/kariyer','kariyer.html'],
 ['/son-harf','son-harf/index.html'],
 ['/son-harf/','son-harf/index.html'],
 ['/renk-baskini','renk-baskini/index.html'],
 ['/renk-baskini/','renk-baskini/index.html'],
 ['/futdraft/draft','futdraft/draft.html']
])
files.push('son-harf/index.html','son-harf/oyun.css','son-harf/oyun.js')
files.push('renk-baskini/index.html','renk-baskini/oyun.css','renk-baskini/oyun.js')
const gameHandlers={'/room':api,'/duel':online,'/draw':drawing,'/draft-room':draftRelay,'/word-chain':wordChain,'/paint-arena':paintArena}
const staticOrigin='https://o1draft.onrender.com'
const server=http.createServer(async(req,res)=>{
 try{
 const gameHandler=Object.hasOwn(gameHandlers,req.url)?gameHandlers[req.url]:null
 if(gameHandler){
  res.setHeader('Vary','Origin')
  if(req.headers.origin===staticOrigin){
   res.setHeader('Access-Control-Allow-Origin',staticOrigin)
   if(req.method==='OPTIONS'){
    res.writeHead(204,{'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'})
    return res.end()
   }
  }
 }
 if((gameHandler||req.url==='/admin')&&req.method==='POST'&&req.headers['content-type']?.split(';')[0].trim()==='application/json'){
 let raw=''
 for await(const chunk of req){raw+=chunk;if(raw.length>(req.url==='/draft-room'?240000:8192))throw Error()}
 res.setHeader('Content-Type','application/json')
 const body=JSON.parse(raw)
 if(req.url==='/admin'){
 res.setHeader('Cache-Control','no-store')
 if(!authenticate(body.password,req.socket.remoteAddress)){res.writeHead(403);return res.end()}
 const parkour=[...rooms].map(([code,r])=>({code,game:'parkur',count:r.players.size}))
 return res.end(JSON.stringify({rooms:[...parkour,...activeGames(),...activeWordRooms(),...activePaintRooms()]}))
 }
 return res.end(JSON.stringify(gameHandler(body)))
 }
 const pathname=new URL(req.url,'http://localhost').pathname
 const name=pageFiles.get(pathname)??pathname.slice(1)
 if(!files.includes(name)||req.method!=='GET'){res.writeHead(404);return res.end()}
 res.setHeader('Cache-Control','no-cache')
 res.setHeader('Content-Type',types[name.split('.').pop()])
 fs.createReadStream(__dirname+'/'+name).on('error',()=>res.destroy()).pipe(res)
 }catch{res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'İstek işlenemedi.'}))}
})
const publishParkour=attachGameSocket(server,gameHandlers,staticOrigin,streamParkourPosition)
const port=Number(process.env.PORT||process.env.O1_PORT)||8787
server.listen(port,'0.0.0.0',()=>{
 if(process.argv.includes('--open'))require('node:child_process').spawn('explorer.exe',['http://localhost:'+port],{windowsHide:true})
 console.log('O1 Draft   http://localhost:'+port)
 for(const a of Object.values(os.networkInterfaces()).flat())if(!a.internal&&a.family==='IPv4')console.log('LAN   http://'+a.address+':'+port)
})



const http=require('node:http'),fs=require('node:fs'),os=require('node:os'),crypto=require('node:crypto')
const {online,authenticate,activeGames}=require('./online-server.js')
const rooms=new Map(),maps=require('./parkur/maps.js')
const files=['admin.js','online.js','chess.html','chess.css','chess-ui.js','vendor/package/dist/cjs/chess.js','o1.png','quiz-host.png','futdraft/draft.html','futdraft/data.js','futdraft/draft.js','futdraft/draft.css',...Array.from({length:6},(_,i)=>'oyuncular/yeni-'+i+'.png'),'index.html','site.css','apex.png','arena.png','milyoner.jpg','arena.html','arena.css','footballers.js',...['gs','fb','bjk','ts','erz','diy'].map(t=>'oyuncular/'+t+'-2d.png'),'arena.js','milyoner.html','milyoner.css','milyoner-questions.js','milyoner.js','fx.js',...['index.html','style.css','effects.js','art.js','sky.js','maps.js','game.js','room.js','three.min.js'].map(s=>'parkur/'+s)]
files.push(...["oyuncular/O1Draft-Portreler/galatasaray/abdulkerim.webp","oyuncular/O1Draft-Portreler/galatasaray/deniz-gul.webp","oyuncular/O1Draft-Portreler/galatasaray/baris-alper.webp","oyuncular/O1Draft-Portreler/galatasaray/leroy-sane.webp","oyuncular/O1Draft-Portreler/galatasaray/osimhen.webp","oyuncular/O1Draft-Portreler/galatasaray/rafa-leao.webp","oyuncular/O1Draft-Portreler/galatasaray/alexey-batrakov.webp","oyuncular/O1Draft-Portreler/fenerbahce/marco-asensio.webp","oyuncular/O1Draft-Portreler/fenerbahce/skriniar.webp","oyuncular/O1Draft-Portreler/fenerbahce/jayden-oosterwolde.webp","oyuncular/O1Draft-Portreler/fenerbahce/mason-greenwood.webp","oyuncular/O1Draft-Portreler/fenerbahce/oguz-aydin.webp","oyuncular/O1Draft-Portreler/fenerbahce/archie-brown.webp","oyuncular/O1Draft-Portreler/besiktas/amir-murillo.webp","oyuncular/O1Draft-Portreler/besiktas/olaitan.webp","oyuncular/O1Draft-Portreler/besiktas/ilhan-fakili.webp","oyuncular/O1Draft-Portreler/besiktas/nubel.webp","oyuncular/O1Draft-Portreler/besiktas/trossard.webp","oyuncular/O1Draft-Portreler/besiktas/vlahovic.webp","oyuncular/O1Draft-Portreler/besiktas/orkun-kokcu.webp","oyuncular/O1Draft-Portreler/trabzonspor/salah.webp","oyuncular/O1Draft-Portreler/trabzonspor/richarlison.webp","oyuncular/O1Draft-Portreler/trabzonspor/ernest-muci.webp","oyuncular/O1Draft-Portreler/erzurumspor/eren-tozlu.webp","oyuncular/O1Draft-Portreler/erzurumspor/mustafa-fettahoglu.webp","oyuncular/O1Draft-Portreler/erzurumspor/miguel-cardoso.webp","oyuncular/O1Draft-Portreler/diyarbakir/gift-orban.webp","oyuncular/O1Draft-Portreler/diyarbakir/dia-saba.webp","oyuncular/O1Draft-Portreler/diyarbakir/alban-lafont.webp","oyuncular/O1Draft-Portreler/corum-fk/cengiz-under.webp","oyuncular/O1Draft-Portreler/corum-fk/caglar-soyuncu.webp","oyuncular/O1Draft-Portreler/corum-fk/moukoko.webp","oyuncular/O1Draft-Portreler/real-madrid/arda-guler.webp","oyuncular/O1Draft-Portreler/real-madrid/mbappe.webp","oyuncular/O1Draft-Portreler/real-madrid/bellingham.webp","oyuncular/O1Draft-Portreler/barcelona/raphinha.webp","oyuncular/O1Draft-Portreler/barcelona/yamal.webp","oyuncular/O1Draft-Portreler/barcelona/pedri.webp","oyuncular/O1Draft-Portreler/rizespor/qazim-laci.webp","oyuncular/O1Draft-Portreler/rizespor/ali-sowe.webp","oyuncular/O1Draft-Portreler/rizespor/taha-sahin.webp","oyuncular/O1Draft-Portreler/diger/olise.webp","oyuncular/O1Draft-Portreler/diger/kimmich.webp","oyuncular/O1Draft-Portreler/diger/ronaldo.webp","oyuncular/O1Draft-Portreler/diger/messi.webp","oyuncular/O1Draft-Portreler/diger/neymar.webp","oyuncular/O1Draft-Portreler/diger/matheus-cunha.webp"])
files.push(...["oyuncular/optimize-portreler/galatasaray/abdulkerim.webp","oyuncular/optimize-portreler/galatasaray/deniz-gul.webp","oyuncular/optimize-portreler/galatasaray/baris-alper.webp","oyuncular/optimize-portreler/galatasaray/leroy-sane.webp","oyuncular/optimize-portreler/galatasaray/osimhen.webp","oyuncular/optimize-portreler/galatasaray/rafa-leao.webp","oyuncular/optimize-portreler/galatasaray/alexey-batrakov.webp","oyuncular/optimize-portreler/fenerbahce/marco-asensio.webp","oyuncular/optimize-portreler/fenerbahce/skriniar.webp","oyuncular/optimize-portreler/fenerbahce/jayden-oosterwolde.webp","oyuncular/optimize-portreler/fenerbahce/mason-greenwood.webp","oyuncular/optimize-portreler/fenerbahce/oguz-aydin.webp","oyuncular/optimize-portreler/fenerbahce/archie-brown.webp","oyuncular/optimize-portreler/besiktas/amir-murillo.webp","oyuncular/optimize-portreler/besiktas/olaitan.webp","oyuncular/optimize-portreler/besiktas/ilhan-fakili.webp","oyuncular/optimize-portreler/besiktas/nubel.webp","oyuncular/optimize-portreler/besiktas/trossard.webp","oyuncular/optimize-portreler/besiktas/vlahovic.webp","oyuncular/optimize-portreler/besiktas/orkun-kokcu.webp","oyuncular/optimize-portreler/trabzonspor/salah.webp","oyuncular/optimize-portreler/trabzonspor/richarlison.webp","oyuncular/optimize-portreler/trabzonspor/ernest-muci.webp","oyuncular/optimize-portreler/erzurumspor/eren-tozlu.webp","oyuncular/optimize-portreler/erzurumspor/mustafa-fettahoglu.webp","oyuncular/optimize-portreler/erzurumspor/miguel-cardoso.webp","oyuncular/optimize-portreler/diyarbakir/gift-orban.webp","oyuncular/optimize-portreler/diyarbakir/dia-saba.webp","oyuncular/optimize-portreler/diyarbakir/alban-lafont.webp","oyuncular/optimize-portreler/corum-fk/cengiz-under.webp","oyuncular/optimize-portreler/corum-fk/caglar-soyuncu.webp","oyuncular/optimize-portreler/corum-fk/moukoko.webp","oyuncular/optimize-portreler/real-madrid/arda-guler.webp","oyuncular/optimize-portreler/real-madrid/mbappe.webp","oyuncular/optimize-portreler/real-madrid/bellingham.webp","oyuncular/optimize-portreler/barcelona/raphinha.webp","oyuncular/optimize-portreler/barcelona/yamal.webp","oyuncular/optimize-portreler/barcelona/pedri.webp","oyuncular/optimize-portreler/rizespor/qazim-laci.webp","oyuncular/optimize-portreler/rizespor/ali-sowe.webp","oyuncular/optimize-portreler/rizespor/taha-sahin.webp","oyuncular/optimize-portreler/diger/olise.webp","oyuncular/optimize-portreler/diger/kimmich.webp","oyuncular/optimize-portreler/diger/ronaldo.webp","oyuncular/optimize-portreler/diger/messi.webp","oyuncular/optimize-portreler/diger/neymar.webp","oyuncular/optimize-portreler/diger/matheus-cunha.webp"])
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
setInterval(()=>{
 const now=Date.now()
 for(const [code,r] of rooms){
 for(const [key,p] of r.players)if(now-p.seen>15000)r.players.delete(key)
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
 if(!rooms.has(code))rooms.set(code,{players:new Map(),map:0,start:now,end:0,round:1,serial:0})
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
 if(action==='leave'){r.players.delete(key);return {}}
 p.seen=now
 if(data.round===r.round){
 if(Array.isArray(data.pos)&&data.pos.length===3&&data.pos.every(x=>Number.isFinite(x)&&Math.abs(x)<500))p.pos=data.pos
 const goal=maps[r.map].blocks.at(-1)
 if(data.finish&&!r.end&&p.pos&&goal.pos.every((x,i)=>Math.abs(x-p.pos[i])<=goal.size[i]/2+.4))r.end=now+15000
 if(r.end&&Number.isInteger(data.vote)&&data.vote>=0&&data.vote<maps.length)p.vote=data.vote
 }
 return {code,key,id:p.id,map:r.map,round:r.round,age:now-r.start,remaining:r.end?r.end-now:0,votes:tally(r),peers:[...r.players.values()].map(({id,pos,nick})=>({id,pos,nick}))}
}
const server=http.createServer(async(req,res)=>{
 try{
 if(['/room','/duel','/admin'].includes(req.url)&&req.method==='POST'&&req.headers['content-type']==='application/json'){
 let raw=''
 for await(const chunk of req){raw+=chunk;if(raw.length>8192)throw Error()}
 res.setHeader('Content-Type','application/json')
 const body=JSON.parse(raw)
 if(req.url==='/admin'){
 res.setHeader('Cache-Control','no-store')
 if(!authenticate(body.password,req.socket.remoteAddress)){res.writeHead(403);return res.end()}
 const parkour=[...rooms].map(([code,r])=>({code,game:'parkur',count:r.players.size}))
 return res.end(JSON.stringify({rooms:[...parkour,...activeGames()]}))
 }
 return res.end(JSON.stringify(req.url==='/room'?api(body):online(body)))
 }
 const pathname=new URL(req.url,'http://localhost').pathname
 const name=pathname==='/'?'index.html':pathname.slice(1)
 if(!files.includes(name)||req.method!=='GET'){res.writeHead(404);return res.end()}
 res.setHeader('Cache-Control','no-cache')
 res.setHeader('Content-Type',types[name.split('.').pop()])
 fs.createReadStream(__dirname+'/'+name).on('error',()=>res.destroy()).pipe(res)
 }catch{res.writeHead(400);res.end()}
})
const port=Number(process.env.PORT||process.env.O1_PORT)||8787
server.listen(port,'0.0.0.0',()=>{
 if(process.argv.includes('--open'))require('node:child_process').spawn('explorer.exe',['http://localhost:'+port],{windowsHide:true})
 console.log('O1 Draft   http://localhost:'+port)
 for(const a of Object.values(os.networkInterfaces()).flat())if(!a.internal&&a.family==='IPv4')console.log('LAN   http://'+a.address+':'+port)
})



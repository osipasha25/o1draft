const ChessGame=exports.Chess
const $=id=>document.getElementById(id)
let board=new ChessGame(),mode='bot',selected='',connection=null,version=0,pending=false
const profiles={
 p:'M28 55Q34 47 34 35A12 12 0 1 1 46 35Q46 47 52 55Z',
 n:'M22 57Q21 46 46 31L34 33 25 41 17 33 29 15 39 15 48 9Q60 17 58 39L55 57Z',
 b:'M26 56Q32 48 33 37Q22 31 28 23L40 11 53 27Q56 34 47 39L53 56Z',
 r:'M24 56 28 34 22 28 22 14 31 14 31 22 36 22 36 14 44 14 44 22 49 22 49 14 58 14 58 28 52 34 56 56Z',
 q:'M23 55 17 23 29 35 39 15 50 35 63 23 56 55Z',
 k:'M24 55 27 39Q12 21 29 23L40 29 51 23Q66 23 54 39L56 55Z'
}
const pieceImages={}
function pieceImage(color,type){
 const key=color+type
 if(pieceImages[key])return pieceImages[key]
 const cv=document.createElement('canvas');cv.width=cv.height=384
 const c=cv.getContext('2d');c.scale(4.8,4.8)
 const white=color==='w',edge=white?'#765637':'#080f17'
 const g=c.createLinearGradient(17,0,64,0)
 for(const [p,col] of (white?[[0,'#aa8250'],[.2,'#f6e7c7'],[.4,'#fff9e6'],[.64,'#ddc39a'],[.85,'#a77c48'],[1,'#77522f']]:[[0,'#111820'],[.2,'#485563'],[.4,'#7a8791'],[.55,'#3a4855'],[.8,'#17232e'],[1,'#080e15']]))g.addColorStop(p,col)
 c.lineJoin='round';c.lineCap='round'
 function path(d){c.fillStyle=g;c.strokeStyle=edge;c.lineWidth=1.05;const p=new Path2D(d);c.fill(p);c.stroke(p)}
 function oval(x,y,rx,ry,fill=g){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();c.strokeStyle=edge;c.lineWidth=.8;c.stroke()}
 c.save();c.filter='blur(2px)';oval(41,72,25,3,'#0006');c.restore()
 path('M18 68Q18 65 23 64L57 64Q62 65 62 68L62 71Q40 77 18 71Z')
 oval(40,65,20,4)
 path('M25 63Q27 59 29 55Q34 48 34 40L46 40Q46 49 51 55L55 63Q40 68 25 63Z')
 oval(40,55,12,2.5)
 if(type==='p'){path('M30 40L32 36L48 36L50 40L49 43L31 43Z');oval(40,26,10,11)}
 if(type==='r'){path('M29 43L29 22L25 20L25 10L32 10L32 16L37 16L37 10L43 10L43 16L48 16L48 10L55 10L55 20L51 22L51 43Z');oval(40,43,12,2)}
 if(type==='b'){path('M29 41Q29 37 35 35Q25 29 32 18L40 8Q49 16 51 22Q57 31 45 35Q51 37 51 41Z');c.strokeStyle=edge;c.lineWidth=2;c.beginPath();c.moveTo(44,17);c.lineTo(37,28);c.stroke();oval(40,42,12,2)}
 if(type==='q'){path('M28 41L23 17L32 25L40 12L48 25L57 17L52 41Z');for(const [x,y]of [[23,15],[40,10],[57,15]])oval(x,y,3,3);oval(40,39,12,2);oval(40,44,13,3)}
 if(type==='k'){path('M28 42L28 33Q16 19 28 20L40 26L52 20Q64 19 52 33L52 42Z');path('M37 8L43 8L43 13L49 13L49 18L43 18L43 27L37 27L37 18L31 18L31 13L37 13Z');oval(40,43,13,3)}
 if(type==='n'){path('M27 47Q26 36 37 31L45 27L36 26L28 31L21 27L27 18L36 11L46 12L50 7L55 15Q64 24 57 47Z');c.strokeStyle=edge;c.lineWidth=1.6;c.beginPath();c.moveTo(50,17);c.quadraticCurveTo(58,30,51,40);c.stroke();oval(39,20,1.5,1.5,white?'#30281e':'#ccd8df');oval(28,26,1,.8,edge)}
 c.strokeStyle=white?'#fff8e1aa':'#9db4c188';c.lineWidth=.7
 for(const y of [61,68]){c.beginPath();c.moveTo(25,y);c.quadraticCurveTo(40,y+3,55,y);c.stroke()}
 return pieceImages[key]=cv.toDataURL()
}
const values={p:100,n:320,b:330,r:500,q:900,k:0}
function draw(){
 panel();const last=board.history({verbose:true}).at(-1)
 const legal=selected?board.moves({square:selected,verbose:true}):[]
 let rows=board.board().flat().map((piece,i)=>({piece,i}))
 if(connection?.side)rows.reverse()
 $('board').replaceChildren(...rows.map(({piece,i})=>{
 const square='abcdefgh'[i%8]+(8-Math.floor(i/8)),button=document.createElement('button')
 button.className='square'+((i+Math.floor(i/8))%2?' dark':'')+(selected===square?' chosen':'')+(legal.some(m=>m.to===square)?' target':'')
 button.dataset.square=square;if(last&&(last.from===square||last.to===square))button.classList.add('last');button.setAttribute('aria-label',square+(piece?' '+piece.color+piece.type:''))
 button.innerHTML='<small class="coord">'+square+'</small>'+(piece?'<img class="piece" alt="" src="'+pieceImage(piece.color,piece.type)+'">':'')
 button.onclick=()=>play(square);return button
 }))
}
async function play(square){
 if(pending||promotion||result||(!connection&&offer!==null)||board.isGameOver()||(mode==='bot'&&board.turn()==='b')||(mode==='online'&&(!connection?.ready||board.turn()!==(connection.side?'b':'w'))))return
 if(board.get(square)?.color===board.turn()){selected=square;draw();return}
 const choices=selected?board.moves({square:selected,verbose:true}).filter(m=>m.to===square):[]
 if(!choices.length){selected='';draw();return}
 const move={from:selected,to:square}
 if(choices[0].promotion)choose(move);else commit(move)
}
function botMove(){
 const moves=board.moves({verbose:true}),weighted=moves.map(m=>{
 board.move(m)
 const threats=board.moves({verbose:true}).map(reply=>reply.captured?values[reply.captured]:0)
 const rating=board.isCheckmate()?1e6:(m.captured?values[m.captured]:0)+(m.promotion?800:0)-Math.max(0,...threats)*.86+Math.random()*28
 board.undo();return {m,rating}
 })
 weighted.sort((a,b)=>b.rating-a.rating)
 if(weighted.length)board.move(weighted[0].m)
 draw()
}
let names=[],offer=null,result='',promotion=null
const side=()=>board.turn()==='w'?0:1
const me=()=>connection?.side??(mode==='bot'?0:side())
const over=()=>result||board.isGameOver()
function panel(){
 const done=!!over(), waiting=connection&&!connection.ready
 $('names').textContent='○ '+names[0]+'   ·   ● '+(names[1]||'…')
 $('turn').textContent=result||(board.isCheckmate()?names[1-side()]+' kazandı · Mat':board.isDraw()?'Berabere':waiting?'Rakip bekleniyor':names[side()]+(side()?' (Siyah)':' (Beyaz)')+(board.inCheck()?' · Şah altında':' oynuyor'))
 const history=$('history'),moves=board.history()
 const lines=[]
 for(let i=0;i<moves.length;i+=2)lines.push(String(i/2+1).padStart(2)+'. '+moves[i].padEnd(9)+(moves[i+1]||''))
 const text=lines.join('\n')||'Henüz hamle yok'
 if(history.textContent!==text){history.textContent=text;history.scrollTop=history.scrollHeight}
 $('offer').hidden=done||!!waiting||offer!==null
 $('request').hidden=done||offer===null
 $('reply').hidden=!!connection&&offer===me()
 $('notice').textContent=$('reply').hidden?'Teklif gönderildi':names[offer]+' beraberlik istiyor.'
 $('new').hidden=!done
 $('resign').hidden=done
 $('resign').textContent=waiting?'Odayı kapat':'Terk et'
 if(done)$('confirm').close()
}
function choose(move){
 promotion=move
 const cell=s=>$('board').querySelector('[data-square="'+s+'"]')
 const target=cell(move.to)
 target.replaceChildren(cell(move.from).querySelector('img'))
 const box=document.createElement('div')
 box.id='promotion'
 box.style.left=Math.min(4,Math.max(0,Math.round(target.offsetLeft/target.offsetWidth)-1))*12.5+'%'
 box.style.top=target.offsetTop?'87.5%':'0'
 for(const [type,label] of Object.entries({q:'Vezir',r:'Kale',b:'Fil',n:'At'})){
  const btn=document.createElement('button'),img=new Image()
  img.src=pieceImage(board.turn(),type);img.alt=btn.title=label
  btn.append(img);btn.onclick=()=>commit({...move,promotion:type});box.append(btn)
 }
 $('board').append(box);box.firstChild.focus()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&promotion){promotion=null;draw()}})
async function commit(move){
 promotion=null;selected=''
 if(connection)return send('move',{move,revision:board.history().length})
 board.move(move);offer=null;$('info').textContent=''
 if(mode==='bot'&&!over()){
  const id=version
  setTimeout(()=>{if(id===version&&!over())botMove()},300)
 }
 draw()
}
function apply(response){
 const changed=response.moves.length!==board.history().length
 if(changed||response.result){selected='';promotion=null}
 Object.assign(connection,response)
 for(let i=board.history().length;i<response.moves.length;i++)board.move(response.moves[i])
 names=response.names;offer=response.offer;result=response.result||''
 $('info').textContent='Oda kodu '+response.code
 if(promotion)panel();else draw()
}
async function sync(data={}){
 const c=connection
 try{
  const res=await roomRequest('chess',{code:c.code,key:c.key,serial:c.serial,...data})
  if(c===connection&&res.serial>c.serial)apply(res)
 }catch(e){if(c===connection)$('info').textContent=e.message}
}
async function send(action,data={}){
 if(pending)return
 pending=true
 try{await sync({action,...data})}finally{pending=false;if(!promotion)draw()}
}
$('mode').onchange=()=>{
 $('second').hidden=$('mode').value!=='local'
 $('other').required=!$('second').hidden
 $('room').hidden=$('mode').value!=='join'
 $('code').required=!$('room').hidden
}
$('setup').onsubmit=async e=>{
 e.preventDefault()
 const nick=$('nick').value.trim(),other=$('other').value.trim()
 const action=$('mode').value
 if(!nick||action==='local'&&!other){$('warning').textContent='Oyuncu adını gir.';return}
 $('start').disabled=true;$('warning').textContent=''
 try{
  mode=['create','join'].includes(action)?'online':action
  connection=mode==='online'?await roomRequest('chess',{action,nick,code:$('code').value.trim().toUpperCase()}):null
  board=new ChessGame();selected=result='';promotion=offer=null
  names=[nick,mode==='local'?other:'Bot']
  $('setup').hidden=true;$('match').hidden=false;$('info').textContent=''
  if(connection){
   apply(connection)
   const id=++version
   async function poll(){
    if(id!==version||over())return
    if(!pending)await sync()
    if(id===version)setTimeout(poll,450)
   }
   poll()
  }else draw()
 }catch(e){$('warning').textContent=e.message}
 finally{$('start').disabled=false}
}
$('offer').onclick=()=>{
 if(connection)return send('offer')
 if(mode==='bot'){
  const material=board.board().flat().reduce((n,p)=>n+(p?values[p.type]:0),0)
  if(material<=1000)result='Anlaşmayla beraberlik'
  else $('info').textContent='Bot teklifi reddetti.'
 }else offer=side()
 panel()
}
for(const action of ['accept','decline'])$(action).onclick=()=>{
 if(connection)return send(action)
 if(action==='accept')result='Anlaşmayla beraberlik'
 offer=null;promotion=null;draw()
}
$('resign').onclick=()=>{
 $('question').textContent=connection&&!connection.ready?'Oda kapatılsın mı?':names[me()]+' maçı terk etsin mi?'
 $('confirm').showModal()
}
$('no').onclick=()=>$('confirm').close()
$('yes').onclick=()=>{
 $('confirm').close()
 if(connection)return send('resign')
 result=names[1-me()]+' kazandı · Terk';promotion=null;draw()
}
$('new').onclick=()=>{version++;connection=null;$('setup').hidden=false;$('match').hidden=true;$('nick').focus()}
$('mode').onchange()

const ChessGame=exports.Chess
const $=id=>document.getElementById(id)
let board=new ChessGame(),mode='bot',selected='',connection=null,version=0,pending=false
const pieceShapes={
 p:{
  body:'M24 62H56L53 56Q46 49 45 39C51 37 54 32 54 26A14 14 0 0 0 26 26C26 32 29 37 35 39Q34 49 27 56Z',
  detail:'M28 41Q40 45 52 41'
 },
 r:{
  body:'M20 62H60L56 54L54 33L58 27V13H48V21H44V13H36V21H32V13H22V27L26 33L24 54Z',
  detail:'M23 28H57 M27 34H53 M25 51H55'
 },
 n:{
  body:'M17 62H61L57 55C62 48 64 35 58 24Q55 16 48 11L43 5L39 13L30 16L24 24L13 35L17 44L28 45L35 37L43 37C37 40 27 44 25 55Z',
  detail:'M46 16Q56 23 58 34Q60 46 53 55 M17 39L24 36 M31 26L36 24'
 },
 b:{
  body:'M21 62H59L55 55Q46 49 46 39C57 36 57 27 52 20L40 6L28 20C23 27 23 36 34 39Q34 49 25 55Z',
  detail:'M43 17L35 29 M27 38Q40 43 53 38 M26 55Q40 59 54 55'
 },
 q:{
  body:'M20 62H60L56 55L53 41L63 17L51 22L49 33L41 13L32 33L27 22L17 17L27 41L24 55Z',
  detail:'M27 41Q40 46 53 41 M25 54Q40 57 55 54',
  beads:[[17,15,4],[40,10,4],[63,15,4]]
 },
 k:{
  body:'M21 62H59L55 55L52 43Q61 34 58 27Q54 20 45 24V17H53V10H45V4H35V10H27V17H35V24Q26 20 22 27Q19 34 28 43L25 55Z',
  detail:'M27 43Q40 47 53 43 M26 54Q40 57 54 54'
 }
}
const pieceImages={}
function pieceImage(color,type){
 const key=color+type
 if(pieceImages[key])return pieceImages[key]
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=224
 const ctx=canvas.getContext('2d')
 ctx.scale(2.8,2.8)
 ctx.lineJoin='round'
 ctx.lineCap='round'
 const ivory=color==='w'
 const fill=ctx.createLinearGradient(19,12,62,63)
 fill.addColorStop(0,ivory?'#fff9e8':'#687989')
 fill.addColorStop(.54,ivory?'#f0ddae':'#334453')
 fill.addColorStop(1,ivory?'#c8965b':'#18242e')
 const outline=ivory?'#654a32':'#0b1219'
 const rim=ivory?'#fff8df':'#9aadb8'
 function paint(shape,material=fill){
  ctx.fillStyle=material
  ctx.strokeStyle=outline
  ctx.lineWidth=2.6
  ctx.fill(shape)
  ctx.stroke(shape)
 }
 const {body,detail,beads=[]}=pieceShapes[type]
 paint(new Path2D(body))
 for(const [x,y,radius] of beads){
  const bead=new Path2D()
  bead.arc(x,y,radius,0,Math.PI*2)
  paint(bead)
 }
 paint(new Path2D('M21 60H59Q64 60 66 65L68 70Q68 74 64 74H16Q12 74 12 70L14 65Q16 60 21 60Z'))
 ctx.strokeStyle=rim
 ctx.lineWidth=1.7
 ctx.stroke(new Path2D('M18 68H62'))
 ctx.strokeStyle=ivory?'#8b633f':'#b1bfcb'
 ctx.lineWidth=2
 ctx.stroke(new Path2D(detail))
 return pieceImages[key]=canvas.toDataURL()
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
  connection=mode==='online'?await roomRequest('chess',{action,nick,code:$('code').value.trim()}):null
  board=new ChessGame();selected=result='';promotion=offer=null
  names=[nick,mode==='local'?other:'Bot']
  $('setup').hidden=true;$('match').hidden=false;$('info').textContent=''
  if(connection){
   apply(connection)
   const id=++version
   async function poll(){
    if(id!==version||over())return
    if(!pending)await sync()
    if(id===version)setTimeout(poll,220)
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

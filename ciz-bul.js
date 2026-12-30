const $=id=>document.getElementById(id)
const canvas=$('canvas'),ctx=canvas.getContext('2d')
let state=null,active=false,point=null,pending=[],revision=-1,cursor=0,eraser=false
const invite=(new URLSearchParams(location.search).get('room')||'').trim().toUpperCase()
let entryMode='create'
function setEntryMode(mode){
 entryMode=mode
 const joining=mode==='join'
 $('create-mode').setAttribute('aria-pressed',!joining)
 $('join-mode').setAttribute('aria-pressed',joining)
 $('room-code-field').hidden=!joining
 $('code').required=joining
 $('submit').textContent=joining?'Odaya katıl':'Oda kur'
 $('entry-status').textContent=''
}
try{$('name').value=localStorage.getItem('cizBulNickname')||''}catch{}
$('create-mode').onclick=()=>setEntryMode('create')
$('join-mode').onclick=()=>setEntryMode('join')
if(/^[A-F0-9]{6}$/.test(invite)){
 $('code').value=invite
 setEntryMode('join')
}
async function send(data){
 if(location.protocol==='file:')throw Error('Çevrimiçi oyun için Baslat.cmd ile O1 Draft sunucusunu aç.')
 const response=await fetch('/draw',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(5000),body:JSON.stringify(data)})
 if(!response.headers.get('content-type')?.includes('application/json')){
  throw Error('Oda sunucusuna ulaşılamıyor. Çiz Bul çevrimiçi sunucu gerektiriyor.')
 }
 const result=await response.json()
 if(!response.ok||result.error)throw Error(result.error||'Bağlantı kurulamadı.')
 return result
}
function stroke([x,y,u,v,color,width]){
 ctx.lineCap='round';ctx.lineWidth=width;ctx.strokeStyle=color
 ctx.beginPath();ctx.moveTo(x*canvas.width,y*canvas.height)
 ctx.lineTo(u*canvas.width,v*canvas.height);ctx.stroke()
}
function render(info){
 state=info
 if(revision!==info.revision)ctx.clearRect(0,0,canvas.width,canvas.height)
 info.lines.forEach(stroke)
 revision=info.revision;cursor=info.cursor
 $('room').textContent='Oda '+info.code
 $('next').hidden=!info.host||!!info.until
 $('next').disabled=info.players.length<2
 $('tools').hidden=!info.artist||!info.until
 $('guess-form').hidden=info.artist||!info.until||info.correct
 $('prompt').textContent=info.until?(info.artist?'Çizilecek kelime · '+info.word:info.artistName+' çiziyor · '+info.letters+' harf'):info.round?'Kelime · '+info.word:'En az iki oyuncuyla başlayabilirsiniz.'
 $('clock').textContent=info.until?Math.max(0,Math.ceil((info.until-Date.now())/1000))+' sn':''
 $('players').replaceChildren(...info.players.map(p=>{
  const li=document.createElement('li')
  li.textContent=p.name+' · '+p.score+(p.correct?' ✓':'')
  return li
 }))
 if(info.feedback)$('feedback').textContent=info.feedback
 if(info.until)$('status').textContent=''
}
let command=null
async function poll(){
 if(!state)return
 const lines=pending.splice(0,64),item=command
 command=null
 const data=item||{action:lines.length?'draw':'read',lines}
 if(item)pending.unshift(...lines)
 try{render(await send({code:state.code,key:state.key,revision,cursor,...data}))}
 catch(e){$('status').textContent=e.message}
 setTimeout(poll,lines.length?90:240)
}
$('entry').onsubmit=async event=>{
 event.preventDefault()
 if(active)return
 const name=$('name').value.trim()
 if(!name){$('entry-status').textContent='Oyuncu adını gir.';$('name').focus();return}
 active=true
 $('submit').disabled=true
 $('entry-status').textContent='Odaya bağlanıyor…'
 try{
  await sendAndEnter(name)
 }catch(e){
  $('entry-status').textContent=e.message
 }finally{
  active=false
  $('submit').disabled=false
 }
}
async function sendAndEnter(name){
 const code=$('code').value.trim().toUpperCase()
 render(await send({action:entryMode,name,code,revision,cursor}))
 try{localStorage.setItem('cizBulNickname',name)}catch{}
 $('welcome').hidden=true
 $('game').hidden=false
 $('status').textContent=''
 poll()
}
$('next').onclick=()=>{command={action:'start'};$('feedback').textContent=''}
$('clear').onclick=()=>{pending=[];command={action:'clear'}}
$('eraser').onclick=()=>{eraser=!eraser;$('eraser').textContent=eraser?'Kaleme dön':'Silgi';$('eraser').setAttribute('aria-pressed',eraser)}
$('guess-form').onsubmit=e=>{e.preventDefault();command={action:'guess',guess:$('guess').value};$('guess').value=''}
$('share').onclick=async()=>{
 const url=new URL(location.href)
 url.searchParams.set('room',state.code)
 try{await navigator.clipboard.writeText(url.href);$('share').textContent='Bağlantı kopyalandı'}
 catch{$('status').textContent=url.href}
}
function coords(event){
 const box=canvas.getBoundingClientRect(),clamp=v=>Math.max(0,Math.min(1,v))
 return [clamp((event.clientX-box.left)/box.width),clamp((event.clientY-box.top)/box.height)]
}
canvas.onpointerdown=e=>{
 if(!state?.artist||!state.until)return
 point=coords(e);canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!point)return
 const next=coords(e)
 const line=[...point,...next,eraser?'#ffffff':$('color').value,Number($('size').value)]
 point=next
 if(pending.length<512)pending.push(line)
 stroke(line)
}
canvas.onpointerup=canvas.onpointercancel=()=>{point=null}

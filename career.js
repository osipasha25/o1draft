'use strict'

const $ = id => document.getElementById(id)
const clubs = ['Çınar FK', 'Körfez 1924', 'Mavişehir', 'Kuzey Yıldızı', 'Ada Spor', 'Demirhisar']
const clubColors = ['#4cc58a', '#5cb0ec', '#7996ff', '#ffca61', '#ec87ad', '#ecc2a0']
const minutes = [14, 31, 48, 64, 79]
const saveKey = 'o1-saha-kariyeri-v1'
const canvas = $('pitch'), ctx = canvas.getContext('2d')
const clamp = (n,min,max) => Math.max(min,Math.min(max,n))
const integer = (n,min,max) => Number.isInteger(n)&&n>=min&&n<=max
const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y)
const fixtureList = []
let rotation = [0,1,2,3,4,5]
for(let round=0;round<5;round++){
 fixtureList.push(rotation.slice(0,3).map((team,i)=>[team,rotation[5-i]]))
 rotation=[rotation[0],rotation[5],...rotation.slice(1,5)]
}
fixtureList.push(...fixtureList.map(round=>round.map(([a,b])=>[b,a])))

let career = readLocal()
let frame = null, drag = null, aim = null, selected = 'shot', situation = null
let message = ''

function freshTable(){return clubs.map(()=>({played:0,for:0,against:0,points:0}))}
function random(seed){
 return ()=>{
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return seed/4294967296
 }
}
function activePair(team,round){return fixtureList[round].find(pair=>pair.includes(team))}
function opponentOf(team,round){return activePair(team,round).find(club=>club!==team)}
function validTable(table){
 return Array.isArray(table)&&table.length===clubs.length&&table.every(row=>row&&integer(row.played,0,10)&&integer(row.for,0,100)&&integer(row.against,0,100)&&integer(row.points,0,30))
}
function readSave(data){
 if(!data||data.format!=='o1-saha-kariyeri'||data.version!==1)throw Error('Bu dosya bir Futbol Kariyerim kaydı değil.')
 const c=data.career
 if(!c||typeof c.name!=='string'||!c.name.trim()||c.name.trim().length>24||
  !integer(c.team,0,clubs.length-1)||!integer(c.season,1,999)||!integer(c.week,0,10)||
  !integer(c.energy,0,100)||!integer(c.finish,1,12)||!integer(c.vision,1,12)||
  !integer(c.reputation,0,9999)||!integer(c.goals,0,999999)||!integer(c.assists,0,999999)||
  !integer(c.seed,0,4294967295)||!validTable(c.table))throw Error('Kariyer kaydındaki değerler geçersiz.')
 const m=c.match
 if(m!==null&&(!m||c.week===10||!integer(m.turn,0,5)||!integer(m.us,0,10)||!integer(m.them,0,10)||
  !integer(m.points,0,15)||!integer(m.goals,0,5)||!integer(m.assists,0,5)||typeof m.advanced!=='boolean')){
  throw Error('Kayıttaki maç bilgisi geçersiz.')
 }
 const last=c.last
 if(last!==null&&(!last||!integer(last.us,0,10)||!integer(last.them,0,10)||!integer(last.rating,0,10)||
  !integer(last.opponent,0,clubs.length-1)||!integer(last.week,1,10)))throw Error('Kayıttaki sonuç bilgisi geçersiz.')
 return {...c,name:c.name.trim()}
}
function snapshot(){return {format:'o1-saha-kariyeri',version:1,career}}
function readLocal(){
 try{return readSave(JSON.parse(localStorage.getItem(saveKey)))}catch{return null}
}
function persist(){
 try{localStorage.setItem(saveKey,JSON.stringify(snapshot()));return true}catch{return false}
}
function notify(text){$('notice').textContent=text;$('notice').hidden=!text}
function cancelAnimation(){
 if(frame!==null)cancelAnimationFrame(frame)
 frame=null
 drag=null
}
$('new-career').onsubmit=event=>{
 event.preventDefault()
 const name=$('player-name').value.trim()
 if(!name){notify('Oyuncu adını yaz.');return}
 career={name,team:0,season:1,week:0,energy:100,finish:2,vision:2,reputation:0,goals:0,assists:0,seed:Math.floor(Math.random()*4294967296),table:freshTable(),match:null,last:null}
 persist()
 notify('')
 render()
}
$('save').onclick=()=>{
 if(!career)return
 persist()
 const url=URL.createObjectURL(new Blob([JSON.stringify(snapshot(),null,2)],{type:'application/json'}))
 const a=document.createElement('a')
 a.href=url
 a.download='saha-kariyeri-sezon-'+career.season+'.json'
 document.body.append(a)
 a.click()
 a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),1000)
 notify('Kayıt dosyası indirildi.')
}
$('file').onchange=async event=>{
 const file=event.target.files[0]
 event.target.value=''
 if(!file)return
 try{
  if(file.size>65536)throw Error('Kayıt dosyası çok büyük.')
  const loaded=readSave(JSON.parse(await file.text()))
  cancelAnimation()
  career=loaded
  situation=null
  message=''
  persist()
  render()
  notify('Kariyer yüklendi. Kaldığın yerden devam edebilirsin.')
 }catch(error){
  notify(error instanceof SyntaxError?'Kayıt dosyası okunamadı. Geçerli bir JSON kaydı seç.':error.message)
 }
}

function metric(label,value){
 const li=document.createElement('li')
 const caption=document.createElement('span'),text=document.createElement('strong')
 caption.textContent=label;text.textContent=value
 li.append(caption,text)
 return li
}
function render(){
 $('start').hidden=!!career
 $('career').hidden=!career
 $('save').hidden=!career
 if(!career)return
 const {team,season,week,match,last}=career
 $('subtitle').textContent=career.name+' · '+clubs[team]
 $('metrics').replaceChildren(
  metric('Gol / Asist',career.goals+' / '+career.assists),
  metric('Şut / Pas',career.finish+' / '+career.vision),
  metric('İtibar',career.reputation),
  metric('Sezon · Hafta',season+' · '+Math.min(10,week+1))
 )
 $('energy').textContent=career.energy+' / 100 enerji'
 for(const button of document.querySelectorAll('[data-train]')){
  button.disabled=!!match||career.energy<20||career[button.dataset.train]>=12
 }
 $('rest').disabled=!!match||career.energy===100
 $('season-tag').textContent=season+'. sezon'
 renderStandings()
 $('match').hidden=!match||match.turn===5
 $('pregame').hidden=!!match||week===10
 $('report').hidden=(!match||match.turn!==5)&&week!==10&&!last
 if(match&&match.turn<5){
  $('match-title').textContent=clubs[team]+' – '+clubs[opponentOf(team,week)]
  $('fixture-tag').textContent='Pozisyon '+(match.turn+1)+' / 5'
  prepareTurn()
 }else if(week===10){
  $('match-title').textContent='Sezon sonu'
  $('fixture-tag').textContent=''
  showSeasonEnd()
 }else if(match){
  $('match-title').textContent='Maç sonucu'
  $('fixture-tag').textContent=''
  showMatchEnd()
 }else{
  $('match-title').textContent=clubs[team]+' – '+clubs[opponentOf(team,week)]
  $('fixture-tag').textContent=(week+1)+'. hafta'
  $('pregame-copy').textContent=career.energy<25?'Maça çıkmak için biraz dinlen.':'Beş pozisyon oynayacaksın. Maç 25 enerji harcar.'
  $('play').disabled=career.energy<25
  if(last){
   $('report').replaceChildren()
   reportText('Son maç',clubs[last.opponent]+' karşısında '+last.us+'–'+last.them+' · Maç puanı '+last.rating+'/10')
  }
 }
}
function ranking(){
 return career.table.map((row,id)=>({...row,id})).sort((a,b)=>b.points-a.points||
  (b.for-b.against)-(a.for-a.against)||b.for-a.for||a.id-b.id)
}
function renderStandings(){
 $('standings').replaceChildren(...ranking().map((row,i)=>{
  const tr=document.createElement('tr')
  if(row.id===career.team)tr.className='current'
  for(const value of [(i+1)+'. '+clubs[row.id],row.played,row.for-row.against,row.points]){
   const td=document.createElement('td');td.textContent=value;tr.append(td)
  }
  return tr
 }))
}
document.querySelectorAll('[data-train]').forEach(button=>{
 button.onclick=()=>{
  const stat=button.dataset.train
  if(!career||career.match||career.energy<20||career[stat]>=12)return
  career[stat]++
  career.energy-=20
  persist();render()
  notify((stat==='finish'?'Şut':'Pas')+' becerin 1 arttı.')
 }
})
$('rest').onclick=()=>{
 if(!career||career.match)return
 career.energy=Math.min(100,career.energy+35)
 persist();render();notify('Enerjin yenilendi.')
}
$('play').onclick=()=>{
 if(!career||career.match||career.week===10||career.energy<25)return
 career.energy-=25
 career.match={turn:0,us:0,them:0,points:0,goals:0,assists:0,advanced:false}
 message=''
 persist();render();notify('')
}
function reportText(title,copy){
 const heading=document.createElement('h2'),paragraph=document.createElement('p')
 heading.textContent=title;paragraph.textContent=copy
 $('report').append(heading,paragraph)
}
function reportButton(text,action,primary=false){
 const btn=document.createElement('button')
 btn.type='button';btn.textContent=text;btn.onclick=action
 if(primary)btn.className='primary'
 $('report').append(btn)
}
function addResult(team,opponent,us,them){
 for(const [id,scored,received] of [[team,us,them],[opponent,them,us]]){
  const row=career.table[id]
  row.played++;row.for+=scored;row.against+=received
  row.points+=scored>received?3:scored===received?1:0
 }
}
function showMatchEnd(){
 const m=career.match
 const result=m.us>m.them?'Galibiyet':m.us===m.them?'Beraberlik':'Mağlubiyet'
 const rating=clamp(4+Math.round(m.points/2),4,10)
 $('report').replaceChildren()
 reportText(result+' · '+m.us+'–'+m.them,
  'Maç puanın '+rating+'/10 · '+m.goals+' gol · '+m.assists+' asist')
 reportButton('Kariyere dön',()=>{
  const rng=random(career.seed+career.season*999+career.week)
  const rival=opponentOf(career.team,career.week)
  addResult(career.team,rival,m.us,m.them)
  for(const [a,b] of fixtureList[career.week]){
   if(a!==career.team&&b!==career.team)addResult(a,b,Math.floor(rng()*4),Math.floor(rng()*4))
  }
  career.goals+=m.goals;career.assists+=m.assists
  career.reputation=Math.min(9999,career.reputation+Math.max(0,rating-5)+(m.us>m.them?2:0))
  career.energy=Math.min(100,career.energy+12)
  career.week++
  career.last={us:m.us,them:m.them,rating,opponent:rival,week:career.week}
  career.match=null
  persist();render()
 },true)
}
function showSeasonEnd(){
 $('report').replaceChildren()
 const rank=ranking().findIndex(row=>row.id===career.team)+1
 reportText(rank===1?'Şampiyonluk!':'Sezon tamamlandı',
  clubs[career.team]+' ligi '+rank+'. sırada tamamladı.')
 function nextSeason(team){
  career.team=team
  career.season=Math.min(999,career.season+1)
  career.week=0;career.energy=100;career.table=freshTable();career.last=null
  persist();render();notify('Yeni sezon başladı.')
 }
 reportButton(clubs[career.team]+' ile devam et',()=>nextSeason(career.team),true)
 if(career.reputation>=14){
  const offers=ranking().filter(row=>row.id!==career.team).slice(0,career.reputation>=32?2:1)
  for(const offer of offers)reportButton(clubs[offer.id]+' teklifini kabul et',()=>nextSeason(offer.id))
 }else{
  const notes=document.createElement('p')
  notes.textContent='Kulüp teklifleri 14 itibar puanından itibaren açılır.'
  $('report').append(notes)
 }
}

function prepareTurn(){
 const m=career.match
 const rng=random(career.seed+career.season*10007+career.week*283+m.turn*37)
 const player={x:155+rng()*330,y:m.advanced?225+rng()*42:292+rng()*66}
 const mate={x:player.x<320?465+rng()*30:150+rng()*25,y:player.y-85-rng()*30}
 const defenders=[
  {x:clamp(player.x+(rng()-.5)*175,98,542),y:player.y-67,r:15},
  {x:250+rng()*140,y:143+rng()*25,r:15},
  {x:player.x<320?148:492,y:177+rng()*68,r:14}
 ]
 situation={player,mate,defenders,keeper:{x:280+rng()*80,y:87},roll:rng()}
 drag=null
 aim={x:320,y:59}
 selected='shot'
 $('power').value=65
 $('scoreboard').textContent=minutes[m.turn]+'′ · '+clubs[career.team]+' '+m.us+'–'+m.them+' '+clubs[opponentOf(career.team,career.week)]
 $('play-status').textContent=message||'Hedefe dokun ya da topu ters yöne sürükle. Pas veya şutu seçip Vur’a bas.'
 updateControls()
 drawField()
}
function updateControls(){
 $('shot').setAttribute('aria-pressed',selected==='shot')
 $('pass').setAttribute('aria-pressed',selected==='pass')
 $('kick').disabled=frame!==null
 $('power').disabled=frame!==null
 $('shot').disabled=frame!==null
 $('pass').disabled=frame!==null
}
function setAction(action){
 if(frame!==null||!situation)return
 selected=action
 aim=action==='pass'?{...situation.mate}:{x:320,y:59}
 updateControls();drawField()
}
$('pass').onclick=()=>setAction('pass')
$('shot').onclick=()=>setAction('shot')
$('power').oninput=()=>drawField()
$('kick').onclick=takeKick
function fieldPoint(event){
 const box=canvas.getBoundingClientRect()
 return {x:(event.clientX-box.left)*640/box.width,y:(event.clientY-box.top)*470/box.height}
}
canvas.onpointerdown=event=>{
 if(!situation||frame!==null||drag||event.button>0)return
 const p=fieldPoint(event)
 if(distance(p,situation.player)<=27){
  drag={id:event.pointerId,start:p}
  canvas.setPointerCapture(event.pointerId)
 }else{
  aim=p
  drawField()
 }
}
canvas.onpointermove=event=>{
 if(!drag||drag.id!==event.pointerId)return
 const p=fieldPoint(event),a=situation.player
 const dx=drag.start.x-p.x,dy=drag.start.y-p.y
 if(Math.hypot(dx,dy)>4){
  aim={x:a.x+dx*4,y:a.y+dy*4}
  $('power').value=clamp(Math.round(Math.hypot(dx,dy)*1.2),25,100)
  drawField()
 }
}
canvas.onpointerup=event=>{
 if(!drag||drag.id!==event.pointerId)return
 const moved=distance(fieldPoint(event),drag.start)>9
 drag=null
 if(moved)takeKick()
}
canvas.onpointercancel=()=>{drag=null;drawField()}

function vector(){
 const {player,mate}=situation
 const dx=aim.x-player.x,dy=aim.y-player.y,len=Math.hypot(dx,dy)
 if(len<3)return null
 const power=Number($('power').value)
 const range=selected==='pass'?65+power*2.45+career.vision*1.8:100+power*3.65+career.finish*2
 const angle=Math.atan2(dy,dx)
 return {dx,dy,len,range,angle,end:{x:player.x+Math.cos(angle)*range,y:player.y+Math.sin(angle)*range},mate}
}
function takeKick(){
 const m=career?.match
 if(!m||m.turn===5||frame!==null)return
 const v=vector()
 if(!v){$('play-status').textContent='Topun önünde bir hedef seç.';return}
 const {player,mate,keeper,defenders,roll}=situation
 const action=selected
 const goalLine=59, opening=58
 const goalTime=v.end.y<goalLine?(goalLine-player.y)/(v.end.y-player.y):Infinity
 const goalX=player.x+(v.end.x-player.x)*goalTime
 const keeperEnd=goalTime<=1&&goalX>=230&&goalX<=410
  ?clamp(keeper.x+(goalX-keeper.x)*.40,259,381):keeper.x
 let finalPosition=v.end,outcome='out'
 for(let step=1;step<=160;step++){
  const t=step/160
  const point={x:player.x+(v.end.x-player.x)*t,y:player.y+(v.end.y-player.y)*t}
  finalPosition=point
  if(defenders.some(d=>distance(d,point)<d.r+5)){outcome='block';break}
  if(action==='pass'&&distance(mate,point)<22+career.vision){outcome='pass';break}
  const activeKeeper={x:keeper.x+(keeperEnd-keeper.x)*Math.min(1,t*1.5),y:keeper.y}
  if(distance(activeKeeper,point)<Math.max(13,26-career.finish*.65)){outcome='save';break}
  if(point.y<=goalLine){
   if(Math.abs(point.x-320)<opening)outcome='goal'
   break
  }
  if(point.x<49||point.x>591||point.y>429)break
 }
 const start=performance.now()
 function animate(now){
  const t=clamp((now-start)/500,0,1),travel=1-(1-t)**2
  drawField({x:player.x+(finalPosition.x-player.x)*travel,y:player.y+(finalPosition.y-player.y)*travel},keeper.x+(keeperEnd-keeper.x)*travel)
  if(t<1){frame=requestAnimationFrame(animate);return}
  frame=null
  applyPlay(m,outcome,roll)
 }
 frame=requestAnimationFrame(animate)
 updateControls()
}
function applyPlay(m,outcome,roll){
 m.advanced=outcome==='pass'
 if(outcome==='goal'){
  m.us++;m.goals++;m.points+=3;message='Gol! Top ağlarda.'
 }else if(outcome==='pass'){
  m.points+=2
  if(roll<.22+career.vision*.025){
   m.us++;m.assists++;message='Asist! Takım arkadaşın pasını gole çevirdi.'
  }else message='Pas yerini buldu. Sonraki pozisyon kaleye daha yakın.'
 }else if(outcome==='save')message='Kaleci çıkardı.'
 else if(outcome==='block')message='Savunma topu kesti.'
 else message='Top dışarı gitti.'
 if(outcome!=='goal'&&roll>.84-(career.week%5)*.012){
  m.them++;message+=' Rakip hızlı hücumdan gol buldu.'
 }
 m.turn++
 persist()
 render()
 if(m.turn===5)notify(message)
}

function drawField(ball=null,keeperX=situation?.keeper.x){
 if(!situation)return
 const {player,mate,keeper,defenders}=situation
 ctx.fillStyle='#102e23';ctx.fillRect(0,0,640,470)
 for(let i=0;i<10;i++){
  ctx.fillStyle=i%2?'#237647':'#226d42';ctx.fillRect(46,58+i*37,548,37)
 }
 ctx.strokeStyle='#c1e1b3b0';ctx.lineWidth=2
 ctx.strokeRect(46,58,548,370)
 ctx.strokeRect(166,58,308,139)
 ctx.strokeRect(248,58,144,61)
 ctx.beginPath();ctx.arc(320,431,69,Math.PI,Math.PI*2);ctx.stroke()
 ctx.strokeStyle='#f4f7ec'
 ctx.strokeRect(261,31,118,27)
 ctx.lineWidth=1
 ctx.strokeStyle='#cbe9d67d'
 for(let x=270;x<379;x+=9){ctx.beginPath();ctx.moveTo(x,32);ctx.lineTo(x,58);ctx.stroke()}
 for(let y=39;y<58;y+=8){ctx.beginPath();ctx.moveTo(261,y);ctx.lineTo(379,y);ctx.stroke()}
 function disk(x,y,r,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()
 }
 function athlete(p,color,label){
  ctx.fillStyle='#143428aa';ctx.beginPath();ctx.ellipse(p.x,p.y+9,17,6,0,0,Math.PI*2);ctx.fill()
  ctx.fillStyle='#14251f'
  ctx.beginPath()
  ctx.roundRect(p.x-9,p.y-5,18,17,4)
  ctx.fill()
  ctx.fillStyle=color
  ctx.beginPath()
  ctx.moveTo(p.x-5,p.y-6);ctx.lineTo(p.x-12,p.y-2);ctx.lineTo(p.x-10,p.y+5)
  ctx.lineTo(p.x-6,p.y+3);ctx.lineTo(p.x-6,p.y+11);ctx.lineTo(p.x+6,p.y+11)
  ctx.lineTo(p.x+6,p.y+3);ctx.lineTo(p.x+10,p.y+5);ctx.lineTo(p.x+12,p.y-2);ctx.lineTo(p.x+5,p.y-6)
  ctx.closePath();ctx.fill()
  disk(p.x,p.y-8,5,'#d8a77b')
  if(label){
   ctx.fillStyle='#fff';ctx.font='bold 9px system-ui';ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(label,p.x,p.y+4)
  }
 }
 defenders.forEach(d=>athlete(d,'#e3706c',''))
 athlete({x:keeperX,y:keeper.y},'#ffe17a','K')
 athlete(mate,'#81d7ff','P')
 athlete(player,clubColors[career.team],'S')
 if(!ball){
  const v=vector()
  if(v){
   const len=Math.min(v.range,151)
   ctx.strokeStyle=selected==='pass'?'#a4e2ff':'#e4fa9b'
   ctx.lineWidth=3;ctx.setLineDash([6,6]);ctx.beginPath()
   ctx.moveTo(player.x,player.y);ctx.lineTo(player.x+Math.cos(v.angle)*len,player.y+Math.sin(v.angle)*len)
   ctx.stroke();ctx.setLineDash([])
  }
 }
 const p=ball||player
 disk(p.x,p.y-8,7,'#182620');disk(p.x,p.y-8,5.5,'#fff');disk(p.x-1,p.y-8,2,'#263830')
}
render()

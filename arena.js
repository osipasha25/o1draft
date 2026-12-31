const $=id=>document.getElementById(id),c=$('field').getContext('2d')
const teams=[0,1],kinds=[0,1],pressed=new Set()
const teamGroups=[
 {name:'Türkiye',teams:[0,1,2,3,4,5,6,9]},
 {name:'İspanya',teams:[7,8,16,17,18,19,20]},
 {name:'Diğer Ülkeler',teams:[10,11,12,13,14,15]}
]
const teamGroup=[0,0]
let netMode=false,net=null,remoteKeys=new Set()
bindTouchKeys($('arena-touch'),()=>state==='live',(key,down)=>down?pressed.add(key):pressed.delete(key))
let bot=true,phase=0,state='menu',players=[],ball,score,seconds,freeze,banner,elapsed,shake,serve,thinking,target,particles=[],trail=[],netShake=[0,0],postCool=0

function menu(){
 state='menu';pressed.clear()
 $('match').hidden=$('pause').hidden=$('arena-touch').hidden=true;$('setup').hidden=false
 $('bot').classList.toggle('on',bot);$('duo').classList.toggle('on',!bot)
 $('net').classList.toggle('on',netMode)
 $('duo').classList.toggle('on',!netMode&&!bot)
 $('net-room').hidden=!netMode
 $('net-invite').hidden=!netMode||net?.side!==0
 $('prev').hidden=!phase
 document.querySelector('.intro b').textContent=phase?'02 / 02':'01 / 02'
 $('hint').textContent=phase?'Her takım için bir futbolcu seç.':'Maç modunu ve iki takımı seç.'
 $('next').textContent=phase?'Maçı başlat  ▶':'Futbolcuları seç →'
 $('keys').innerHTML='<span>1P &nbsp; A / D hareket · W zıpla · Boşluk şut</span><span>90 sn &nbsp; · &nbsp; Esc mola &nbsp; · &nbsp; M ses</span><span>'+(netMode?'Özel oda · Sağ oyuncu ok tuşları ve Enter kullanır':bot?'2P &nbsp; Bilgisayar':'2P &nbsp; ← / → hareket · ↑ zıpla · Enter şut')+'</span>'
 $('panels').replaceChildren(...teams.map((id,i)=>{
  const side=document.createElement('div'),t=clubs[id]
 if(netMode&&i!==(net?.side??0)){side.hidden=true;return side}
  side.className='side'
  side.innerHTML='<b>'+(i?(bot?'BOT':'2. OYUNCU'):'1. OYUNCU')+'</b><h2>'+t[0]+'</h2><div class="options"></div><p class="roster">'+(phase?'Seçilen · '+names[id][kinds[i]]:'Kadro · '+names[id].join(' · '))+'</p>'
  if(!phase){
   const filters=document.createElement('div')
   filters.className='team-groups'
   filters.setAttribute('aria-label','Ülkeye göre takımlar')
   teamGroups.forEach((group,index)=>{
    const button=document.createElement('button')
    button.textContent=group.name
    button.classList.toggle('on',teamGroup[i]===index)
    button.setAttribute('aria-pressed',teamGroup[i]===index)
    button.onclick=()=>{teamGroup[i]=index;menu()}
    filters.append(button)
   })
   side.querySelector('.options').before(filters)
  }
  const visibleTeams=teamGroups[teamGroup[i]].teams
  const list=phase?names[id]:visibleTeams.map(team=>clubs[team])
  list.forEach((entry,n)=>{
   const b=document.createElement('button')
   if(phase){
    b.innerHTML='<canvas width="300" height="330"></canvas>'+names[id][n]
    const ctx=b.firstChild.getContext('2d');ctx.scale(2,2)
    const preview=()=>{ctx.clearRect(0,0,150,165);footballer(ctx,id,n,i?-1:1,75,152)}
    if(portraits[id][n].image.naturalWidth)preview()
    else portraits[id][n].image.addEventListener('load',preview,{once:true})
   }else b.innerHTML='<span class="crest" style="background:linear-gradient(105deg,'+entry[1]+' 48%,'+entry[2]+' 49%)">'+entry[4]+'</span>'+entry[0]
   const selection=phase?n:visibleTeams[n]
   const active=(phase?kinds:teams)[i]===selection
   b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)
   b.onclick=()=>{(phase?kinds:teams)[i]=selection;if(!phase)kinds[i]=0;fx(430,570);menu()}
   side.querySelector('.options').append(b)
  })
  return side
 }))
}
$('bot').onclick=()=>{netMode=false;net=null;bot=true;menu()}
$('duo').onclick=()=>{netMode=false;net=null;bot=false;menu()}
$('next').onclick=()=>{if(phase){if(netMode){if(net)net.pick=[teams[net.side],kinds[net.side]];else $('hint').textContent='Önce oda kur veya odaya katıl.'}else loadMatch()}else{phase=1;menu()}}
$('prev').onclick=$('change').onclick=()=>{phase=0;menu()}
$('pause').onclick=()=>pause()
$('again').onclick=()=>{if(state==='ended'){if(net){$('change').click();return}start()}else resume()}

function pause(){
 if(net){pressed.clear();return}
 if(state!=='live')return
 state='pause';pressed.clear();$('arena-touch').hidden=true;$('result').textContent='Mola';$('again').textContent='Devam et';$('dialog').hidden=false
}
function resume(){state='live';$('arena-touch').hidden=false;$('dialog').hidden=true;pressed.clear();last=performance.now()}
onblur=pause
onkeydown=e=>{
 if(state==='menu')return
 if(e.code==='Escape'&&!e.repeat){if(state==='pause')resume();else pause();return}
 if(state!=='live')return
 if(['ArrowLeft','ArrowRight','ArrowUp','Enter','NumpadEnter','Space'].includes(e.code))e.preventDefault()
 pressed.add(e.code)
}
onkeyup=e=>pressed.delete(e.code)

// Saha, kale direği ve top sabitleri (görsel ile fizik %100 birebir uyumlu)
const floor=546,bar=342,barBack=342,post=108,postR=8,radius=24
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x))

function postSound(){
 if(postCool>0)return
 postCool=.11
 fx(620,410,.16)
 fx(980,710,.11)
}

function spawnSparks(x,y,color,count=12,speed=360){
 for(let i=0;i<count;i++){
  const a=Math.random()*Math.PI*2,sp=90+Math.random()*speed
  particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-80,color,size:4+Math.random()*4,life:.45+Math.random()*.35})
 }
}

function kickoff(){
 players=teams.map((team,i)=>({x:i?889:311,y:floor,vx:0,vy:0,dir:i?-1:1,team,k:kinds[i],cool:0,wind:0,nod:0,hit:false}))
 ball={x:600,y:152,vx:serve*120,vy:0,spin:0,av:serve*4,scored:false}
 trail=[];thinking=0;target=820
}

async function loadMatch(){
 const btn=$('next')
 btn.disabled=true;btn.textContent='Yükleniyor…'
 try{
  await Promise.all(teams.map((id,i)=>portraits[id][kinds[i]].image.decode()))
  if(phase&&state==='menu')start()
 }catch{
  $('hint').textContent='Oyuncu çizimi yüklenemedi. Sunucuyu yeniden başlatıp sayfayı yenile.'
 }finally{btn.disabled=false;btn.textContent=phase?'Maçı başlat  ▶':'Futbolcuları seç →'}
}

function start(){
 document.activeElement.blur();$('setup').hidden=true;$('match').hidden=false
 $('arena-touch').hidden=false
 $('left-touch').hidden=Boolean(net?.side)
 $('right-touch').hidden=net?net.side!==1:bot
 window.scrollTo(0,0)
 $('pause').hidden=Boolean(net)
 score=[0,0];elapsed=0;seconds=90;shake=0;particles=[];trail=[];netShake=[0,0];serve=Math.random()<.5?1:-1
 freeze=1.15;banner='Başlama vuruşu';kickoff();resume();fx(810,1230,.26)
}

function goal(i){
 score[i]++;shake=.42;serve=i?1:-1
 ball.scored=true
 netShake[i?0:1]=1
 freeze=1.65;banner='GOL!  '+clubs[teams[i]][0]
 fx(200,890,.59)
 for(let j=0;j<90;j++){
  particles.push({
   x:i?post:1200-post,y:bar+(floor-bar)*.35,
   vx:(i?1:-1)*(120+Math.random()*580),vy:-120-Math.random()*700,
   color:clubs[teams[i]][1+j%2],size:7,life:1.5
  })
 }
}

const jumpGravity=2300
const fallGravity=3900
function drive(p,i,dt){
 const controls=i&&net?remoteKeys:pressed
 const stats=classes[p.k%3]
 let dir,jump,shoot
 if(i===1&&bot){
  thinking-=dt
  if(thinking<=0){
   thinking=.13
   target=clamp(ball.x+ball.vx*.16+54+18*Math.sin(elapsed*5),ball.x<435&&Math.abs(ball.vx)>75?690:post+54,1200-post-54)
  }
  dir=Math.abs(target-p.x)>16?Math.sign(target-p.x):0
  jump=ball.y<floor-88&&ball.y>180&&Math.abs(ball.x+ball.vx*.22-p.x)<112&&ball.vy>-330
  shoot=Math.abs(p.x-ball.x)<98&&ball.y>p.y-92&&ball.x<p.x+16
 }else{
  dir=+controls.has(i?'ArrowRight':'KeyD')-controls.has(i?'ArrowLeft':'KeyA')
  jump=controls.has(i?'ArrowUp':'KeyW')
  shoot=i?(controls.has('Enter')||controls.has('NumpadEnter')):controls.has('Space')
 }
 const grounded=p.y>=floor
 const botPlayer=i===1&&bot
 p.vx+=(dir*stats[2]-p.vx)*(1-Math.exp(-dt*(grounded?29:21)))
 p.jumpBuffer=jump&&!p.jumpHeld?0.095:Math.max(0,(p.jumpBuffer||0)-dt)
 p.jumpHeld=jump
 if(grounded&&(botPlayer?jump:p.jumpBuffer>0)){
  p.vy=-stats[3]*1.065
  p.jumpBuffer=0
  fx(190,310)
 }
 p.nod=Math.max(0,p.nod-dt);p.cool=Math.max(0,p.cool-dt);p.wind=Math.max(0,p.wind-dt)
 if(shoot&&!p.cool){p.cool=.36;p.wind=.19;p.hit=false}
 p.x=clamp(p.x+p.vx*dt,42,1200-42)
 p.vy+=(p.vy<0?jumpGravity:fallGravity)*dt;p.y+=p.vy*dt
 if(p.y>floor){p.y=floor;p.vy=0}
}

function contactCircle(x,y,r,vx=0,vy=0,restitution=.82,head=null){
 const dx=ball.x-x,dy=ball.y-y,len=Math.hypot(dx,dy),minDist=r+radius
 if(len>=minDist)return false
 const nx=len>1e-5?dx/len:0,ny=len>1e-5?dy/len:-1
 ball.x=x+nx*minDist;ball.y=y+ny*minDist
 const rvx=ball.vx-vx,rvy=ball.vy-vy
 const vn=rvx*nx+rvy*ny
 if(vn>=0)return true
 const impulse=-(1+restitution)*vn
 ball.vx+=impulse*nx;ball.vy+=impulse*ny
 // Teğetsel temas -> doğal falso / spin
 const vt=-rvx*ny+rvy*nx
 ball.av=clamp(ball.av*.6+vt/(radius*1.4),-28,28)
 if(head){
  head.nod=.18
  ball.vy-=75
  ball.vx+=vx*.26
 }
 if(vn<-180)fx(158,66,.09)
 return true
}

// Kale üst direği ve köşesi için kesin kapsül (doğru parçası) çarpışması
function contactSegment(x1,y1,x2,y2,r,restitution=.86,side=0,dt=1/120){
 const abx=x2-x1,aby=y2-y1,ab2=abx*abx+aby*aby
 const t=ab2?clamp(((ball.x-x1)*abx+(ball.y-y1)*aby)/ab2,0,1):0
 const cx=x1+abx*t,cy=y1+aby*t
 const dx=ball.x-cx,dy=ball.y-cy,len=Math.hypot(dx,dy),minDist=r+radius
 if(len>=minDist)return false
 const nx=len>1e-5?dx/len:0,ny=len>1e-5?dy/len:-1
 ball.x=cx+nx*minDist;ball.y=cy+ny*minDist
 const vn=ball.vx*nx+ball.vy*ny
 if(vn<0){
  const impact=-vn
  ball.vx-=(1+restitution)*vn*nx
  ball.vy-=(1+restitution)*vn*ny
  const vt=-ball.vx*ny+ball.vy*nx
  ball.av=clamp(vt/radius,-26,26)
  if(impact>130){
   postSound()
   shake=Math.max(shake,Math.min(.14,impact/3200))
   spawnSparks(cx+nx*r,cy+ny*r,'#e6f8ff',8,240)
  }
 }
 // Top kale üst çatısındaysa sahaya doğru akıcı yuvarlanma garantisi (asla sıkışmaz!)
 if(ny<-.35){
  const pushDir=side===0?1:-1
  ball.vx+=pushDir*480*dt
  if(Math.abs(ball.vx)<85)ball.vx=pushDir*95
 }
 return true
}

function stepBallInGoal(dt){
 // Gol sonrası top kale ağlarının içinde sönümlenerek filede durur
 ball.vy+=1300*dt
 ball.x+=ball.vx*dt;ball.y+=ball.vy*dt
 ball.spin+=ball.av*dt
 ball.vx*=Math.pow(.18,dt);ball.av*=Math.pow(.2,dt)
 const leftGoal=ball.x<600
 if(ball.y>floor-radius){
  ball.y=floor-radius;ball.vy=-Math.abs(ball.vy)*.42;ball.vx*=.85
  if(Math.abs(ball.vy)<30)ball.vy=0
 }
 // Arka file sınırları
 const minX=leftGoal?14+radius:1200-post+radius*.35
 const maxX=leftGoal?post-radius*.35:1186-radius
 if(ball.x<minX){ball.x=minX;ball.vx=Math.abs(ball.vx)*.28;netShake[0]=Math.max(netShake[0],.7)}
 if(ball.x>maxX){ball.x=maxX;ball.vx=-Math.abs(ball.vx)*.28;netShake[1]=Math.max(netShake[1],.7)}
 if(ball.y<bar+postR+radius){ball.y=bar+postR+radius;ball.vy=Math.abs(ball.vy)*.35}
}

function step(dt){
 elapsed+=dt
 shake=Math.max(0,shake-dt)
 postCool=Math.max(0,postCool-dt)
 netShake[0]=Math.max(0,netShake[0]-dt*1.3)
 netShake[1]=Math.max(0,netShake[1]-dt*1.3)

 for(let i=particles.length-1;i>=0;i--){
  const p=particles[i]
  p.x+=dt*p.vx;p.vy+=1100*dt;p.y+=dt*p.vy
  if(p.life!==undefined){p.life-=dt;if(p.life<=0)particles.splice(i,1)}
 }

 if(freeze>0){
  freeze-=dt
  if(ball&&ball.scored)stepBallInGoal(dt)
  if(freeze<=0){kickoff();particles=[]}
  return
 }

 seconds=Math.max(0,seconds-dt)
 if(!seconds){
  state='ended';$('arena-touch').hidden=true;pressed.clear();$('dialog').hidden=false;$('pause').hidden=true
  $('result').textContent=score.join(' – ')+'  ·  '+(score[0]===score[1]?'Berabere':score[0]>score[1]?'1. oyuncu kazandı':bot?'Bot kazandı':'2. oyuncu kazandı')
  $('again').textContent='Rövanş';fx(1200,520,.4);return
 }

 players.forEach((p,i)=>drive(p,i,dt))
 // Oyuncu-oyuncu çarpışması
 const [l,r]=players
 if(r.x-l.x<82&&Math.abs(r.y-l.y)<104){
  const mid=(r.x+l.x)/2
  l.x=clamp(mid-41,42,1200-42-82)
  r.x=l.x+82
 }

 // Top hareketi ve gerçekçi hava sürtünmesi / spin
 ball.vy+=1110*dt
 ball.vx*=Math.pow(.74,dt)
 ball.x+=ball.vx*dt;ball.y+=ball.vy*dt
 ball.spin+=ball.av*dt
 ball.av*=Math.pow(.65,dt)

 // Hızlı top izi kaydet
 if(Math.hypot(ball.vx,ball.vy)>540){
  trail.push({x:ball.x,y:ball.y,a:1})
  if(trail.length>9)trail.shift()
 }
 for(let i=trail.length-1;i>=0;i--){
  trail[i].a-=dt*6.5
  if(trail[i].a<=0)trail.splice(i,1)
 }

 // Top, kafa ve kramponla temas eder.
 for(const p of players){
  const kickP=Math.sin((p.wind/.19)*Math.PI)
  const dx=(ball.x-p.x)*p.dir,dy=ball.y-p.y
  // Krampon şut vuruşu
  const angle=kickP*.46
  const bootX=-23+35*Math.cos(angle)+22*Math.sin(angle)
  const bootY=-40-35*Math.sin(angle)+22*Math.cos(angle)
  if(p.wind>0&&!p.hit&&dx>-4&&Math.hypot(dx-bootX,dy-bootY)<radius+23){
   ball.vx=p.dir*820+p.vx*.28
   ball.vy=-310+Math.min(0,p.vy*.27)
   ball.av=p.dir*18
   p.hit=true;shake=.09;fx(215,52,.11)
   spawnSparks(ball.x-p.dir*14,ball.y+6,'#bcff54',10,280)
  }
  if(!p.wind)p.hit=false
  // 1) Kafa çarpışması
  const headDrop=portraits[p.team][p.k].headDrop||0
  contactCircle(p.x+p.dir*2,p.y-85+headDrop,40,p.vx,p.vy,.84,p)
  // 2) Krampon çarpışması
  contactCircle(p.x+p.dir*bootX,p.y+bootY,19,p.vx,p.vy,.82)
 }

 // Zemin ve tavan çarpışması
 if(ball.y>floor-radius){
  ball.y=floor-radius
  if(ball.vy>65){
   ball.vy=-ball.vy*.67
   if(Math.abs(ball.vy)>160)fx(130,72,.06)
  }else{
   ball.vy=0
  }
  // Akıcı dt-tabanlı zemin yuvarlanma sürtünmesi ve gerçekçi yuvarlanma dönüşü
  ball.vx*=Math.pow(.27,dt)
  ball.av=ball.vx/radius
 }
 if(ball.y<radius){
  ball.y=radius;ball.vy=Math.abs(ball.vy)*.82
 }

 // Kale üst direkleri (eğimli çatı + 90 köşe direği kapsülleri — üstten/alttan geçiş %100 engelli!)
 contactSegment(0,bar,post,bar,postR,.86,0,dt)
 contactSegment(1200,bar,1200-post,bar,postR,.86,1,dt)

 // Saha yan duvarları (yalnızca üst direğin üstündeki alanda)
 if(ball.y<bar){
  if(ball.x<radius){ball.x=radius;ball.vx=Math.abs(ball.vx)*.85}
  if(ball.x>1200-radius){ball.x=1200-radius;ball.vx=-Math.abs(ball.vx)*.85}
 }else{
  // Gol kontrolü: top üst direğin altından kale çizgisini net biçimde geçtiğinde!
  if(ball.y>=bar+postR+radius-1&&ball.x+radius<post){goal(1);return}
  if(ball.y>=bar+postR+radius-1&&ball.x-radius>1200-post){goal(0);return}
 }

 ball.vx=clamp(ball.vx,-1160,1160)
 ball.vy=clamp(ball.vy,-1060,1060)
}

function text(str,x,y,size,color='white'){
 c.textAlign='center';c.font='900 '+size+'px Segoe UI';c.fillStyle=color;c.fillText(str,x,y)
}

const stands=document.createElement('canvas')
stands.width=1200;stands.height=630
function stadium(){
 const g=stands.getContext('2d')
 const sky=g.createLinearGradient(0,0,0,500)
 sky.addColorStop(0,'#091438');sky.addColorStop(.44,'#5443a0');sky.addColorStop(1,'#0a1b44')
 g.fillStyle=sky;g.fillRect(0,0,1200,630)
 for(let i=0;i<4;i++){
  const x=80+i*345
  g.save();g.translate(x,95);g.rotate((1.5-i)*.15)
  rect(g,-61,-18,122,36,6,'#273665')
  g.shadowColor='#94edff';g.shadowBlur=18
  for(let j=0;j<14;j++)rect(g,-55+16*(j%7),-13+15*Math.floor(j/7),12,11,2,'white')
  g.restore()
 }
 for(let i=0;i<3;i++){
  const y=188+i*91
  rect(g,0,y,1200,89,0,'#172655');rect(g,0,y,1200,6,0,'#43bcf9')
  g.globalAlpha=.58
  for(let x=0;x<1200;x+=8)for(let j=0;j<7;j++)oval(g,x+Math.random()*8,y+12+j*11+Math.random()*6,2+Math.random()*1.6,3+Math.random()*2,['#7954bb','#25a9c4','#eef9ff','#ef599d','#475aa3'][Math.floor(Math.random()*5)])
  g.globalAlpha=1
 }
 rect(g,0,454,1200,39,0,'#0a163c')
 g.font='italic 900 21px Segoe UI';g.fillStyle='#bcff54'
 for(let i=0;i<8;i++)g.fillText('O1 DRAFT',26+i*151,481)
 for(let i=0;i<12;i++)rect(g,i*100,493,100,137,0,i%2?'#0ba769':'#07935b')
 g.strokeStyle='#e3fffacc';g.lineWidth=4;g.beginPath();g.ellipse(600,552,133,42,0,0,Math.PI*2);g.stroke()
 rect(g,598,493,4,137,0,'#d1fff3');rect(g,0,550,1200,5,0,'#c5ffe6')
 // Kale çizgisi işaretleri
 rect(g,post-2,493,4,137,0,'#e3fffacc')
 rect(g,1200-post-2,493,4,137,0,'#e3fffacc')
 // Kalelerin arka iç derinliği (top bunun önünde, ön direklerin arkasında görünür!)
 for(let i=0;i<2;i++){
  g.save();if(i){g.translate(1200,0);g.scale(-1,1)}
  g.beginPath()
  g.moveTo(0,barBack);g.lineTo(post,bar);g.lineTo(post,floor);g.lineTo(0,floor);g.closePath()
  g.fillStyle='rgba(6,22,52,.58)';g.fill()
  // Arka köşe destek direği
  rect(g,2,barBack,10,floor-barBack,4,'#93aecb')
  g.restore()
 }
}

function drawGoalsFront(){
 for(let i=0;i<2;i++){
  const rip=netShake[i]
  c.save()
  if(i){c.translate(1200,0);c.scale(-1,1)}

  // File bölgesi (eğimli tavanlı gerçek kale ağı + gol dalgalanması)
  c.save()
  c.beginPath()
  c.moveTo(0,barBack);c.lineTo(post,bar);c.lineTo(post,floor);c.lineTo(0,floor);c.closePath()
  c.clip()
  c.strokeStyle='rgba(232,246,255,.46)';c.lineWidth=1.6
  for(let x=8;x<post;x+=13){
   const wave=rip*Math.sin(elapsed*26+x*.15)*5*(1-x/post)
   c.beginPath()
   c.moveTo(x,barBack+(bar-barBack)*(x/post))
   c.quadraticCurveTo(x+wave,(bar+floor)/2,x,floor)
   c.stroke()
  }
  for(let y=barBack+10;y<floor;y+=14){
   const wave=rip*Math.sin(elapsed*24+y*.12)*4
   c.beginPath()
   c.moveTo(0,y)
   c.quadraticCurveTo(post*.5,y+wave,post,y)
   c.stroke()
  }
  c.restore()

  // Zemin direk gölgesi
  oval(c,post,floor+2,14,4,'rgba(4,24,42,.45)')

  // Ön dikey kale direği (3D metalik parlak silindir görünümü)
  const postGrad=c.createLinearGradient(post-postR,0,post+postR,0)
  postGrad.addColorStop(0,'#9bb0cc')
  postGrad.addColorStop(.35,'#ffffff')
  postGrad.addColorStop(.72,'#dce8f7')
  postGrad.addColorStop(1,'#6d82a4')
  rect(c,post-postR+1,bar,postR*2-2,floor-bar+2,5,postGrad,2.4)

  // Eğimli üst direk (crossbar — fizik segmentiyle 1:1 çakışır!)
  c.save()
  c.lineCap='round'
  // Koyu dış kontur
  c.strokeStyle=ink;c.lineWidth=postR*2+3.2
  c.beginPath();c.moveTo(-4,barBack);c.lineTo(post,bar);c.stroke()
  // Beyaz-gümüş metalik üst direk gövdesi
  const barGrad=c.createLinearGradient(0,barBack-postR,0,bar+postR)
  barGrad.addColorStop(0,'#ffffff')
  barGrad.addColorStop(.55,'#e5effc')
  barGrad.addColorStop(1,'#8ba2c4')
  c.strokeStyle=barGrad;c.lineWidth=postR*2-1.2
  c.beginPath();c.moveTo(-4,barBack);c.lineTo(post,bar);c.stroke()
  // Üst ışık şeridi
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3
  c.beginPath();c.moveTo(2,barBack-3.5);c.lineTo(post-4,bar-3.5);c.stroke()
  c.restore()

  // Ön köşe (90) birleşim kapağı
  oval(c,post,bar,postR+.5,postR+.5,'#f7fbff',2.4)
  oval(c,post-2,bar-2,3,3,'#ffffff')

  c.restore()
 }
}

function drawBall(){
 // Dinamik yükseklik gölgesi (top yükseldikçe küçülür ve yumuşar)
 const h=clamp((floor-radius-ball.y)/460,0,1)
 oval(c,ball.x,floor+2,radius*(1-h*.58),5.5*(1-h*.5),'rgba(0,22,52,'+(0.38*(1-h*.65)).toFixed(3)+')')

 // Hızlı şut izi (motion trail)
 for(let i=0;i<trail.length;i++){
  const tr=trail[i],ratio=(i+1)/trail.length
  oval(c,tr.x,tr.y,radius*(.42+.45*ratio),radius*(.42+.45*ratio),'rgba(186,255,72,'+(tr.a*.22*ratio).toFixed(3)+')')
 }

 c.save()
 c.translate(ball.x,ball.y)

 // Daire içine kırpılmış temiz 32-panel klasik futbol topu
 c.save()
 c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.clip()
 c.fillStyle='#f8fbff';c.fillRect(-radius,-radius,radius*2,radius*2)

 c.rotate(ball.spin)
 // Merkez beşgen ve 5 dış beşgen koordinatları
 const rIn=radius*.42
 const centerPts=[]
 for(let i=0;i<5;i++){
  const ang=-Math.PI/2+i*Math.PI*2/5
  centerPts.push([Math.cos(ang)*rIn,Math.sin(ang)*rIn])
 }
 // Panel dikiş çizgileri
 c.strokeStyle='#b4c3dc';c.lineWidth=1.7
 for(let i=0;i<5;i++){
  const ang=-Math.PI/2+i*Math.PI*2/5
  const [px,py]=centerPts[i]
  const ex=Math.cos(ang)*radius*.88,ey=Math.sin(ang)*radius*.88
  c.beginPath();c.moveTo(px,py);c.lineTo(ex,ey);c.stroke()
  // Yan altıgen bağlantıları
  const angL=ang-.32,angR=ang+.32
  c.beginPath()
  c.moveTo(ex,ey);c.lineTo(Math.cos(angL)*radius*1.08,Math.sin(angL)*radius*1.08)
  c.moveTo(ex,ey);c.lineTo(Math.cos(angR)*radius*1.08,Math.sin(angR)*radius*1.08)
  c.stroke()
 }
 // Merkez siyah beşgen
 shape(c,'#151d36',centerPts,1.4)

 // 5 dış siyah beşgen
 for(let i=0;i<5;i++){
  const ang=-Math.PI/2+i*Math.PI*2/5
  const cx=Math.cos(ang)*radius*1.04,cy=Math.sin(ang)*radius*1.04
  const pts=[]
  for(let j=0;j<5;j++){
   const a=ang+Math.PI+j*Math.PI*2/5
   pts.push([cx+Math.cos(a)*radius*.36,cy+Math.sin(a)*radius*.36])
  }
  shape(c,'#151d36',pts,1.2)
 }
 c.restore()

 // Sabit açılı 3D küre ışık/gölge katmanı (top dönerken ışık yönü sabit kalır!)
 const sphere=c.createRadialGradient(-radius*.32,-radius*.36,radius*.12,0,0,radius*1.05)
 sphere.addColorStop(0,'rgba(255,255,255,.55)')
 sphere.addColorStop(.45,'rgba(255,255,255,0)')
 sphere.addColorStop(.78,'rgba(12,24,58,.24)')
 sphere.addColorStop(1,'rgba(7,14,36,.52)')
 c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.fillStyle=sphere;c.fill()

 // Üst parlak nokta (specular)
 oval(c,-radius*.34,-radius*.38,radius*.22,radius*.13,'rgba(255,255,255,.72)')

 // Net dış kontur
 c.beginPath();c.arc(0,0,radius,0,Math.PI*2)
 c.strokeStyle=ink;c.lineWidth=3.2;c.stroke()
 c.restore()
}

function draw(){
 c.save();c.translate(shake*7*Math.sin(elapsed*96),shake*7*Math.cos(elapsed*79))
 c.drawImage(stands,0,0)
 drawGoalsFront()
 for(let i=0;i<4;i++){
  const x=80+345*i,z=x+Math.sin(elapsed*.64+i)*216
  shape(c,'#c3f9ff12',[[x-48,110],[x+48,110],[z+150,490],[z-150,490]],0)
 }
 for(let i=0;i<12;i++)oval(c,(i*367)%1200,212+(i*73)%210,3,3,'rgba(255,255,255,'+Math.max(0,Math.sin(i*38+elapsed*5))**25+')')

 // Oyuncular
 players.forEach((p,i)=>{
  const h=clamp((floor-p.y)/300,0,1)
  oval(c,p.x,floor+2,44*(1-h*.45),7.5*(1-h*.45),'rgba(3,54,71,'+(0.42*(1-h*.55)).toFixed(3)+')')
  const stride=p.vx/370*Math.sin(elapsed*23)
  footballer(c,p.team,p.k,p.dir,p.x,p.y,stride,Math.sin(p.wind/.19*Math.PI),p.y<floor,Math.sin(p.nod/.18*Math.PI))
  const tag=(i?(bot?'BOT':'2P'):'1P')+' · '+names[p.team][p.k].split(' ').at(-1)
  const width=tag.length*8.8+20
  const ty=p.y-144-(i&&Math.abs(players[0].x-p.x)<150&&Math.abs(players[0].y-p.y)<26?27:0)
  rect(c,p.x-width/2,ty-18,width,25,8,'#091735ed');text(tag,p.x,ty,15,i?'#fff58c':'#aafffd')
 })

 // Top
 drawBall()

 // Ön kale direkleri ve file ağı (topun önünde çizilir -> gerçek derinlik!)


 // Parçacıklar (gol konfetisi, şut ve direk kıvılcımları)
 for(const p of particles){
  const s=p.size||7
  rect(c,p.x-s/2,p.y-s/2,s,s*1.5,2,p.color)
 }
 c.restore()

 // Skor tabelası
 rect(c,285,15,630,66,18,'#08142cf2')
 for(let i=0;i<2;i++){
  const t=clubs[teams[i]]
  rect(c,i?891:301,28,8,40,4,t[1]);text(t[0],i?802:398,56,21);text(score[i],i?687:513,61,37)
 }
 rect(c,548,24,104,47,12,'#bcff54')
 const sec=Math.ceil(seconds)
 text(Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),600,57,27,ink)
 if(freeze>0){rect(c,366,204,468,70,19,'#08132ce8');text(banner,600,249,32,'#cbff65')}
}

let last=performance.now(),acc=0
function frame(now){
 if(state==='live'){
  acc+=Math.max(0,Math.min(.08,(now-last)/1000))
  while(acc>=1/120&&state==='live'){step(1/120);acc-=1/120}
  draw()
 }else acc=0
 last=now;requestAnimationFrame(frame)
}

$('net').onclick=()=>{netMode=true;bot=false;phase=0;menu()}
$('net-create').onclick=()=>duel('create')
$('net-room').onsubmit=e=>{e.preventDefault();duel('join')}
$('net-code').oninput=()=>{$('net-code').value=$('net-code').value.replace(/\D/g,'').slice(0,4)}
async function copyInvite(type){
 if(!net||net.side!==0)return
 const url=new URL('/arena',location.origin)
 url.searchParams.set('room',net.code)
 const value=type==='code'?net.code:url.href
 const field=$('net-copy-value')
 try{
 await navigator.clipboard.writeText(value)
 field.hidden=true
 $('net-copy-status').textContent=type==='code'?'Oda kodu kopyalandı.':'Davet bağlantısı kopyalandı.'
 }catch{
 field.value=value;field.hidden=false;field.focus();field.select()
 $('net-copy-status').textContent='Seçili metni kopyalayabilirsin.'
 }
}
$('net-copy-code').onclick=()=>copyInvite('code')
$('net-copy-link').onclick=()=>copyInvite('link')
async function duel(action){
 const code=$('net-code').value
 if(action==='join'&&!/^\d{4}$/.test(code)){
  $('net-status').textContent='Dört rakamlı oda kodunu yaz.'
  $('net-code').focus()
  return
 }
 net=null
 $('net-invite').hidden=true
 $('net-copy-value').hidden=true
 $('net-copy-status').textContent=''
 $('net-create').disabled=$('net-join').disabled=true
 $('net-status').textContent='Bağlanılıyor…'
 try{
 const session=await roomRequest('arena',{action,code})
 if(!netMode)return
 net=session;phase=0;menu()
 async function poll(){
 if(net!==session)return
 const began=performance.now()
 let interval=40
 try{
 const snapshot=!session.side&&state!=='menu'?{players,ball,seconds,score,freeze,banner,elapsed,shake,state}:undefined
 const reply=await roomRequest('arena',{code:session.code,key:session.key,pick:session.pick,input:[...pressed],state:snapshot})
 if(net!==session)return
 $('net-status').textContent='Oda '+session.code+' · '+(session.pick?(reply.picks[0]&&reply.picks[1]?'Başlıyor…':'Rakibin seçimi bekleniyor'):'Futbolcunu seç')
 remoteKeys=new Set(reply.input)
 if(state==='menu'&&reply.picks[0]&&reply.picks[1]&&!session.launching){
 session.launching=true
 reply.picks.forEach(([team,k],i)=>{teams[i]=team;kinds[i]=k})
 await loadMatch()
 }
 if(session.side&&reply.state&&session.launching){
 const s=reply.state
 ;({players,ball,seconds,score,freeze,banner,elapsed,shake}=s)
 if(s.state==='ended'){
 state='ended';$('arena-touch').hidden=true;draw();$('dialog').hidden=false;$('result').textContent=score.join(' – ');$('again').hidden=true
 }else {state='live';$('dialog').hidden=true}
 }
 }catch(e){interval=1000;if(net===session)$('net-status').textContent=e.message}
 if(net===session)setTimeout(poll,Math.max(8,interval-(performance.now()-began)))
 }
 poll()
 }catch(e){$('net-status').textContent=e.message}
 finally{$('net-create').disabled=$('net-join').disabled=false}
}
const localChange=$('change').onclick
$('change').onclick=()=>{net=null;remoteKeys.clear();$('again').hidden=false;localChange()}
const invitedCode=new URLSearchParams(location.search).get('room')
if(/^\d{4}$/.test(invitedCode)){
 netMode=true;bot=false;$('net-code').value=invitedCode
 $('net-status').textContent='Davete katılmak için Katıl’a bas.'
}
menu();stadium();requestAnimationFrame(frame)

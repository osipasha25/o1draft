const $=id=>document.getElementById(id), V=THREE.Vector3
const pos=new V(),vel=new V(),spawn=new V(),world=new THREE.Group()
scene.add(world)
const keys=new Set(),plane=new THREE.PlaneGeometry(),ring=new THREE.TorusGeometry(1,.045,8,48)
let blocks=[],index=0,ground=null,yaw=0,pitch=-.17,elapsed=0,falls=0,cp=0,slide=0,stun=0,eye=1.55
let joiningPublic=false
let playing=false,screen='home',room=null,clock=0,notice,results='',completed=new Set()
let lunar=false
const palette=()=>themes['theme-'+$('theme').value]
function box(parent,x,y,z,w,h,d,color,lit=false){
 const obj=new THREE.Mesh(sharedBoxGeo,lit?new THREE.MeshBasicMaterial({color}):new THREE.MeshLambertMaterial({color}))
 obj.scale.set(w,h,d);obj.position.set(x,y,z);parent.add(obj);return obj
}
function recolor(){
 const t=palette()
 paintSky($('theme').value)
 scene.fog=new THREE.Fog(t.bg,low?26:38,low?60:158)
 for(const p of blocks){
 const color=p.saved?t.checkpointActive:t[p.type]
 p.body.material.color.set(color)
 if(p.halo)p.halo.material.color.set(p.saved?0xaaff52:color)
 }
}
$('theme').onchange=recolor
function build(n){
 world.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.material){if(o.userData.sign)o.material.map.dispose();o.material.dispose()}})
 world.clear()
 index=n;elapsed=falls=cp=clock=0;results='';clearTimeout(notice);$('toast').textContent=''
 $('zone').textContent=(n+1)+' / '+maps.length+'  ·  '+maps[n].name
 blocks=maps[n].blocks.map((a,i)=>{
 const p={...a,base:new V(...a.pos),group:new THREE.Group(),phase:i*.85,broken:0,timer:0}
 const [w,h,d]=p.size
 world.add(p.group);p.group.position.copy(p.base)
 p.body=box(p.group,0,0,0,w,h,d,0xffffff,a.type==='laser')
 hazardArt(p)
 if(p.type==='laser')laserRig(p)
 else if(!['spinner','jaw','swing'].includes(p.type)){
 box(p.group,0,-h*.5,0,w*.96,.24,d*.96,0x243556)
 box(p.group,0,h*.22,0,w+.02,.075,d+.02,0xc6faff,true)
 const mark=new THREE.Mesh(plane,new THREE.MeshBasicMaterial({map:getDecalTexture(a.type),transparent:true,depthWrite:false}))
 p.mark=mark;mark.rotation.x=-Math.PI/2;if(p.dir===-1)mark.rotation.z=Math.PI;mark.scale.set(w*.93,d*.93,1);mark.position.y=h/2+.01;p.group.add(mark)
 if(p.cpId||p.type==='goal'){
 const goal=p.type==='goal'
 p.halo=new THREE.Mesh(ring,new THREE.MeshBasicMaterial())
 p.halo.scale.setScalar(2.32);p.halo.position.y=2.45;p.group.add(p.halo)
 for(const s of [-1,1]){
 box(p.group,s*2.78,2,0,.25,3,.38,0x243556)
 box(p.group,s*2.78,3.5,0,.3,.75,.42,goal?0xffcf35:0x66ffff,true)
 }
 if(!goal){
 p.sign=new THREE.Mesh(plane,new THREE.MeshBasicMaterial({map:createCheckpointSignTexture(a.cpLabel,false)}))
 p.sign.userData.sign=true;p.sign.position.y=5.55;p.sign.scale.set(3,1.5,1);p.group.add(p.sign)
 }
 }
 }
 return p
 })
 skyline();applyQuality();recolor();spawn.set(0,.5,0);reset(false)
}
function notify(text){clearTimeout(notice);$('toast').textContent=text;notice=setTimeout(()=>$('toast').textContent='',1200)}
function reset(death){
 if(death){falls++;fx(230,50)}
 lunar=false;pos.copy(spawn);vel.set(0,0,0);ground=null;yaw=0;pitch=-.17;slide=stun=0;eye=1.55
 for(const p of blocks)if(p.type==='crumble'){
 p.broken=p.timer=0;p.group.visible=true;p.group.position.copy(p.base);p.body.material.color.set(palette().crumble)
 }
}
function panel(mode,title,msg=''){
 document.getElementById('resume').textContent='Devam et';screen=mode;playing=false;keys.clear();$('parkur-touch').hidden=true;touchLook=null
 if(document.pointerLockElement)document.exitPointerLock()
 $('overlay').hidden=false;$('title').textContent=title;$('message').textContent=msg
 for(const id of ['modes','online','choices','resume','back'])$(id).hidden=true
 $('profile').hidden=mode!=='home'
 $('back').hidden=mode==='home'
 if(mode==='home')$('modes').hidden=false
 if(mode==='online')$('online').hidden=false
 if(mode==='pause')$('resume').hidden=false
 if(mode==='pick'||mode==='vote'){
 $('choices').hidden=false
 $('choices').replaceChildren(...maps.map((m,i)=>{
 const b=document.createElement('button')
 b.textContent=(completed.has(i)&&!room?'✓ ':'')+(i+1)+' · '+m.name
 b.onclick=()=>{if(room){room.vote=i;highlight()}else{build(i);startRun()}}
 return b
 }))
 }
}
function enterRun(){
 playing=true
 screen='play'
 $('overlay').hidden=true
 $('parkur-touch').hidden=!touchInput.matches
}
function lockPointer(onError){
 try{renderer.domElement.requestPointerLock()?.catch(onError)}catch{onError()}
}
function startRun(){
 fx(340,710)
 if(touchInput.matches||room?.code==='APEX'){
  enterRun()
  if(!touchInput.matches)lockPointer(()=>{})
  return
 }
 lockPointer(lockError)
}
function lockError(){if(!playing&&screen!=='vote')panel('pause','Oyuna hazır','Fareyi etkinleştirmek için Devam et düğmesine bas.')}
$('nick').oninput=()=>{$('message').textContent=''}
function validPlayer(){
 const nick=$('nick')
 nick.value=nick.value.trim()
 if(!/^[\p{L}\p{N}_ -]{1,16}$/u.test(nick.value)){
 $('message').textContent='1–16 karakterlik bir oyuncu adı gir. Harf, sayı, boşluk, - ve _ kullanabilirsin.'
 nick.focus();return false
 }
 return true
}
$('exit').onclick=()=>leave()
$('solo').onclick=()=>validPlayer()&&panel('pick','Harita seç','Tek oyunculu')
$('multi').onclick=()=>{
 if(joiningPublic||!validPlayer())return
 joiningPublic=true
 $('solo').disabled=$('multi').disabled=true
 $('multi').textContent='Bağlanıyor…'
 fx(340,710)
 if(!touchInput.matches)lockPointer(()=>{})
 connect('public')
 }
$('back').onclick=()=>{leave();build(0);panel('home','Parkur')}
$('resume').onclick=startRun
document.onpointerlockchange=()=>{
 if(joiningPublic)return
 if(document.pointerLockElement===renderer.domElement){
  if(screen==='vote'||screen==='home'){document.exitPointerLock();return}
  enterRun()
 }else if(playing&&!touchInput.matches)panel('pause','Mola',room?'Odadaki yarış devam ediyor.':maps[index].name)
}
function pauseFromTouch(){
 if(playing)panel('pause','Mola',maps[index].name)
}
$('touch-pause').addEventListener('pointerup',event=>{
 if(event.pointerType==='touch'){event.preventDefault();pauseFromTouch()}
})
$('touch-pause').onclick=pauseFromTouch
bindTouchKeys($('parkur-touch'),()=>playing,(key,down)=>{
 if(!down){keys.delete(key);return}
 keys.add(key)
 if(key==='ShiftLeft'&&ground&&keys.has('KeyW')&&vel.length()>3)slide=.58
})
let touchLook=null
renderer.domElement.addEventListener('pointerdown',event=>{
 if(!playing||document.pointerLockElement===renderer.domElement||touchLook)return
 if(event.pointerType==='mouse'&&event.button!==0)return
 event.preventDefault()
 renderer.domElement.setPointerCapture(event.pointerId)
 touchLook={id:event.pointerId,x:event.clientX,y:event.clientY}
})
renderer.domElement.addEventListener('pointermove',event=>{
 if(!playing||touchLook?.id!==event.pointerId)return
 yaw-=(event.clientX-touchLook.x)*.005
 pitch=THREE.MathUtils.clamp(pitch-(event.clientY-touchLook.y)*.005,-1.5,1.5)
 touchLook.x=event.clientX
 touchLook.y=event.clientY
})
for(const eventName of ['pointerup','pointercancel','lostpointercapture']){
 renderer.domElement.addEventListener(eventName,event=>{if(touchLook?.id===event.pointerId)touchLook=null})
}
onblur=()=>{keys.clear();if(playing)panel('pause','Mola')}
onmousemove=e=>{if(playing&&document.pointerLockElement===renderer.domElement){yaw-=e.movementX*.0022;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0022,-1.5,1.5)}}
onkeydown=e=>{
 if(!playing)return
 if(e.code==='Escape'){panel('pause','Mola',room?'Odadaki yarış devam ediyor.':maps[index].name);return}
 keys.add(e.code)
 if(e.repeat)return
 if(e.code==='KeyR')reset(false)
 if(e.key==='Shift'&&ground&&(keys.has('KeyW')||keys.has('ArrowUp'))&&vel.length()>3)slide=.58
}
onkeyup=e=>keys.delete(e.code)
onresize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();resizeBuffer()}
function land(p){
 lunar=false;ground=p;vel.y=0
 if(p.cpId&&!p.saved&&Number(p.cpId.at(-1))>cp){
 cp=Number(p.cpId.at(-1));spawn.copy(p.base);spawn.y+=.5
 p.saved=true;p.sign.material.map.dispose();p.sign.material.map=createCheckpointSignTexture(p.cpLabel,true)
 recolor();notify('✓ Kontrol noktası '+cp+' kaydedildi');fx(510,1300,.34)
 }
 if(p.type==='crumble'&&p.timer<=0){p.timer=.95;fx(430,85,.85)}
 if(p.type==='boost'){vel.x=-Math.sin(yaw)*16;vel.z=-Math.cos(yaw)*16}
 if(p.type==='moon'){lunar=true;vel.y=17.5;ground=null;fx(240,1100,.42)}
 if(p.type==='bounce'){vel.y=22;ground=null;fx(180,950,.32)}
 if(p.type==='goal'){
 fx(420,1550,.48)
 results=elapsed.toFixed(2)+' sn · '+falls+' düşme'
 if(room){room.finish=true;panel('waiting','Bitiş!',results+' · Oylama açılıyor…')}
 else{
 completed.add(index)
 panel('pick',completed.size===maps.length?maps.length+' harita tamamlandı!':'Parkur tamamlandı!',results+' · Sonraki haritayı seç.')
 }
 }
}
function step(dt){
 elapsed+=dt;clock+=dt
 const t=room?(performance.now()-room.epoch)/1000:clock
 for(const p of blocks){
 const a=p.group.position
 updateObstacle(p,t)
 if(p.moveAxis){
 const axis=p.moveAxis,prev=a[axis]
 if(p.type==='laser'){
 const host=blocks[p.host]
 a.copy(host.group.position)
 a.y+=host.size[1]/2+(axis==='x'?1.02:1.01)
 p.glow.material.opacity=.3+.14*Math.sin(t*9)
 }else a.copy(p.base)
 a[axis]+=Math.sin(t*p.moveSpeed+p.phase)*p.moveRange
 if(ground===p)pos[axis]+=a[axis]-prev
 }
 if(p.halo)p.halo.scale.setScalar(2.3+.06*Math.sin(t*3))
 if(p.type==='spinner')p.group.rotation.y=t*1.65
 if(p.type==='crumble'){
 if(p.timer>0){
 p.timer-=dt
 const k=Math.max(0,p.timer/.95)
 p.body.material.color.set(palette().crumble).lerp(new THREE.Color(0xff2638),1-k)
 a.x=p.base.x+Math.sin(t*55)*.11*(1-k)
 if(k===0){p.timer=0;p.broken=2.4;p.group.visible=false;if(ground===p)ground=null}
 }else if(p.broken>0){
 p.broken=Math.max(0,p.broken-dt)
 if(!p.broken){p.group.visible=true;p.body.material.color.set(palette().crumble);a.copy(p.base)}
 }
 }
 }
 const pressed=(a,b)=>Number(keys.has(a)||keys.has(b))
 yaw+=(pressed('KeyQ')-pressed('KeyE'))*dt*2.1
 const f=pressed('KeyW','ArrowUp')-pressed('KeyS','ArrowDown'),r=pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft')
 const duck=pressed('ShiftLeft','ShiftRight')
 slide=duck?Math.max(0,slide-dt):0
 eye+=((duck?.76:1.55)-eye)*dt*18
 const speed=(slide?14:duck?5.5:10.6)/Math.max(1,Math.hypot(f,r))
 const accel=ground?(ground.type==='ice'?5:21):9
 stun=Math.max(0,stun-dt)
 if(!stun){
 vel.x+=((r*Math.cos(yaw)-f*Math.sin(yaw))*speed-vel.x)*accel*dt
 vel.z+=((-f*Math.cos(yaw)-r*Math.sin(yaw))*speed-vel.z)*accel*dt
 }
 if(ground&&keys.has('Space')){vel.y=duck?9.6:11.4;ground=null;fx(190,390)}
 for(const p of blocks)if(p.type==='wind'&&Math.abs(pos.z-p.base.z)<3.5&&Math.abs(pos.x-p.base.x)<4&&Math.abs(pos.y-p.base.y)<3.6)vel.x+=p.dir*dt*42
 if(ground?.type==='belt')pos.x+=ground.dir*dt*4.2
 const old=pos.clone()
 vel.y-=(lunar?18:26.8)*dt;pos.addScaledVector(vel,dt);ground=null
 for(const p of blocks){
 if(p.broken)continue
 const a=p.group.position,[w,h,d]=p.size,top=a.y+h/2,bottom=a.y-h/2
 let x=pos.x-a.x,z=pos.z-a.z
 if(p.type==='spinner'){
 const s=Math.sin(p.group.rotation.y),c=Math.cos(p.group.rotation.y)
 ;[x,z]=[x*c-z*s,x*s+z*c]
 }
 const rad=.37
 if(Math.abs(x)>=w/2+rad||Math.abs(z)>=d/2+rad)continue
 if(p.type==='laser'||p.type==='spinner'||p.type==='jaw'||p.type==='swing'){
 if(!stun&&pos.y<top&&pos.y+eye+.17>bottom){
 stun=.24;ground=null;vel.set(x>=0?7:-7,6,8);fx(160,40)
 }
 continue
 }
 if(vel.y<=0&&old.y>=top-.001&&pos.y<=top){
 pos.y=top;land(p);if(!playing)return
 }else if(pos.y<top&&pos.y+eye+.17>bottom){
 if(old.y+eye+.17<=bottom&&vel.y>0){pos.y=bottom-eye-.17;vel.y=0}
 else if(Math.abs(old.z-a.z)>=d/2+rad){pos.z=old.z;vel.z=0}
 else if(Math.abs(old.x-a.x)>=w/2+rad){pos.x=old.x;vel.x=0}
 }
 }
 if(pos.y<spawn.y-13)reset(true)
}
let last=performance.now(),acc=0,frames=0,fps=0,since=last
function draw(now){
 const dt=Math.min(.1,(now-last)/1000);last=now
 if(playing){
 acc+=dt
 while(playing&&acc>=1/120){step(1/120);acc-=1/120}
 }else acc=0
 for(const p of blocks){
 p.group.visible=!p.broken&&Math.abs(p.group.position.z-pos.z)<(low?56:158)
 if(p.group.visible)animateSurface(p,clock)
 }
 camera.position.copy(pos);camera.position.y+=eye
 camera.rotation.set(pitch,yaw,0,'YXZ')
 armGroup.position.y=-.34+.02*Math.sin(elapsed*12)
 const remain=ground?.timer||0
 $('meter').classList.toggle('on',remain>0&&playing)
 if(remain>0){const bar=$('meter').firstElementChild;bar.style.width=remain/.95*100+'%';bar.style.background=remain<.4?'#ff3344':'#ffcc34'}
 frames++
 if(now-since>500){fps=Math.round(1000*frames/(now-since));frames=0;since=now;adapt(fps)}
 if(frames%5===0)$('stats').textContent=elapsed.toFixed(1)+' sn  ·  '+falls+' düşme  ·  CP '+cp+'/'+maps[index].checkpoints+'  ·  '+fps+' FPS'
 if(typeof drawRemotePlayers==='function')drawRemotePlayers(dt,now)
 renderer.render(scene,camera);requestAnimationFrame(draw)
}
build(0);panel('home','Parkur');requestAnimationFrame(draw)


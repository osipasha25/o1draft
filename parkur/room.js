const avatars=new Map()
function leave(){
 if(room)send({action:'leave',code:room.code,key:room.key}).catch(()=>{})
 room=null
 for(const a of avatars.values())disposeAvatar(a)
 avatars.clear();$('roomInfo').textContent=''
}
function disposeAvatar(a){scene.remove(a);a.children.forEach(o=>{o.material.map?.dispose();o.material.dispose()})}
function send(data){
 return requestGame('/room',data)
}
function highlight(){
 for(const [i,b] of [...$('choices').children].entries()){
 b.classList.toggle('active',i===room.vote)
 b.textContent=(i+1)+' · '+maps[i].name+' · '+room.votes[i]+' oy'
 }
}
function sync(s,enter=false){
 const r=room
 r.id=s.id
 r.livePositions=Boolean(s.livePositions)
 $('roomInfo').textContent='Oda '+s.code+' · '+s.peers.length+(s.code==='APEX'?' oyuncu':'/8')
 if(r.round!==s.round){
 Object.assign(r,{round:s.round,finish:false,vote:-1,epoch:performance.now()-s.age})
 build(s.map)
 if(enter){
  enterRun()
  if(!touchInput.matches&&!document.pointerLockElement)notify('Etrafa bakmak için sahayı fareyle sürükle.')
 }else{
  panel('pause',maps[s.map].name,'Oda '+s.code+' · İlk bitiren oylamayı başlatır.')
  $('resume').textContent='Yarışa gir'
 }
 }
 if(s.remaining&&r.skipVoteRound!==s.round){
 if(screen!=='vote')panel('vote','Haritayı oylayın')
 r.votes=s.votes;highlight()
 $('message').textContent=(results?results+' · ':'')+Math.ceil(s.remaining/1000)+' sn kaldı · Eşitlikte kura çekilir.'
 }
 syncAvatars(s.peers,true)
}
function syncAvatars(peers,full=false){
 const live=new Set()
 for(const p of peers){
 if(p.id===room.id||!p.pos)continue
 live.add(p.id)
 if(!avatars.has(p.id)){
 const a=new THREE.Group()
 box(a,0,1,0,.65,.78,.4,0x2865ff)
 box(a,0,1.63,0,.56,.55,.55,0xffaa58)
 for(const side of [-1,1])box(a,.18*side,.3,0,.28,.6,.34,0x132944)
 a.children.forEach(o=>{o.material.transparent=true;o.material.opacity=.68})
 const tag=document.createElement('canvas');tag.width=320;tag.height=64
 const ctx=tag.getContext('2d');ctx.fillStyle='#0e173ed9';ctx.fillRect(0,0,320,64)
 ctx.font='bold 30px Segoe UI';ctx.textAlign='center';ctx.fillStyle='white';ctx.fillText(p.nick,160,42,300)
 const label=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(tag)}))
 label.scale.set(2.5,.5,1);label.position.y=2.35;a.add(label)
 a.position.fromArray(p.pos)
 a.userData.target=a.position.clone()
 scene.add(a);avatars.set(p.id,a)
 }
 const a=avatars.get(p.id)
 a.userData.target.fromArray(p.pos)
 if(a.position.distanceToSquared(a.userData.target)>16)a.position.copy(a.userData.target)
 }
 if(full)for(const [id,a] of avatars)if(!live.has(id)){disposeAvatar(a);avatars.delete(id)}
}
window.addEventListener('parkour-positions',({detail})=>{
 if(room?.livePositions&&room.code===detail.code&&room.round===detail.round)syncAvatars(detail.players)
})
function drawRemotePlayers(dt,now){
 const r=room
 if(r?.livePositions&&playing&&now>=(r.nextPoseAt||0)){
  if(!streamGamePosition(r.round,pos.toArray()))r.livePositions=false
  r.nextPoseAt=now+37
 }
 const blend=1-Math.exp(-dt*(r?.livePositions?34:20))
 for(const a of avatars.values()){
  a.position.lerp(a.userData.target,blend)
  a.visible=a.position.distanceTo(pos)>.85
 }
}
async function poll(r){
 if(room!==r)return
 const began=performance.now()
 try{
 const s=await send({key:r.key,code:r.code,round:r.round,pos:pos.toArray(),finish:r.finish,vote:r.vote,watchPositions:true})
 if(room!==r)return
 r.failures=0
 sync(s);setTimeout(()=>poll(r),Math.max(8,(s.remaining?200:s.livePositions?230:48)-(performance.now()-began)))
 }catch(e){
 if(room!==r)return
 r.failures=(r.failures||0)+1
 if(e.transient&&r.failures<=6){
  $('roomInfo').textContent='Bağlantı yeniden kuruluyor…'
  setTimeout(()=>poll(r),Math.min(1600,400*r.failures))
 }else{leave();panel('home','Bağlantı kesildi',e.message)}
 }
}
async function connect(action){
 const publicJoin=action==='public'
 $('join').disabled=$('create').disabled=true
 try{
  const s=await send({action,nick:$('nick').value.trim(),code:$('code').value.trim().toUpperCase(),watchPositions:true})
  if(screen!=='online'&&!publicJoin)return
  room={key:s.key,code:s.code,skipVoteRound:publicJoin&&s.remaining?s.round:null}
  sync(s,publicJoin)
  poll(room)
 }catch(e){panel('home','Bağlantı kurulamadı',e.message)}
 finally{
  $('join').disabled=$('create').disabled=false
  if(publicJoin){
   joiningPublic=false
   $('solo').disabled=$('multi').disabled=false
   $('multi').textContent='Çevrimiçi'
  }
 }
}
$('join').onclick=()=>connect('join')
$('create').onclick=()=>connect('create')

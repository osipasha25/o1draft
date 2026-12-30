for(const t of Object.values(themes))Object.assign(t,{jaw:0xd42155,swing:0xff591e,wind:0x20c7b5,lift:0x527fff,belt:0xf06d23,moon:0x874bdf})
const marks=new Map()
function getDecalTexture(type){
 if(marks.has(type))return marks.get(type)
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const c=canvas.getContext('2d')
 c.translate(256,256)
 c.lineWidth=6;c.strokeStyle='#eaffff';c.fillStyle='#f4ffff'
 c.lineJoin=c.lineCap='round'
 function path(...points){
 c.beginPath()
 for(const [x,y] of points)c.lineTo(x,y)
 c.stroke()
 }
 function arc(r,start=0,end=Math.PI*2){
 c.beginPath();c.arc(0,0,r,start,end);c.stroke()
 }
 function arrow(y){path([-75,y+30],[0,y-12],[75,y+30])}
 c.globalAlpha=.23;c.lineWidth=2
 for(let i=-192;i<=192;i+=64){path([i,-222],[i,222]);path([-222,i],[222,i])}
 c.globalAlpha=.9
 for(let i=0;i<4;i++){
 c.rotate(Math.PI/2);c.lineWidth=9
 path([-150,-231],[-201,-231],[-231,-201],[-231,-150])
 c.lineWidth=3;path([-132,-231],[132,-231])
 for(let k=-2;k<=2;k++)c.fillRect(k*15-3,-219,6,10)
 }
 c.lineWidth=14
 if(type!=='normal'){
 c.fillStyle='#061d484d';c.beginPath();c.arc(0,0,152,0,Math.PI*2);c.fill()
 c.lineWidth=4;arc(153);c.lineWidth=14
 }
 switch(type){
 case 'normal':c.globalAlpha=.62;c.lineWidth=6;arrow(0);break
 case 'wind':case 'boost':case 'belt':
 if(type==='belt'||type==='wind')c.rotate(Math.PI/2)
 for(const y of [-76,-12,52])arrow(y)
 break
 case 'moving':case 'lift':
 if(type==='lift')c.rotate(Math.PI/2)
 path([-115,0],[115,0]);path([-62,-48],[-115,0],[-62,48]);path([62,-48],[115,0],[62,48]);break
 case 'bounce':arrow(-62);path([-65,12],[65,12],[-65,54],[65,54],[-65,96],[65,96]);break
 case 'ice':
 for(let i=0;i<6;i++){c.rotate(Math.PI/3);path([0,0],[0,-122]);path([-32,-88],[0,-58],[32,-88])}
 break
 case 'moon':
 arc(69);c.save();c.rotate(-.47);c.scale(1,.28);arc(129);c.restore();break
 case 'crumble':
 path([0,-117],[113,78],[-113,78],[0,-117]);path([0,-40],[0,13]);path([0,43],[0,46]);break
 case 'checkpoint':path([-84,0],[-27,58],[91,-57]);break
 case 'goal':
 c.fillStyle='#fff'
 for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2)c.fillRect(-108+36*i,-72+36*j,36,36)
 break
 }
 const tex=new THREE.CanvasTexture(canvas)
 tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 marks.set(type,tex);return tex
}
function laserRig(p){
 const vertical=p.moveAxis==='x'
 const [w,h,d]=p.size
 p.core=box(p.group,0,0,0,vertical?.154:w,vertical?h:.154,.154,0xfff4fa,true)
 p.core.scale[vertical?'x':'y']=.05
 p.glow=box(p.group,0,0,0,w+.14,h+.14,d+.14,0xff165c,true)
 Object.assign(p.glow.material,{transparent:true,opacity:.25,depthWrite:false,blending:THREE.AdditiveBlending})
 for(const s of [-1,1]){
 const x=vertical?0:s*w/2,y=vertical?s*h/2:0
 box(p.group,x,y,0,.27,.28,.32,0x182442)
 box(p.group,x*.94,y*.91,0,.22,.22,.26,0xff385f,true)
 }
}
function animateSurface(p,t){
 if(!p.mark)return
 const wave=Math.sin(5*t+p.phase)
 const mark=p.mark
 if(p.type==='moon')mark.rotation.z=t*.65
 if(p.type==='belt')mark.position.x=p.dir*((t*1.65)%1-.5)*.32
 if(p.type==='boost')mark.position.z=-((t*1.8)%1-.5)*.28
 if(p.type==='crumble'&&p.timer>0)mark.material.opacity=.7+.3*Math.cos(36*t)
 else mark.material.opacity=p.type==='normal'?1:.88+.12*wave
 if(p.type==='bounce'||p.type==='checkpoint'){
 const k=.93+.034*wave
 mark.scale.set(p.size[0]*k,p.size[2]*k,1)
 }
}
const quality=document.getElementById('gfx')
function defaultQuality(){
 if(touchInput.matches)return 'pattis'
 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
 const id=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):''
 return /GeForce|Quadro|Radeon (RX|Pro)|Arc\(TM\) A/i.test(id)&&!/SwiftShader|llvmpipe|Microsoft Basic/i.test(id)?'medium':'pattis'
}
quality.value=defaultQuality()
let scaleFactor=1,low=false,slow=0
function resizeBuffer(){
 const limit=low?Math.min(1,880/innerWidth,520/innerHeight):quality.value==='high'?Math.min(1.5,devicePixelRatio):1
 renderer.setPixelRatio(limit*scaleFactor)
 renderer.setSize(innerWidth,innerHeight,false)
}
function applyQuality(){
 low=quality.value==='pattis';scaleFactor=1;slow=0
 resizeBuffer()
 camera.far=low?66:quality.value==='medium'?160:340
 camera.updateProjectionMatrix()
 world.children.forEach(o=>{if(o.isInstancedMesh)o.visible=!low})
 scene.fog=new THREE.Fog(palette().bg,low?26:38,low?60:158)
}
function adapt(rate){
 if(!low||!playing)return
 slow=rate<55?slow+1:0
 if(slow>=2&&scaleFactor>.55){scaleFactor=Math.max(.55,scaleFactor-.12);resizeBuffer();slow=0}
}
quality.onchange=applyQuality

function hazardArt(p){
 if(p.type==='jaw'){
 box(p.group,-p.side*1.41,0,0,.14,2.5,.55,0xffec64,true)
 for(let i=-1;i<=1;i++){
 const stripe=box(p.group,0,i*.66,.27,2.45,.18,.05,0x2e123d)
 stripe.rotation.z=p.side*.15
 }
 }
 if(p.type==='swing'){
 p.cable=box(p.group,0,2,0,.115,4,.115,0xd4e7ff)
 box(p.group,0,0,0,1.56,.32,1.56,0xffed67,true)
 box(p.group,0,0,0,.28,1.55,1.55,0x3d1336)
 }
 if(p.type==='wind'){
 p.streaks=[]
 for(let i=0;i<6;i++)p.streaks.push(box(p.group,0,.84+.28*(i%3),i-2.5,1.2,.052,.052,0xafffff,true))
 }
}
function updateObstacle(p,t){
 const a=p.group.position
 if(p.type==='swing'){
 const angle=Math.sin(t*2.25+p.phase)*.86
 const dx=4*Math.sin(angle),dy=4*Math.cos(angle)
 a.x=p.base.x+dx;a.y=p.base.y+4-dy
 p.cable.position.set(-dx/2,dy/2,0);p.cable.rotation.z=angle
 }
 if(p.type==='jaw'){
 const gap=1.08+Math.sin(t*2.1+p.base.z)*1.04
 a.x=p.base.x+p.side*(1.5+gap)
 }
 if(p.streaks)for(let i=0;i<p.streaks.length;i++)p.streaks[i].position.x=p.dir*((t*6+i*2.33)%6-3)
}

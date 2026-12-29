const skyCanvas=document.createElement('canvas')
skyCanvas.width=1536;skyCanvas.height=900
const sky=new THREE.CanvasTexture(skyCanvas)
sky.colorSpace=THREE.SRGBColorSpace
function paintSky(key){
 const c=skyCanvas.getContext('2d'),colors={
 cyber:['#070b23','#233677','#b455ab','#0c193d'],
 day:['#1462cc','#42b1fc','#cef9ff','#458db9'],
 sunset:['#34124b','#b83970','#ffb558','#451852']
 }[key]
 const gradient=c.createLinearGradient(0,0,0,900)
 colors.forEach((v,i)=>gradient.addColorStop([0,.26,.45,.86][i],v))
 c.fillStyle=gradient;c.fillRect(0,0,1536,900)
 if(key!=='day'){
 for(let i=0;i<450;i++){
 c.fillStyle='rgba(255,255,255,'+Math.random()+')'
 c.fillRect(Math.random()*1536,Math.random()*350,1+i%2,1+i%2)
 }
 }
 const glow=c.createRadialGradient(1070,252,60,1070,252,220)
 glow.addColorStop(0,'#ffda9977');glow.addColorStop(1,'#ffdc9900')
 c.fillStyle=glow;c.fillRect(820,0,500,500)
 c.fillStyle=key==='cyber'?'#ffccd9':'#fff9dc';c.beginPath();c.arc(1070,252,62,0,Math.PI*2);c.fill()
 sky.needsUpdate=true;scene.background=sky
}
function skyline(){
 const towers=new THREE.InstancedMesh(sharedBoxGeo,new THREE.MeshLambertMaterial(),80)
 const glass=new THREE.InstancedMesh(sharedBoxGeo,new THREE.MeshBasicMaterial(),80*13)
 const temp=new THREE.Object3D()
 function put(mesh,i,x,y,z,w,h,d,color){
 temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.updateMatrix()
 mesh.setMatrixAt(i,temp.matrix);mesh.setColorAt(i,new THREE.Color(color))
 }
 for(let i=0;i<80;i++){
 const h=4+Math.sin(i*122)*9+blocks[Math.floor(i*blocks.length/80)].base.y
 const x=(i%2?1:-1)*(15+Math.abs(Math.sin(i*64))*32),z=10+i*(blocks.at(-1).base.z-40)/80
 put(towers,i,x,h-28,z,4,42,4,i%3?0x17274b:0x313268)
 for(let j=0;j<13;j++)put(glass,i*13+j,x,h-7-j*1.7,z,4.04,j?.14:.25,4.04,j&&j%3?0x334978:i%3?0x38cafa:0xec7aff)
 }
 world.add(towers,glass)
}

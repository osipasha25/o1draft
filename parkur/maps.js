const maps = [
  {
    name: "Siber Wipeout",
    blocks: [
      { pos: [0, 0, 0], size: [16, 1, 16], type: "normal" },
      { pos: [0, 0.4, -13], size: [4.6, 1, 4.6], type: "normal" },
      { pos: [2.4, 0.8, -22], size: [4.2, 1, 4.2], type: "normal" },
      { pos: [0.4, 1.2, -31], size: [4.6, 1, 4.6], type: "normal" },
      { pos: [0, 1.5, -40], size: [4.8, 1, 8.0], type: "normal" },
      { pos: [0, 2.55, -40], size: [0.24, 1.85, 0.24], type: "laser", moveAxis: "x", moveRange: 2.1, moveSpeed: 2.1, pushForce: 16.0 },
      { pos: [0, 1.8, -52.5], size: [9, 1, 9], type: "checkpoint", cpId: "m1_cp1", cpLabel: "CP 1" },
      { pos: [0, 2.2, -64], size: [4.6, 1, 5.5], type: "boost" },
      { pos: [0, 2.6, -75.5], size: [4.4, 1, 5.5], type: "moving", moveAxis: "x", moveRange: 2.6, moveSpeed: 2.2 },
      { pos: [0, 3.6, -75.5], size: [4.2, 0.22, 0.22], type: "laser", moveAxis: "y", moveRange: 0.65, moveSpeed: 2.1, pushForce: 16.5 },
      { pos: [-2.8, 3.1, -86.5], size: [4.0, 1, 4.0], type: "crumble" },
      { pos: [2.6, 3.5, -96.5], size: [4.0, 1, 4.0], type: "ice" },
      { pos: [0, 3.8, -108.5], size: [9, 1, 9], type: "checkpoint", cpId: "m1_cp2", cpLabel: "CP 2" },
      { pos: [0, 4.2, -120], size: [4.4, 1, 4.4], type: "bounce" },
      { pos: [0, 10.2, -134.5], size: [7.0, 1, 7.0], type: "goal" }
    ]
  },
  {
    name: "Buzul Vadisi",
    blocks: [
      { pos: [0, 0, 0], size: [16, 1, 16], type: "normal" },
      { pos: [0, 0.5, -13.5], size: [4.6, 1, 7.5], type: "ice" },
      { pos: [0, 1.55, -13.5], size: [0.24, 1.85, 0.24], type: "laser", moveAxis: "x", moveRange: 2.1, moveSpeed: 2.2, pushForce: 16.5 },
      { pos: [-3.2, 1.1, -25], size: [4.2, 1, 7.0], type: "ice" },
      { pos: [3.0, 1.6, -36.5], size: [4.2, 1, 7.0], type: "ice" },
      { pos: [0, 2.0, -47.5], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [0, 2.3, -59.5], size: [9, 1, 9], type: "checkpoint", cpId: "m2_cp1", cpLabel: "CP 1" },
      { pos: [0, 2.7, -71], size: [4.6, 1, 7.5], type: "ice" },
      { pos: [0, 3.75, -71], size: [4.4, 0.22, 0.22], type: "laser", moveAxis: "y", moveRange: 0.65, moveSpeed: 2.1, pushForce: 16.5 },
      { pos: [0, 3.1, -82.5], size: [4.4, 1, 5.5], type: "moving", moveAxis: "x", moveRange: 2.6, moveSpeed: 2.2 },
      { pos: [0, 3.5, -94.5], size: [9, 1, 9], type: "checkpoint", cpId: "m2_cp2", cpLabel: "CP 2" },
      { pos: [0, 3.9, -106], size: [4.4, 1, 5.5], type: "boost" },
      { pos: [0, 4.4, -118], size: [4.4, 1, 7.0], type: "ice" },
      { pos: [0, 4.9, -130], size: [7.0, 1, 7.0], type: "goal" }
    ]
  },
  {
    name: "Zıplama Kulesi",
    blocks: [
      { pos: [0, 0, 0], size: [16, 1, 16], type: "normal" },
      { pos: [0, 0.4, -13.5], size: [4.4, 1, 4.4], type: "bounce" },
      { pos: [0, 6.4, -27.5], size: [4.6, 1, 4.6], type: "normal" },
      { pos: [3.2, 6.9, -38], size: [4.2, 1, 4.2], type: "bounce" },
      { pos: [3.2, 12.9, -52.5], size: [9, 1, 9], type: "checkpoint", cpId: "m3_cp1", cpLabel: "CP 1" },
      { pos: [0, 13.4, -64], size: [4.4, 1, 4.4], type: "bounce" },
      { pos: [0, 19.4, -78], size: [4.6, 1, 7.0], type: "ice" },
      { pos: [0, 20.45, -78], size: [0.24, 1.85, 0.24], type: "laser", moveAxis: "x", moveRange: 2.0, moveSpeed: 2.2, pushForce: 16.5 },
      { pos: [0, 19.8, -89.5], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [0, 20.1, -101.5], size: [9, 1, 9], type: "checkpoint", cpId: "m3_cp2", cpLabel: "CP 2" },
      { pos: [0, 20.5, -113], size: [4.4, 1, 4.4], type: "bounce" },
      { pos: [0, 26.5, -127], size: [7.2, 1, 7.2], type: "goal" }
    ]
  },
  {
    name: "Tırmanma Basamakları",
    blocks: [
      { pos: [0, 0, 0], size: [16, 1, 16], type: "normal" },
      { pos: [0, 1.35, -13], size: [4.2, 1.0, 4.0], type: "normal" },
      { pos: [-2.8, 2.7, -22.5], size: [4.0, 1.0, 4.0], type: "crumble" },
      { pos: [2.6, 4.05, -32], size: [4.0, 1.0, 4.0], type: "ice" },
      { pos: [0, 5.3, -43.5], size: [9, 1, 9], type: "checkpoint", cpId: "m4_cp1", cpLabel: "CP 1" },
      { pos: [0, 6.65, -55], size: [4.2, 1.0, 4.2], type: "normal" },
      { pos: [0, 7.65, -55], size: [4.0, 0.22, 0.22], type: "laser", moveAxis: "y", moveRange: 0.6, moveSpeed: 2.0, pushForce: 16.0 },
      { pos: [-2.6, 8.0, -65], size: [4.0, 1.0, 4.0], type: "normal" },
      { pos: [2.6, 9.35, -75], size: [4.0, 1.0, 4.0], type: "crumble" },
      { pos: [0, 10.6, -86.5], size: [9, 1, 9], type: "checkpoint", cpId: "m4_cp2", cpLabel: "CP 2" },
      { pos: [0, 11.9, -98], size: [4.2, 1.0, 4.2], type: "bounce" },
      { pos: [0, 17.9, -112], size: [7.2, 1, 7.2], type: "goal" }
    ]
  },
  {
    name: "Lazer Koridoru",
    blocks: [
      { pos: [0, 0, 0], size: [16, 1, 16], type: "normal" },
      { pos: [0, 0.5, -13.5], size: [4.8, 1, 7.2], type: "normal" },
      { pos: [0, 1.55, -13.5], size: [4.6, 0.22, 0.22], type: "laser", moveAxis: "y", moveRange: 0.65, moveSpeed: 2.1, pushForce: 16.5 },
      { pos: [0, 1.0, -25], size: [4.8, 1, 7.2], type: "normal" },
      { pos: [0, 2.05, -25], size: [0.24, 1.85, 0.24], type: "laser", moveAxis: "x", moveRange: 2.1, moveSpeed: 2.3, pushForce: 16.5 },
      { pos: [0, 1.4, -37], size: [9, 1, 9], type: "checkpoint", cpId: "m5_cp1", cpLabel: "CP 1" },
      { pos: [0, 1.9, -48.5], size: [4.4, 1, 5.5], type: "moving", moveAxis: "x", moveRange: 2.6, moveSpeed: 2.2 },
      { pos: [0, 2.4, -60], size: [4.8, 1, 7.2], type: "ice" },
      { pos: [0, 3.45, -60], size: [0.24, 1.85, 0.24], type: "laser", moveAxis: "x", moveRange: 2.1, moveSpeed: 2.4, pushForce: 17.0 },
      { pos: [0, 2.8, -72], size: [9, 1, 9], type: "checkpoint", cpId: "m5_cp2", cpLabel: "CP 2" },
      { pos: [0, 3.3, -83.5], size: [4.4, 1, 5.5], type: "boost" },
      { pos: [0, 3.7, -95], size: [4.4, 1, 5.5], type: "moving", moveAxis: "x", moveRange: 2.6, moveSpeed: 2.3 },
      { pos: [0, 4.2, -106.5], size: [7.2, 1, 7.2], type: "goal" }
    ]
  },
  {
    name: "Çöken Köprüler",
    blocks: [
      { pos: [0, 0, 0], size: [16, 1, 16], type: "normal" },
      { pos: [0, 0.4, -13], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [0, 0.8, -22.5], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [2.8, 1.2, -32], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [0, 1.6, -43.5], size: [9, 1, 9], type: "checkpoint", cpId: "m6_cp1", cpLabel: "CP 1" },
      { pos: [0, 2.0, -55], size: [4.4, 1, 5.5], type: "boost" },
      { pos: [-2.8, 2.4, -65], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [2.8, 2.8, -74.5], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [0, 3.2, -86.5], size: [9, 1, 9], type: "checkpoint", cpId: "m6_cp2", cpLabel: "CP 2" },
      { pos: [0, 3.6, -98], size: [4.4, 1, 6.5], type: "ice" },
      { pos: [0, 4.65, -98], size: [4.2, 0.22, 0.22], type: "laser", moveAxis: "y", moveRange: 0.65, moveSpeed: 2.1, pushForce: 16.5 },
      { pos: [0, 4.1, -109.5], size: [7.2, 1, 7.2], type: "goal" }
    ]
  },
  {
    name: "Hız & Dönen Kollar",
    blocks: [
      { pos: [0, 0, 0], size: [16, 1, 16], type: "normal" },
      { pos: [0, 0.4, -13.5], size: [4.6, 1, 7.0], type: "boost" },
      { pos: [0, 1.45, -13.5], size: [0.24, 1.85, 0.24], type: "laser", moveAxis: "x", moveRange: 2.0, moveSpeed: 2.3, pushForce: 17.0 },
      { pos: [0, 0.9, -25], size: [4.4, 1, 5.5], type: "moving", moveAxis: "x", moveRange: 2.6, moveSpeed: 2.3 },
      { pos: [0, 1.3, -36], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [0, 1.6, -48], size: [9, 1, 9], type: "checkpoint", cpId: "m7_cp1", cpLabel: "CP 1" },
      { pos: [0, 2.0, -59.5], size: [4.6, 1, 7.0], type: "ice" },
      { pos: [0, 3.05, -59.5], size: [6, 0.34, 0.35], type: "spinner" },
      { pos: [0, 2.4, -71], size: [4.4, 1, 4.4], type: "bounce" },
      { pos: [0, 8.4, -85], size: [4.6, 1, 6.5], type: "boost" },
      { pos: [0, 9.5, -85], size: [6, 0.34, 0.35], type: 'spinner' },
      { pos: [0, 8.8, -97], size: [9, 1, 9], type: "checkpoint", cpId: "m7_cp2", cpLabel: "CP 2" },
      { pos: [0, 9.2, -108.5], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [0, 9.6, -120], size: [7.2, 1, 7.2], type: "goal" }
    ]
  },
  {
    name: "Gökyüzü Zirvesi",
    blocks: [
      { pos: [0, 0, 0], size: [16, 1, 16], type: "normal" },
      { pos: [0, 0.4, -13.5], size: [4.4, 1, 4.4], type: "bounce" },
      { pos: [0, 6.4, -27.5], size: [4.6, 1, 7.0], type: "ice" },
      { pos: [0, 7.45, -27.5], size: [0.24, 1.85, 0.24], type: "laser", moveAxis: "x", moveRange: 2.1, moveSpeed: 2.3, pushForce: 16.5 },
      { pos: [0, 7.8, -37.5], size: [4.2, 1.0, 4.2], type: "crumble" },
      { pos: [0, 8.9, -49.5], size: [9, 1, 9], type: "checkpoint", cpId: "m8_cp1", cpLabel: "CP 1" },
      { pos: [0, 9.4, -61], size: [4.6, 1, 6.0], type: "boost" },
      { pos: [0, 9.8, -72.5], size: [4.4, 1, 5.5], type: "moving", moveAxis: "x", moveRange: 2.6, moveSpeed: 2.3 },
      { pos: [0, 10.85, -72.5], size: [4.2, 0.22, 0.22], type: "laser", moveAxis: "y", moveRange: 0.65, moveSpeed: 2.1, pushForce: 16.5 },
      { pos: [0, 10.2, -83.5], size: [4.4, 1, 4.4], type: "bounce" },
      { pos: [0, 16.2, -97.5], size: [9, 1, 9], type: "checkpoint", cpId: "m8_cp2", cpLabel: "CP 2" },
      { pos: [0, 16.6, -109], size: [4.2, 1, 4.2], type: "crumble" },
      { pos: [0, 17.0, -119], size: [4.6, 1, 7.0], type: "ice" },
      { pos: [0, 17.5, -130.5], size: [7.5, 1, 7.5], type: "goal" }
    ]
  }
];

// İlk etapta iki kontrol noktası var.
function route(name,rows){
 const id=maps.length+1
 let cp=0
 const blocks=rows.map(([type,x,y,z,w=5,d=w],i)=>{
 const b={type,pos:[x,y,-z],size:[w,1,d]}
 if(type==='checkpoint'){cp++;b.cpId='m'+id+'_cp'+cp;b.cpLabel='CP '+cp}
 if(type==='lift')Object.assign(b,{moveAxis:'y',moveSpeed:1.65,moveRange:1.2})
 if(type==='moving')Object.assign(b,{moveAxis:'x',moveSpeed:1.5,moveRange:2.3})
 return b
 })
 maps.push({name,blocks})
}
route('Asansör Kuleleri',[
 ['normal',0,0,0,16],['lift',0,.9,13],['normal',2,2.7,22],
 ['lift',4,3.7,31],['checkpoint',1,5.4,42,9],['lift',-3,6.5,53],
 ['lift',0,8.4,62],['normal',3,10,71],['checkpoint',0,10.6,82,9],
 ['lift',-2,11.5,93],['lift',2,13.2,102],['goal',0,15,112,8]
])
route('Akıntı Bantları',[
 ['normal',0,0,0,16],['belt',0,.2,14,7,7],['normal',5,.6,24],
 ['belt',4,1,34,7,7],['checkpoint',-2,1.5,45,9],['belt',-4,2,57,7,8],
 ['crumble',1,2.6,67],['belt',4,3,77,7,7],['checkpoint',-2,3.5,88,9],
 ['belt',-4,4,100,7,7],['moving',1,4.4,110],['goal',3,5,120,8]
])
route('Ay Sıçrayışı',[
 ['normal',0,0,0,16],['moon',0,.5,14,6],['normal',5,3.5,29,6],
 ['moon',2,4,39],['checkpoint',-4,7,55,9],['moon',-3,7.5,66],
 ['moving',2,10,81,6],['moon',4,10.4,91],['checkpoint',0,13,107,9],
 ['moon',-2,13.5,119],['crumble',3,16.5,134,6],['goal',0,17,145,8]
])
// Yeni parkurların başlangıç bölümleri.
for(const [name,kind] of [['Sarkaç Geçidi','pendulum'],['Daralan Kapılar','gate'],['Fırtına Hattı','wind']]){
 const rows=[['normal',0,0,0,16]]
 for(let j=1;j<=12;j++)rows.push([j===12?'goal':j%4===0?'checkpoint':j%2?kind:'normal',Math.round(Math.sin(j*1.5)*3),j*.4,3+j*10,j%4===0?9:6,7])
 route(name,rows)
}
// Kısa rotaların eski bitişleri artık üçüncü kayıt noktası.
const routes=[
 'moving laser ice crumble gate boost moving',
 'ice ice pendulum ice wind moving ice',
 'bounce normal lift bounce normal gate bounce',
 'stairs lift stairs stairs pendulum stairs lift',
 'laser gate laser moving laser pendulum laser',
 'crumble crumble wind crumble moving crumble gate',
 'boost spinner moving belt spinner gate boost',
 'moon lift crumble pendulum moving bounce wind',
 'lift lift gate lift stairs lift pendulum',
 'belt belt wind moving belt gate belt',
 'moon normal moving moon pendulum normal moon',
 'pendulum moving pendulum ice lift pendulum wind',
 'gate gate moving gate belt crumble gate',
 'wind ice wind moving belt wind pendulum'
]
maps.forEach((m,i)=>{
 const last=m.blocks.at(-1)
 const save=(b,n)=>Object.assign(b,{type:'checkpoint',cpId:'m'+(i+1)+'_cp'+n,cpLabel:'CP '+n})
 save(last,3)
 let [x,y,z]=last.pos,prev='checkpoint'
 const pattern=routes[i].split(' ')
 for(let j=0;j<24;j++){
 const checkpoint=j%6===5
 const kind=checkpoint?(j===23?'goal':'checkpoint'):pattern[(j+Math.floor(j/6))%pattern.length]
 const nx=checkpoint?0:Math.round(4*Math.sin((i+1)*.7+j*.98))
 z-=prev==='moon'?17.5:prev==='bounce'?14:checkpoint||prev==='checkpoint'?11:10
 y+=prev==='moon'?3:prev==='bounce'?5.5:kind==='stairs'?1.15:.38
 const obstacle=['laser','spinner','pendulum','gate'].includes(kind)
 const w=checkpoint?9:obstacle||kind==='wind'||kind==='belt'?7:kind==='crumble'?4.8:5.6
 const b={type:obstacle||kind==='stairs'?'normal':kind,pos:[nx,y,z],size:[w,1,obstacle?8:w]}
 if(kind==='checkpoint')save(b,4+Math.floor(j/6))
 if(kind==='lift')Object.assign(b,{moveAxis:'y',moveSpeed:1.5,moveRange:.9})
 if(kind==='moving')Object.assign(b,{moveAxis:'x',moveSpeed:1.8,moveRange:2})
 m.blocks.push(b)
 if(kind==='laser')m.blocks.push({type:'laser',moveAxis:j%2?'x':'y',moveSpeed:2.25})
 if(kind==='spinner')m.blocks.push({type:'spinner',pos:[nx,y+1.1,z],size:[6.5,.3,.35]})
 if(kind==='pendulum'||kind==='gate')b.hazard=kind
 prev=kind;x=nx
 }
 m.checkpoints=m.blocks.filter(b=>b.cpId).length
})
for(const m of maps){
 for(const b of m.blocks){
 if(b.type==='gate'||b.type==='pendulum'){b.hazard=b.type;b.type='normal'}
 }
 for(let i=m.blocks.length-1;i>=0;i--){
 const b=m.blocks[i]
 if(b.hazard==='pendulum')m.blocks.splice(i+1,0,{type:'swing',pos:[b.pos[0],b.pos[1]+1.35,b.pos[2]],size:[1.52,1.52,1.52]})
 }
 for(let i=m.blocks.length-1;i>=0;i--){
 const b=m.blocks[i]
 if(b.hazard==='gate')for(const side of [-1,1])m.blocks.splice(i+1,0,{type:'jaw',side,pos:[b.pos[0],b.pos[1]+1.77,b.pos[2]],size:[3,2.54,.52]})
 }

 m.blocks.forEach((b,i)=>{
 if(b.type==='belt'||b.type==='wind')b.dir=Math.sign(m.blocks[i+1].pos[0]-b.pos[0])||1
 if(b.type!=='laser')return
 const host=m.blocks[i-1]
 b.host=i-1
 const vertical=b.moveAxis==='x'
 b.size=vertical?[.14,1.64,.14]:[host.size[0]-.32,.14,.14]
 b.moveRange=vertical?host.size[0]/2-.32:.56
 b.pos=[host.pos[0],host.pos[1]+host.size[1]/2+(vertical?1.02:1.01),host.pos[2]]
 })
}
if(typeof module!=='undefined')module.exports=maps

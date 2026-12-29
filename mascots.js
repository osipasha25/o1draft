const clubs=[
 ['Galatasaray','#ed263e','#ffc127','Osimhen · Rafa Leao · Alexey Batrakov','GS','Aslan'],
 ['Fenerbahçe','#2546b8','#ffe440','Mason Greenwood · Oğuz Aydın · Archie Brown','FB','Kanarya'],
 ['Beşiktaş','#282d40','#f4faff','Trossard · Vlahovic · Orkun Kökçü','BJK','Kartal'],
 ['Trabzonspor','#97244b','#51caff','Salah · Richarlison · Ernest Muci','TS','Köpekbalığı'],
 ['Erzurumspor','#e4f4ff','#2387ec','Eren Tozlu · Mustafa Fettahoğlu · Miguel Cardoso','ERZ','Vaşak'],
 ['Diyarbakır','#00a665','#ff343f','Gift Orban · Dia Saba · Alban Lafont','DİY','Ejder']
]
const classes=[['Şimşek','Hız',382,700,785],['Yıldız','Sıçrama',337,785,795],['Volkan','Şut',323,675,930]]
const ink='#091332'
function shape(c,fill,points,line=3){
 c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.closePath();finish(c,fill,line)
}
function finish(c,color,line){
 c.fillStyle=color;c.fill()
 if(line){c.strokeStyle=ink;c.lineWidth=line;c.stroke()}
}
function oval(c,x,y,w,h,color,line=0){
 c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);finish(c,color,line)
}
function rect(c,x,y,w,h,r,color,line=0){
 c.beginPath();c.roundRect(x,y,w,h,r);finish(c,color,line)
}
function mascot(c,team,kind,dir,x,y,run=0,kick=0,air=false){
 const [,base,accent]=clubs[team],a=kind===1?accent:base,b=kind===1?base:accent
 c.save();c.translate(x,y);c.scale(dir,1);c.lineJoin='round'
 const stride=air?7:run*9
 for(const s of [-1,1]){
 c.save();c.translate(s*11,-23);c.rotate(s===1?kick*1.26+stride*.031:-stride*.035)
 rect(c,-7,0,14,19,5,'white',3);rect(c,-10,10,30,13,6,a,3);rect(c,-9,18,27,4,2,b);c.restore()
 }
 c.translate(0,-Math.abs(run)*3)
 for(const s of [-1,1])oval(c,s*23,-37+stride*s*.6,10,11,b,3)
 rect(c,-19,-55,38,37,10,a,4);rect(c,-6,-49,12,28,3,b);rect(c,-18,-25,36,7,3,ink)
 c.translate(0,-81);c.rotate(run*.05-kick*.16)
 if(team===0||team===5){
 const spikes=team===0?14:8
 for(let i=0;i<spikes;i++){
 c.save();c.rotate(i*Math.PI*2/spikes);shape(c,b,[[-14,-33],[1,-(team===0?51:46)],[14,-32]],3);c.restore()
 }
 }
 if(team===0||team===4||team===5)for(const s of [-1,1]){
 c.save();c.scale(s,1)
 if(team===0){oval(c,27,-28,14,14,b,3);oval(c,27,-28,8,8,a)}
 else shape(c,b,[[10,-31],[team===4?34:45,-53],[34,-8]])
 c.restore()
 }
 if(team===1||team===2){
 for(let i=0;i<3;i++)shape(c,i===1?a:b,[[-20+i*8,-28],[-47+i*16,-46-i*5],[1+i*8,-37],[10+i*8,-23]])
 for(let i=0;i<3;i++)shape(c,b,[[-28,0],[-59+i*6,-18+i*14],[-39,16+i*4],[-23,14]])
 }
 if(team===3)shape(c,b,[[-28,-25],[-22,-58],[10,-45],[23,-26]])
 const g=c.createLinearGradient(0,-35,0,37);g.addColorStop(0,'#fff');g.addColorStop(.22,a);g.addColorStop(1,a)
 oval(c,0,0,41,38,g,4)
 if(kind===2)rect(c,-39,-24,78,16,7,b,3)
 if(kind===0)shape(c,b,[[-4,-37],[15,-37],[5,-27],[17,-27],[0,-13],[4,-23],[-9,-23]],2)
 if(kind===1)for(const s of [-1,1])oval(c,12*s,-30,5,5,b,2)
 rect(c,-26,-20,65,47,21,'#d4eaff',3);rect(c,-23,-17,60,39,17,ink)
 const glow=['#4bf5ff','#ffed55','#ff8177'][kind]
 for(const s of [-1,1]){
 c.save();c.translate(8+14*s,0);c.rotate(-s*.25)
 oval(c,0,0,5,10,glow);oval(c,1,-3,2,3,'white');c.restore()
 }
 oval(c,-33,2,11,14,b,3);oval(c,-33,2,6,8,ink);oval(c,-33,2,3,5,glow)
 if(team===1||team===2)shape(c,'#ffac16',[[1,13],[21,11],[10,24]],2)
 else if(team===3||team===5)shape(c,'white',[[-5,12],[3,17],[8,12],[14,17],[21,12],[16,20],[1,20]],1)
 else shape(c,'#6886be',[[4,12],[15,12],[9,17]],1)
 c.restore()
}

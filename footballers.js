const clubs=[
 ['Galatasaray','#ed263e','#ffc127','Osimhen · Rafa Leao · Alexey Batrakov','GS'],
 ['Fenerbahçe','#2546b8','#ffe440','Mason Greenwood · Oğuz Aydın · Archie Brown','FB'],
 ['Beşiktaş','#282d40','#f4faff','Trossard · Vlahovic · Orkun Kökçü','BJK'],
 ['Trabzonspor','#97244b','#51caff','Salah · Richarlison · Ernest Muci','TS'],
 ['Erzurumspor','#e4f4ff','#2387ec','Eren Tozlu · Mustafa Fettahoğlu · Miguel Cardoso','ERZ'],
 ['Diyarbakır','#00a665','#ff343f','Gift Orban · Dia Saba · Alban Lafont','DİY']
]
const classes=[['Hız','Hız',382,700,785],['Sıçrama','Sıçrama',337,785,795],['Şut','Şut',323,675,930]]
const ink='#091332'
function shape(c,fill,points,line=3){
 c.beginPath();points.forEach(([x,y],idx)=>idx?c.lineTo(x,y):c.moveTo(x,y));c.closePath();finish(c,fill,line)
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

const names=clubs.map(t=>t[3].split(' · '))
const heads=['gs','fb','bjk','ts','erz','diy'].map(code=>{
 const image=new Image()

 return image
})
// Her 18 oyuncu sprite'ında ölçülmüş gerçek çene alt oranı



const bootImages=new Map()
function drawBoot(c,primary,accent){
 const key=primary+accent
 if(!bootImages.has(key))bootImages.set(key,paintBoot(primary,accent))
 c.drawImage(bootImages.get(key),-36,-26,80,54)
}

function paintBoot(primary,accent){
 const canvas=document.createElement('canvas')
 canvas.width=240
 canvas.height=162
 const ctx=canvas.getContext('2d')
 ctx.scale(3,3)
 ctx.translate(36,26)
 ctx.lineCap='round'
 ctx.lineJoin='round'
 const outline='#0a1018'
 const upper='M-32 14Q-35 5 -29 -17Q-28 -21 -23 -20Q-20 -19 -18 -13Q-15 -8 -6 -10L-5 -17Q-4 -22 0 -22L11 -15Q17 -12 24 -4L35 0Q42 3 41 10Q40 15 30 16L-24 17Q-29 17 -32 14Z'
 function fillPath(d,fill,width=0){
  const path=new Path2D(d)
  ctx.fillStyle=fill
  ctx.fill(path)
  if(width){
   ctx.strokeStyle=outline
   ctx.lineWidth=width
   ctx.stroke(path)
  }
 }
 function strokePath(d,color,width,dash=[]){
  ctx.strokeStyle=color
  ctx.lineWidth=width
  ctx.setLineDash(dash)
  ctx.stroke(new Path2D(d))
  ctx.setLineDash([])
 }
 for(const [x,y] of [[-26,0],[-16,1],[-1,0],[12,1],[24,0],[33,-1]]){
  fillPath('M'+(x-2.7)+' '+(19+y)+'h6l-1 5q-2.4 1.5 -4.5 0Z','#bdc6cd',1.2)
  fillPath('M'+(x-2)+' '+(23+y)+'h4.7l-.4 1.5q-2 1 -3.8 0Z',primary)
 }
 const sole=ctx.createLinearGradient(0,13,0,23)
 sole.addColorStop(0,'#edf2f5')
 sole.addColorStop(1,'#9aaab7')
 fillPath('M-33 12Q-21 13 -14 15L28 14Q36 14 41 10Q43 15 33 18L22 20Q18 22 11 21L-19 21Q-24 20 -28 19Q-32 18 -33 12Z',sole,1.6)
 const leather=ctx.createLinearGradient(-14,-21,6,18)
 leather.addColorStop(0,'#586573')
 leather.addColorStop(.48,'#303b47')
 leather.addColorStop(1,'#151d26')
 fillPath(upper,leather,2)
 ctx.save()
 ctx.clip(new Path2D(upper))
 fillPath('M-31 -15L-24 -19Q-20 -18 -19 -11L-29 -4L-33 -5Z',accent)
 fillPath('M-31 -4Q-21 -2 -17 9L-13 16H-28Z','#232d39')
 fillPath('M-14 17L6 -9L12 -6L-6 17Z','#e9f0f5')
 fillPath('M-3 17L16 -5L22 -2L5 17Z','#bfcbd5')
 fillPath('M15 16Q19 5 30 3Q36 2 39 4L43 10Q36 13 27 16Z','#242e39')
 strokePath('M-29 -2Q-20 -1 -15 15 M14 14Q20 4 34 3','#101720',1,[1.2,1])
 strokePath('M-29 -15Q-26 -20 -23 -17Q-19 -8 -13 -7Q-8 -6 -3 -7','#778795',1.2)
 strokePath('M23 11Q30 8 36 7','#6c7b89',1.3)
 fillPath('M-5 -18Q-3 -22 0 -22L12 -15L29 0Q22 1 16 -2L-3 -11Z','#212a34',1)
 for(const [x,y] of [[0,-15],[5,-13],[10,-10],[15,-7],[20,-4],[25,-1]]){
  strokePath('M'+(x-2)+' '+(y+3)+'L'+(x+3)+' '+y,'#0d151e',3)
  strokePath('M'+(x-2)+' '+(y+3)+'L'+(x+3)+' '+y,'#f3f6fa',1.8)
 }
 ctx.restore()
 strokePath('M-29 14Q-22 15 -16 17H24Q34 16 40 12','#73818e',.9)
 return canvas
}
function footballer(c,team,k,dir,x,y,run=0,kick=0,air=false,nod=0){
 const [,primary,accent]=clubs[team]
 c.save();c.translate(x,y);c.scale(dir,1)
 c.lineCap='round';c.lineJoin='round'
 c.save();c.translate(-23,-40);c.rotate(-kick*.46);c.translate(20,12)
 drawBoot(c,primary,accent)
 c.restore()

 const sprite=portraits[team][k]
 c.translate(-12+3*nod,-31+nod)
 c.rotate(nod*.28)
 const bounds=getHeadBounds(sprite)
 if(bounds){
  const {x,y,w,h}=bounds
  const scale=Math.min(102/h,98/w),height=h*scale,width=w*scale
  c.drawImage(sprite.image,x,y,w,h,-width/2,-height,width,height)
 }
 c.restore()
}
const portraits=heads.map(image=>[0,1,2].map(column=>({image,column,count:3})))
const added=[[[6,"Cengiz Ünder"],[6,"Çağlar Söyüncü"],[6,"Moukoko"],[2,"Amir Murillo"],[2,"Olaitan"]],[[2,"İlhan Fakılı"],[2,"Nübel"],[7,"Arda Güler"],[7,"Mbappé"],[7,"Bellingham"]],[[0,"Abdülkerim"],[0,"Deniz Gül"],[0,"Barış Alper"],[0,"Leroy Sané"],[1,"Marco Asensio"]],[[1,"Škriniar"],[1,"Jayden Oosterwolde"],[8,"Raphinha"],[8,"Yamal"],[8,"Pedri"]],[[9,"Qazım Laci"],[9,"Ali Sowe"],[9,"Taha Şahin"]],[]]
clubs.push(['Çorum FK','#c62139','#111827','','ÇFK'],['Real Madrid','#f5f4ff','#6046a9','','RM'],['Barcelona','#253683','#b11943','','BAR'],['Rizespor','#2676c2','#19a163','','RİZ'],["Bayern Münih","#be123c","#f8fafc","","BAY"],["Al-Nasr","#eed325","#183d9a","","NAS"],["Inter Miami","#f7a8c9","#242335","","MIA"],["Manchester United","#cc2533","#f6d677","","MUN"],["PSG","#213e86","#ed3359","","PSG"],["Diğer","#182838","#f6bc48","","★"])
clubs.push(...[["Getafe","#2354b5","#e6f2ff","","GET"],["Deportivo Coruña","#245cb1","#f4f7fe","","DEP"],["Villarreal","#f3d645","#1d4d90","","VIL"],["Real Betis","#159552","#f7fff5","","BET"],["Atlético","#d53e4d","#f7f7ff","","ATM"]])
while(names.length<clubs.length){names.push([]);portraits.push([])}
added.forEach((group,i)=>{
 const image=new Image()

 group.forEach(([team,name],column)=>{
 names[team].push(name)
 portraits[team].push({image,column,count:group.length})
 })
})

function getHeadBounds(sprite){
 if(!sprite.image.naturalWidth)return null
 if(!sprite.bounds)return {x:0,y:0,w:sprite.image.naturalWidth,h:sprite.image.naturalHeight}
 const sx=sprite.image.naturalWidth/384,sy=sprite.image.naturalHeight/384
 return {x:sprite.bounds.x*sx,y:sprite.bounds.y*sy,w:sprite.bounds.w*sx,h:sprite.bounds.h*sy}
}
const portraitMetadata={"barcelona/pedri.webp": {"bounds": {"x": 40, "y": 15, "w": 304, "h": 354}, "version": "d40c4a649a31"}, "barcelona/raphinha.webp": {"bounds": {"x": 38, "y": 15, "w": 308, "h": 354}, "version": "1be11a614eb4"}, "barcelona/yamal.webp": {"bounds": {"x": 36, "y": 15, "w": 312, "h": 354}, "version": "61efca2ddf91"}, "besiktas/amir-murillo.webp": {"bounds": {"x": 46, "y": 15, "w": 292, "h": 354}, "version": "fe4d294736ee"}, "besiktas/ilhan-fakili.webp": {"bounds": {"x": 38, "y": 15, "w": 308, "h": 354}, "version": "1e5f9b171650"}, "besiktas/nubel.webp": {"bounds": {"x": 44, "y": 15, "w": 296, "h": 354}, "version": "041551cf0541"}, "besiktas/olaitan.webp": {"bounds": {"x": 42, "y": 15, "w": 300, "h": 354}, "version": "4eaa466da38d"}, "besiktas/orkun-kokcu.webp": {"bounds": {"x": 45, "y": 15, "w": 294, "h": 354}, "version": "8b1dfc0f7192"}, "besiktas/trossard.webp": {"bounds": {"x": 49, "y": 15, "w": 286, "h": 354}, "version": "4b75eb57d3a2"}, "besiktas/vlahovic.webp": {"bounds": {"x": 53, "y": 15, "w": 278, "h": 354}, "version": "0025f4e10a60"}, "corum-fk/caglar-soyuncu.webp": {"bounds": {"x": 35, "y": 15, "w": 314, "h": 354}, "version": "8b9a57f8a9f5"}, "corum-fk/cengiz-under.webp": {"bounds": {"x": 46, "y": 15, "w": 292, "h": 354}, "version": "4f8fad484160"}, "corum-fk/moukoko.webp": {"bounds": {"x": 35, "y": 15, "w": 314, "h": 354}, "version": "d72e4c25c0fc"}, "diger/kimmich.webp": {"bounds": {"x": 48, "y": 15, "w": 287, "h": 354}, "version": "d8c5d3801f1e"}, "diger/matheus-cunha.webp": {"bounds": {"x": 44, "y": 15, "w": 296, "h": 354}, "version": "3fb592b8556b"}, "diger/messi.webp": {"bounds": {"x": 48, "y": 15, "w": 287, "h": 354}, "version": "412dbebb89a5"}, "diger/neymar.webp": {"bounds": {"x": 43, "y": 15, "w": 298, "h": 354}, "version": "48e4b597bf66"}, "diger/olise.webp": {"bounds": {"x": 27, "y": 15, "w": 330, "h": 354}, "version": "78ad0b519c53"}, "diger/ronaldo.webp": {"bounds": {"x": 50, "y": 15, "w": 284, "h": 354}, "version": "bfdb9ca2a3aa"}, "diyarbakir/alban-lafont.webp": {"bounds": {"x": 48, "y": 15, "w": 287, "h": 354}, "version": "b7b4e8fc4fbe"}, "diyarbakir/dia-saba.webp": {"bounds": {"x": 52, "y": 15, "w": 279, "h": 354}, "version": "9a5fbb1ee814"}, "diyarbakir/gift-orban.webp": {"bounds": {"x": 26, "y": 15, "w": 332, "h": 354}, "version": "a5f10a70eda3"}, "erzurumspor/eren-tozlu.webp": {"bounds": {"x": 46, "y": 15, "w": 291, "h": 354}, "version": "ab0dca779f61"}, "erzurumspor/miguel-cardoso.webp": {"bounds": {"x": 44, "y": 15, "w": 296, "h": 354}, "version": "632f7edffb32"}, "erzurumspor/mustafa-fettahoglu.webp": {"bounds": {"x": 44, "y": 15, "w": 295, "h": 354}, "version": "b48edd7280c1"}, "fenerbahce/archie-brown.webp": {"bounds": {"x": 41, "y": 15, "w": 302, "h": 354}, "version": "8df8342a717d"}, "fenerbahce/jayden-oosterwolde.webp": {"bounds": {"x": 43, "y": 15, "w": 298, "h": 354}, "version": "819779d84112"}, "fenerbahce/marco-asensio.webp": {"bounds": {"x": 41, "y": 15, "w": 302, "h": 354}, "version": "a0797d8d1450"}, "fenerbahce/mason-greenwood.webp": {"bounds": {"x": 47, "y": 15, "w": 290, "h": 354}, "version": "5a393225ab44"}, "fenerbahce/oguz-aydin.webp": {"bounds": {"x": 44, "y": 15, "w": 296, "h": 354}, "version": "c55cdbfa1e8c"}, "fenerbahce/skriniar.webp": {"bounds": {"x": 47, "y": 15, "w": 290, "h": 354}, "version": "3676ada4b029"}, "galatasaray/abdulkerim.webp": {"bounds": {"x": 37, "y": 15, "w": 309, "h": 354}, "version": "593649f20c8f"}, "galatasaray/alexey-batrakov.webp": {"bounds": {"x": 40, "y": 15, "w": 304, "h": 354}, "version": "6d1d817347c6"}, "galatasaray/baris-alper.webp": {"bounds": {"x": 36, "y": 15, "w": 312, "h": 354}, "version": "3a79f63f7d2b"}, "galatasaray/deniz-gul.webp": {"bounds": {"x": 47, "y": 15, "w": 290, "h": 354}, "version": "9f76a071abe1"}, "galatasaray/leroy-sane.webp": {"bounds": {"x": 43, "y": 15, "w": 298, "h": 354}, "version": "e1cbf954bb17"}, "galatasaray/osimhen.webp": {"bounds": {"x": 40, "y": 15, "w": 304, "h": 354}, "version": "5d26268a4a34"}, "galatasaray/rafa-leao.webp": {"bounds": {"x": 33, "y": 15, "w": 317, "h": 354}, "version": "f9d93485d115"}, "real-madrid/arda-guler.webp": {"bounds": {"x": 42, "y": 15, "w": 299, "h": 354}, "version": "d328342e6f88"}, "real-madrid/bellingham.webp": {"bounds": {"x": 46, "y": 15, "w": 291, "h": 354}, "version": "7a7bb9b2678a"}, "real-madrid/mbappe.webp": {"bounds": {"x": 37, "y": 15, "w": 310, "h": 354}, "version": "8e19273efd82"}, "rizespor/ali-sowe.webp": {"bounds": {"x": 42, "y": 15, "w": 300, "h": 354}, "version": "835a7c37ce84"}, "rizespor/qazim-laci.webp": {"bounds": {"x": 46, "y": 15, "w": 292, "h": 354}, "version": "cec37c1274f6"}, "rizespor/taha-sahin.webp": {"bounds": {"x": 43, "y": 15, "w": 298, "h": 354}, "version": "a00a2bae2814"}, "trabzonspor/ernest-muci.webp": {"bounds": {"x": 56, "y": 15, "w": 271, "h": 354}, "version": "d374b00b0a2e"}, "trabzonspor/richarlison.webp": {"bounds": {"x": 51, "y": 15, "w": 282, "h": 354}, "version": "a9e8874164cf"}, "trabzonspor/salah.webp": {"bounds": {"x": 49, "y": 15, "w": 285, "h": 354}, "version": "e31e2edc9446"}, "bayern-munih/harry-kane.webp": {"bounds": {"x": 53, "y": 15, "w": 278, "h": 354}, "version": "65590f7cb588"}, "bayern-munih/olise.webp": {"bounds": {"x": 27, "y": 15, "w": 330, "h": 354}, "version": "78ad0b519c53"}, "bayern-munih/kimmich.webp": {"bounds": {"x": 48, "y": 15, "w": 287, "h": 354}, "version": "d8c5d3801f1e"}, "al-nasr/ronaldo.webp": {"bounds": {"x": 50, "y": 15, "w": 284, "h": 354}, "version": "bfdb9ca2a3aa"}, "al-nasr/sadio-mane.webp": {"bounds": {"x": 39, "y": 15, "w": 306, "h": 354}, "version": "da91c69d9140"}, "al-nasr/joao-felix.webp": {"bounds": {"x": 31, "y": 15, "w": 321, "h": 354}, "version": "0eae360e59a2"}, "inter-miami/messi.webp": {"bounds": {"x": 48, "y": 15, "w": 287, "h": 354}, "version": "412dbebb89a5"}, "inter-miami/luis-suarez.webp": {"bounds": {"x": 53, "y": 15, "w": 278, "h": 354}, "version": "5e27e57fac4f"}, "inter-miami/casemiro.webp": {"bounds": {"x": 52, "y": 15, "w": 280, "h": 354}, "version": "469d9a4da963"}, "manchester-united/matheus-cunha.webp": {"bounds": {"x": 44, "y": 15, "w": 296, "h": 354}, "version": "3fb592b8556b"}, "manchester-united/bruno-fernandes.webp": {"bounds": {"x": 52, "y": 15, "w": 280, "h": 354}, "version": "9902bbb29786"}, "manchester-united/marcus-rashford.webp": {"bounds": {"x": 48, "y": 15, "w": 288, "h": 354}, "version": "da9bff7edaa8"}, "psg/desire-doue.webp": {"bounds": {"x": 45, "y": 15, "w": 294, "h": 354}, "version": "301a603ff43c"}, "psg/ousmane-dembele.webp": {"bounds": {"x": 47, "y": 15, "w": 290, "h": 354}, "version": "11d36b5e6b69"}, "psg/khvicha-kvaratskhelia.webp": {"bounds": {"x": 44, "y": 15, "w": 296, "h": 354}, "version": "e78b6e0f5116"}, "diger/erling-haaland.webp": {"bounds": {"x": 34, "y": 15, "w": 316, "h": 354}, "version": "64eca9d51f0e"}, "diger/cole-palmer.webp": {"bounds": {"x": 48, "y": 15, "w": 287, "h": 354}, "version": "ffaf8719f0cb"}, "diger/morgan-rogers.webp": {"bounds": {"x": 47, "y": 15, "w": 290, "h": 354}, "version": "5ecfff56107f"}, "getafe/enes-unal.webp": {"bounds": {"x": 33, "y": 12, "w": 318, "h": 359}, "version": "6c6ceae9f6ea"}, "getafe/ivan-azon.webp": {"bounds": {"x": 39, "y": 12, "w": 305, "h": 359}, "version": "94f13156fdee"}, "getafe/dani-carvajal.webp": {"bounds": {"x": 49, "y": 12, "w": 286, "h": 359}, "version": "72e0342abd57"}, "deportivo-a-coruna/pierre-emerick-aubameyang.webp": {"bounds": {"x": 17, "y": 10, "w": 306, "h": 374}, "version": "cfc8f8e333d1"}, "deportivo-a-coruna/angelino.webp": {"bounds": {"x": 48, "y": 12, "w": 288, "h": 359}, "version": "ca1277d17572"}, "deportivo-a-coruna/adama-traore.webp": {"bounds": {"x": 40, "y": 12, "w": 303, "h": 359}, "version": "e78ca7f481fa"}, "villarreal/georges-mikautadze.webp": {"bounds": {"x": 50, "y": 12, "w": 283, "h": 359}, "version": "ff9eda34123a"}, "villarreal/ilias-akhomach.webp": {"bounds": {"x": 43, "y": 12, "w": 298, "h": 359}, "version": "457f5810a935"}, "villarreal/nicolas-pepe.webp": {"bounds": {"x": 52, "y": 12, "w": 280, "h": 359}, "version": "1c12ed854902"}, "real-betis/antony.webp": {"bounds": {"x": 46, "y": 12, "w": 292, "h": 359}, "version": "1114eb7d04a4"}, "real-betis/isco.webp": {"bounds": {"x": 53, "y": 12, "w": 277, "h": 359}, "version": "ac851c048cb8"}, "real-betis/troy-parrott.webp": {"bounds": {"x": 46, "y": 12, "w": 292, "h": 359}, "version": "655db25049dc"}, "atletico-madrid/julian-alvarez.webp": {"bounds": {"x": 45, "y": 12, "w": 294, "h": 359}, "version": "c7cc0feced40"}, "atletico-madrid/marcos-llorente.webp": {"bounds": {"x": 44, "y": 12, "w": 296, "h": 359}, "version": "54a8343a4ad2"}, "atletico-madrid/alexander-sorloth.webp": {"bounds": {"x": 55, "y": 12, "w": 273, "h": 359}, "version": "df20243301d8"}}
const newPortraits=[{"club":0,"name":"Abdülkerim","path":"galatasaray/abdulkerim.webp"},{"club":0,"name":"Deniz Gül","path":"galatasaray/deniz-gul.webp"},{"club":0,"name":"Barış Alper","path":"galatasaray/baris-alper.webp"},{"club":0,"name":"Leroy Sané","path":"galatasaray/leroy-sane.webp"},{"club":0,"name":"Osimhen","path":"galatasaray/osimhen.webp"},{"club":0,"name":"Rafa Leao","path":"galatasaray/rafa-leao.webp"},{"club":0,"name":"Alexey Batrakov","path":"galatasaray/alexey-batrakov.webp"},{"club":1,"name":"Marco Asensio","path":"fenerbahce/marco-asensio.webp"},{"club":1,"name":"Škriniar","path":"fenerbahce/skriniar.webp"},{"club":1,"name":"Jayden Oosterwolde","path":"fenerbahce/jayden-oosterwolde.webp"},{"club":1,"name":"Mason Greenwood","path":"fenerbahce/mason-greenwood.webp"},{"club":1,"name":"Oğuz Aydın","path":"fenerbahce/oguz-aydin.webp"},{"club":1,"name":"Archie Brown","path":"fenerbahce/archie-brown.webp"},{"club":2,"name":"Amir Murillo","path":"besiktas/amir-murillo.webp"},{"club":2,"name":"Olaitan","path":"besiktas/olaitan.webp"},{"club":2,"name":"İlhan Fakılı","path":"besiktas/ilhan-fakili.webp"},{"club":2,"name":"Nübel","path":"besiktas/nubel.webp"},{"club":2,"name":"Trossard","path":"besiktas/trossard.webp"},{"club":2,"name":"Vlahovic","path":"besiktas/vlahovic.webp"},{"club":2,"name":"Orkun Kökçü","path":"besiktas/orkun-kokcu.webp"},{"club":3,"name":"Salah","path":"trabzonspor/salah.webp"},{"club":3,"name":"Richarlison","path":"trabzonspor/richarlison.webp"},{"club":3,"name":"Ernest Muci","path":"trabzonspor/ernest-muci.webp"},{"club":4,"name":"Eren Tozlu","path":"erzurumspor/eren-tozlu.webp"},{"club":4,"name":"Mustafa Fettahoğlu","path":"erzurumspor/mustafa-fettahoglu.webp"},{"club":4,"name":"Miguel Cardoso","path":"erzurumspor/miguel-cardoso.webp"},{"club":5,"name":"Gift Orban","path":"diyarbakir/gift-orban.webp"},{"club":5,"name":"Dia Saba","path":"diyarbakir/dia-saba.webp"},{"club":5,"name":"Alban Lafont","path":"diyarbakir/alban-lafont.webp"},{"club":6,"name":"Cengiz Ünder","path":"corum-fk/cengiz-under.webp"},{"club":6,"name":"Çağlar Söyüncü","path":"corum-fk/caglar-soyuncu.webp"},{"club":6,"name":"Moukoko","path":"corum-fk/moukoko.webp"},{"club":7,"name":"Arda Güler","path":"real-madrid/arda-guler.webp"},{"club":7,"name":"Mbappé","path":"real-madrid/mbappe.webp"},{"club":7,"name":"Bellingham","path":"real-madrid/bellingham.webp"},{"club":8,"name":"Raphinha","path":"barcelona/raphinha.webp"},{"club":8,"name":"Yamal","path":"barcelona/yamal.webp"},{"club":8,"name":"Pedri","path":"barcelona/pedri.webp"},{"club":9,"name":"Qazım Laci","path":"rizespor/qazim-laci.webp"},{"club":9,"name":"Ali Sowe","path":"rizespor/ali-sowe.webp"},{"club":9,"name":"Taha Şahin","path":"rizespor/taha-sahin.webp"},{"club":10,"name":"Harry Kane","path":"bayern-munih/harry-kane.webp"},{"club":10,"name":"Olise","path":"bayern-munih/olise.webp"},{"club":10,"name":"Kimmich","path":"bayern-munih/kimmich.webp"},{"club":11,"name":"Cristiano Ronaldo","path":"al-nasr/ronaldo.webp"},{"club":11,"name":"Sadio Mané","path":"al-nasr/sadio-mane.webp"},{"club":11,"name":"João Félix","path":"al-nasr/joao-felix.webp"},{"club":12,"name":"Lionel Messi","path":"inter-miami/messi.webp"},{"club":12,"name":"Luis Suárez","path":"inter-miami/luis-suarez.webp"},{"club":12,"name":"Casemiro","path":"inter-miami/casemiro.webp"},{"club":13,"name":"Matheus Cunha","path":"manchester-united/matheus-cunha.webp"},{"club":13,"name":"Bruno Fernandes","path":"manchester-united/bruno-fernandes.webp"},{"club":13,"name":"Marcus Rashford","path":"manchester-united/marcus-rashford.webp"},{"club":14,"name":"Désiré Doué","path":"psg/desire-doue.webp"},{"club":14,"name":"Ousmane Dembélé","path":"psg/ousmane-dembele.webp"},{"club":14,"name":"Kvara","path":"psg/khvicha-kvaratskhelia.webp"},{"club":15,"name":"Neymar","path":"diger/neymar.webp"},{"club":15,"name":"Erling Haaland","path":"diger/erling-haaland.webp"},{"club":15,"name":"Cole Palmer","path":"diger/cole-palmer.webp"},{"club":15,"name":"Morgan Rogers","path":"diger/morgan-rogers.webp"},{"club":16,"name":"Enes Ünal","path":"getafe/enes-unal.webp"},{"club":16,"name":"Iván Azón","path":"getafe/ivan-azon.webp"},{"club":16,"name":"Dani Carvajal","path":"getafe/dani-carvajal.webp"},{"club":17,"name":"Aubameyang","path":"deportivo-a-coruna/pierre-emerick-aubameyang.webp"},{"club":17,"name":"Angeliño","path":"deportivo-a-coruna/angelino.webp"},{"club":17,"name":"Adama Traoré","path":"deportivo-a-coruna/adama-traore.webp"},{"club":18,"name":"Mikautadze","path":"villarreal/georges-mikautadze.webp"},{"club":18,"name":"Ilias","path":"villarreal/ilias-akhomach.webp"},{"club":18,"name":"Nicolas Pépé","path":"villarreal/nicolas-pepe.webp"},{"club":19,"name":"Antony","path":"real-betis/antony.webp"},{"club":19,"name":"Isco","path":"real-betis/isco.webp"},{"club":19,"name":"Troy Parrott","path":"real-betis/troy-parrott.webp"},{"club":20,"name":"Julián Álvarez","path":"atletico-madrid/julian-alvarez.webp"},{"club":20,"name":"Marcos Llorente","path":"atletico-madrid/marcos-llorente.webp"},{"club":20,"name":"Sørloth","path":"atletico-madrid/alexander-sorloth.webp"}]
for(const {club,name} of newPortraits){
 if(club>=10)names[club].push(name)
}
for(let team=0;team<names.length;team++){
 names[team].forEach((name,k)=>{
  const entry=newPortraits.find(r=>r.club===team&&r.name===name)
  if(!entry)throw Error('Portre bulunamadı: '+name)
  const meta=portraitMetadata[entry.path];const image=new Image();image.src=(team>=16?'oyuncular/optimize-portreler/':'oyuncular/O1Draft-Portreler/')+entry.path+'?v='+meta.version
  portraits[team][k]={image,column:0,count:1,bounds:meta.bounds}
 })
}

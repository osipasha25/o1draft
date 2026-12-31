const $=id=>document.getElementById(id)

// Güncel Türkiye Kim Milyoner Olmak İster? 13 basamaklı ödül ağacı
const PRIZES=[2000,5000,7500,10000,20000,30000,50000,100000,200000,300000,500000,1000000,5000000]
const SAFE_LEVELS=new Set([1,6]) // 2. soru (5.000 ₺) ve 7. soru (50.000 ₺)
const LETTERS=['A','B','C','D']
const CIRC=2*Math.PI*23 // SVG kronometre çevresi (144.51)

const FRIENDS=[
 {name:'Prof. Dr. Selim Kaya',spec:'Tarih, Coğrafya & Genel Kültür',icon:'🏛️',cats:['Tarih','Coğrafya','Genel Kültür','Türkçe']},
 {name:'Dr. Zeynep Arslan',spec:'Bilim, Matematik & Teknoloji',icon:'🔬',cats:['Bilim','Matematik','Teknoloji']},
 {name:'Mert Demir',spec:'Edebiyat, Sanat & Spor',icon:'🎭',cats:['Edebiyat','Sanat','Spor']}
]

const fmt=n=>n.toLocaleString('tr-TR')+' ₺'

// Zengin stüdyo ses efektleri (fx.js'in localStorage.mute ayarına tam saygılı)
function tone(freq,endFreq,dur=.16,type='sine',vol=.06,delay=0){
 if(localStorage.mute==='1'||!window.AudioContext)return
 audioCtx??=new AudioContext()
 if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})
 const t=audioCtx.currentTime+delay
 const o=audioCtx.createOscillator(),g=audioCtx.createGain()
 o.type=type
 o.frequency.setValueAtTime(freq,t)
 if(endFreq!==freq)o.frequency.exponentialRampToValueAtTime(Math.max(20,endFreq),t+dur)
 g.gain.setValueAtTime(vol,t)
 g.gain.exponentialRampToValueAtTime(.0008,t+dur)
 o.connect(g).connect(audioCtx.destination)
 o.start(t);o.stop(t+dur)
}

const sfx={
 click:()=>tone(520,660,.08,'triangle',.045),
 lock:()=>{tone(210,165,.28,'sawtooth',.045);tone(315,245,.32,'sine',.04,.04)},
 tick:(urgent)=>tone(urgent?960:700,urgent?620:520,.055,'triangle',urgent?.055:.025),
 correct:()=>{tone(440,440,.14,'triangle',.055,0);tone(554,554,.14,'triangle',.055,.11);tone(659,880,.36,'triangle',.065,.22)},
 wrong:()=>{tone(260,185,.28,'sawtooth',.055,0);tone(185,105,.52,'sawtooth',.055,.22)},
 joker:()=>{tone(420,840,.18,'sine',.055,0);tone(640,1080,.22,'triangle',.05,.1)},
 phone:()=>{for(let i=0;i<2;i++){tone(440,440,.14,'sine',.04,i*.28);tone(587,587,.14,'sine',.04,i*.28+.06)}},
 win:()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,f*1.02,.42,'triangle',.065,i*.11))}
}

// Oyun durumu
const seenKeys=new Set(JSON.parse(localStorage.milyonerSeenV2||'[]'))
const say=(...lines)=>{ $('hostBubble').textContent=lines[Math.floor(Math.random()*lines.length)] }
let level=0,current=null,phase='intro' // intro | playing | locked | suspense | revealed | ended
let selectedIdx=-1,eliminated=new Set(),wrongFirstIdx=-1
let used={j50:false,jAud:false,jPhone:false,jDouble:false}
let doubleActive=false
let timerId=null,timeTotal=0,timeLeft=0,lastTickSec=-1
let confettiAnim=null

function loadStats(){
 return {
  best:Number(localStorage.milyonerBest||0),
  games:Number(localStorage.milyonerGames||0),
  correct:Number(localStorage.milyonerCorrect||0)
 }
}
function saveStats(prize,addedCorrect=0,incGame=false){
 const s=loadStats()
 if(prize>s.best)s.best=prize
 if(incGame)s.games++
 s.correct+=addedCorrect
 localStorage.milyonerBest=s.best
 localStorage.milyonerGames=s.games
 localStorage.milyonerCorrect=s.correct
 paintStats()
}
function paintStats(){
 const s=loadStats()
 $('bestPrize').textContent=fmt(s.best)
 $('gamesPlayed').textContent=s.games
 $('totalCorrect').textContent=s.correct
}

function guaranteedPrize(){
 if(level>6)return PRIZES[6]
 if(level>1)return PRIZES[1]
 return 0
}
function wonSoFar(){
 return level>0?PRIZES[level-1]:0
}

function buildLadder(){
 const ol=$('ladder')
 ol.replaceChildren()
 for(let i=PRIZES.length-1;i>=0;i--){
  const li=document.createElement('li')
  if(SAFE_LEVELS.has(i))li.classList.add('safe')
  if(i===PRIZES.length-1)li.classList.add('grand')
  if(i<level)li.classList.add('passed')
  if(i===level&&phase!=='ended')li.classList.add('current')
  li.innerHTML='<span class="idx">'+(i+1)+'</span><span class="amt">'+fmt(PRIZES[i])+'</span>'
  ol.append(li)
 }
 $('guaranteedTag').textContent='Garanti: '+fmt(guaranteedPrize())
}

function pickQuestion(tierIdx){
 const pool=MILYONER_TIERS[tierIdx]
 let avail=pool.map((q,i)=>({q,key:tierIdx+'-'+i})).filter(x=>!seenKeys.has(x.key))
 if(!avail.length){
  // Bu kademedeki tüm sorular görüldüyse bu kademeyi sıfırla
  pool.forEach((_,i)=>seenKeys.delete(tierIdx+'-'+i))
  avail=pool.map((q,i)=>({q,key:tierIdx+'-'+i}))
 }
 const chosen=avail[Math.floor(Math.random()*avail.length)]
 seenKeys.add(chosen.key)
 localStorage.milyonerSeenV2=JSON.stringify([...seenKeys])

 // Şıkları karıştır ve doğru şık indeksini yeniden eşle
 const order=[0,1,2,3]
 for(let i=3;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[order[i],order[j]]=[order[j],order[i]]
 }
 return {
  q:chosen.q.q,
  a:order.map(idx=>chosen.q.a[idx]),
  c:order.indexOf(chosen.q.c),
  cat:chosen.q.cat,
  exp:chosen.q.exp
 }
}

function stopTimer(){
 if(timerId){clearInterval(timerId);timerId=null}
}

function startTimer(){
 stopTimer()
 const wrap=$('timerWrap'),ring=$('timerRing'),txt=$('timerText')
 wrap.classList.remove('warn','danger','unlimited')
 if(level>=7){
  // 8. sorudan itibaren (2. baraj sonrası) süresiz!
  timeTotal=0;timeLeft=0
  wrap.classList.add('unlimited')
  ring.style.strokeDashoffset='0'
  txt.textContent='∞'
  return
 }
 timeTotal=level<2?15:45
 timeLeft=timeTotal
 lastTickSec=timeTotal
 paintTimer()
 let prev=performance.now()
 timerId=setInterval(()=>{
  const now=performance.now()
  const dt=(now-prev)/1000
  prev=now
  if((phase!=='playing'&&phase!=='locked')||!$('modal').hidden)return
  timeLeft=Math.max(0,timeLeft-dt)
  paintTimer()
  const sec=Math.ceil(timeLeft)
  if(sec<lastTickSec&&sec>0){
   lastTickSec=sec
   if(sec<=10)sfx.tick(sec<=5)
  }
  if(timeLeft<=0){
   stopTimer()
   timeoutLose()
  }
 },80)
}

function paintTimer(){
 const wrap=$('timerWrap'),ring=$('timerRing'),txt=$('timerText')
 const ratio=timeTotal?timeLeft/timeTotal:1
 ring.style.strokeDashoffset=String(CIRC*(1-ratio))
 const sec=Math.ceil(timeLeft)
 txt.textContent=String(sec)
 wrap.classList.toggle('warn',sec<=10&&sec>5)
 wrap.classList.toggle('danger',sec<=5)
}

function updateLifelines(){
 const busy=phase!=='playing'&&phase!=='locked'
 $('j50').disabled=busy||used.j50||eliminated.size>0
 $('j50').classList.toggle('used',used.j50)

 $('jAud').disabled=busy||used.jAud
 $('jAud').classList.toggle('used',used.jAud)

 $('jPhone').disabled=busy||used.jPhone
 $('jPhone').classList.toggle('used',used.jPhone)

 const doubleUnlocked=level>=7
 $('jDouble').classList.toggle('locked',!doubleUnlocked&&!used.jDouble)
 $('jDouble').classList.toggle('used',used.jDouble&&!doubleActive)
 $('jDouble').classList.toggle('active-joker',doubleActive)
 $('jDouble').disabled=busy||!doubleUnlocked||used.jDouble

 // Çekilme: 1. sorudan sonra ve çift cevap aktif değilken serbest
 $('withdrawBtn').hidden=phase==='intro'||phase==='ended'
 $('withdrawBtn').disabled=busy||level===0||doubleActive
 $('withdrawBtn').title=doubleActive?'Çift cevap aktifken çekilemezsin':(level===0?'İlk soruda çekilemezsin':'Kazandığın ödülle çekil')
}

function renderAnswers(){
 const box=$('answers')
 box.replaceChildren()
 current.a.forEach((text,idx)=>{
  const wrap=document.createElement('div')
  wrap.className='opt-wrap'
  wrap.dataset.idx=idx
  const btn=document.createElement('button')
  btn.className='opt'
  btn.innerHTML='<span class="letter">'+LETTERS[idx]+':</span><span class="txt"></span>'
  btn.querySelector('.txt').textContent=text
  btn.onclick=()=>onSelectOption(idx)
  wrap.append(btn)
  box.append(wrap)
 })
}

function optionWrap(idx){
 return $('answers').querySelector('.opt-wrap[data-idx="'+idx+'"]')
}

function loadQuestion(){
 current=pickQuestion(level)
 if(!level)say('Hoş geldin! İlk soruyla ısınalım mı?', 'Koltuk rahat mı? Hadi ilk soruya bakalım.', 'Işıklar yandı, sıra sende. Hazırsan başlayalım!')
 else if(level===12)say('İşte o an! Beş milyonluk soru karşında. Süren sınırsız.')
 else if(SAFE_LEVELS.has(level))say('Baraj sorusuna geldik. Bunu bilirsen '+fmt(PRIZES[level])+' garanti!')
 else if(level===7)say('Artık saate bakmana gerek yok. Çift cevap jokerin de hazır!')
 else say('Bakalım '+current.cat.toLocaleLowerCase('tr')+' ile aran nasıl?',fmt(PRIZES[level])+' için oynuyoruz. Hadi bakalım!', 'Bu kez soruyu seninle birlikte ben de çözeceğim.', 'Yeni soru geldi. İlk hangi şık gözüne çarptı?')
 phase='playing'
 selectedIdx=-1
 wrongFirstIdx=-1
 eliminated.clear()
 doubleActive=false

 $('qCounter').textContent='Soru '+(level+1)+' / '+PRIZES.length
 $('qCat').textContent=current.cat
 $('qPrize').textContent=fmt(PRIZES[level])
 $('qText').textContent=current.q
 $('doubleBanner').hidden=true
 $('confirmBox').hidden=true
 $('feedbackBox').hidden=true
 $('idleHint').hidden=false

 renderAnswers()
 buildLadder()
 updateLifelines()
 startTimer()
}

function onSelectOption(idx){
 if(phase!=='playing'&&phase!=='locked')return
 if(eliminated.has(idx)||idx===wrongFirstIdx)return

 const askConfirm=$('confirmMode').checked
 if(!askConfirm){
  selectedIdx=idx
  commitAnswer()
  return
 }

 if(selectedIdx>=0)optionWrap(selectedIdx)?.classList.remove('selected')
 selectedIdx=idx
 phase='locked'
 optionWrap(idx).classList.add('selected')
 $('idleHint').hidden=true
 $('confirmBox').hidden=false
 $('confirmLabel').textContent=LETTERS[idx]+' şıkkı — Son kararınız mı?'
 sfx.click()
}

function cancelSelection(){
 if(phase!=='locked')return
 optionWrap(selectedIdx)?.classList.remove('selected')
 selectedIdx=-1
 phase='playing'
 $('confirmBox').hidden=true
 $('idleHint').hidden=false
}

function commitAnswer(){
 if(selectedIdx<0||!['playing','locked'].includes(phase))return
 phase='suspense'
 stopTimer()
 $('confirmBox').hidden=true
 $('idleHint').hidden=true
 updateLifelines()

 const wrap=optionWrap(selectedIdx)
 wrap.classList.remove('selected')
 wrap.classList.add('suspense')
 $('answers').querySelectorAll('.opt-wrap').forEach(w=>w.classList.add('disabled'))
 sfx.lock()

 say(LETTERS[selectedIdx]+' dedin. Bakalım ne renk yanacak…','Stüdyo bir anda sessizleşti…','Ben de nefesimi tuttum. Açıyoruz…')
 const delay=2000
 setTimeout(()=>evaluateAnswer(selectedIdx),delay)
}

function evaluateAnswer(idx){
 const wrap=optionWrap(idx)
 wrap.classList.remove('suspense')

 if(idx===current.c){
  // DOĞRU CEVAP!
  wrap.classList.add('correct')
  if(level===12)say('On üçte on üç! Şu alkışları duyuyor musun?')
  else if(SAFE_LEVELS.has(level))say('İşte bu! '+fmt(PRIZES[level])+' artık cebinde.')
  else if(wrongFirstIdx>=0)say('İkinci şansı ne güzel kullandın! Tebrikler.')
  else say('Tam isabet! Bir alkış da benden.', 'Doğru! O yeşil ışık sana çok yakıştı.', 'Bravo! '+fmt(PRIZES[level])+' senin oldu.', 'İşte aradığımız cevap! Nasıl bulduğunu çok merak ettim.', 'Bunu da bildin! Stüdyoda yüzler gülüyor.')
  const won=PRIZES[level]
  saveStats(won,1,false)
  sfx.correct()

  if(level===PRIZES.length-1){
   // 5.000.000 ₺ BÜYÜK ÖDÜL!
   level++
   buildLadder()
   sfx.win()
   startConfetti()
   setTimeout(()=>endGame('win',won,'Tebrikler! 13 sorunun tamamını doğru yanıtlayarak büyük ödülü kazandın!'),750)
   return
  }

  phase='revealed'
  const fb=$('feedbackBox')
  fb.className='feedback-box ok'
  fb.hidden=false
  let title='Doğru Cevap! · '+fmt(won)
  if(SAFE_LEVELS.has(level))title+='  ★ Barajı Geçtin!'
  if(level===6)title+=' · Çift Cevap Açıldı!'
  $('fbTitle').textContent=title
  $('fbExp').textContent=current.exp
  $('nextBtn').textContent=(level+2)+'. Soruya Geç →'
  $('nextBtn').focus()
  updateLifelines()
 }else{
  $('hostBubble').textContent=doubleActive&&wrongFirstIdx===-1?'İyi ki çift cevap dedin! Bir şansın daha var.':'Ah, doğru şık '+LETTERS[current.c]+' olacaktı. Yine de iyi ki geldin!'
  // YANLIŞ CEVAP — Çift cevap aktifse 2. şans!
  if(doubleActive&&wrongFirstIdx===-1){
   wrongFirstIdx=idx
   wrap.classList.add('wrong')
   sfx.wrong()
   phase='playing'
   selectedIdx=-1
   $('answers').querySelectorAll('.opt-wrap').forEach(w=>{
    const i=Number(w.dataset.idx)
    if(!eliminated.has(i)&&i!==wrongFirstIdx)w.classList.remove('disabled')
   })
   $('doubleBanner').textContent='✦ İlk tahminin yanlıştı! Kalan şıklardan ikinci hakkını kullan.'
   $('idleHint').hidden=false
   updateLifelines()
   return
  }

  // ELENME
  wrap.classList.add('wrong')
  optionWrap(current.c).classList.add('correct')
  sfx.wrong()
  const prize=guaranteedPrize()
  saveStats(prize,0,false)
  setTimeout(()=>endGame('lose',prize,'Yanlış cevap! Doğru cevap '+LETTERS[current.c]+' şıkkıydı.'),1050)
 }
}

function timeoutLose(){
 say('Süre bizi yakaladı! Gel, cevaba birlikte bakalım.')
 phase='ended'
 $('confirmBox').hidden=true
 $('idleHint').hidden=true
 optionWrap(current.c)?.classList.add('correct')
 $('answers').querySelectorAll('.opt-wrap').forEach(w=>w.classList.add('disabled'))
 sfx.wrong()
 const prize=guaranteedPrize()
 saveStats(prize,0,false)
 setTimeout(()=>endGame('timeout',prize,'Süre doldu! Doğru cevap '+LETTERS[current.c]+' şıkkıydı.'),900)
}

// --- JOKERLER ---
function use5050(){
 if(used.j50||eliminated.size>0)return
 used.j50=true
 say('İki şıkkı uğurlayalım. Şimdi hangisi daha yakın geliyor?')
 sfx.joker()
 if(phase==='locked')cancelSelection()
 const wrongs=[0,1,2,3].filter(i=>i!==current.c)
 // 2 yanlış şık rastgele ele
 for(let i=wrongs.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[wrongs[i],wrongs[j]]=[wrongs[j],wrongs[i]]
 }
 wrongs.slice(0,2).forEach(i=>{
  eliminated.add(i)
  const w=optionWrap(i)
  w.classList.add('eliminated','disabled')
  w.querySelector('button').disabled=true
 })
 updateLifelines()
}

function useAudience(){
 if(used.jAud)return
 used.jAud=true
 sfx.joker()
 updateLifelines()

 // Zorluğa göre seyircinin doğru şıkka eğilimi
 const active=[0,1,2,3].filter(i=>!eliminated.has(i)&&i!==wrongFirstIdx)
 const acc=Math.max(.36,.84-level*.042)
 const weights=active.map(i=>i===current.c?acc*100:(1-acc)*100/(active.length-1)+Math.random()*14)
 const sum=weights.reduce((a,b)=>a+b,0)
 const pcts=[0,0,0,0]
 let rem=100
 active.forEach((optIdx,k)=>{
  const val=k===active.length-1?rem:Math.max(1,Math.round(weights[k]/sum*100))
  pcts[optIdx]=val;rem-=val
 })
 if(rem!==0)pcts[current.c]+=rem

 openModal(`
  <h2>📊 Seyirciye Sorma</h2>
  <p class="sub">Stüdyodaki seyirciler oylarını kullandı:</p>
  <div class="aud-chart">
   ${LETTERS.map((L,i)=>`
    <div class="aud-col">
     <span class="aud-pct">${pcts[i]}%</span>
     <div class="aud-bar-bg"><div class="aud-bar" data-h="${pcts[i]}"></div></div>
     <span class="aud-lbl">${L}</span>
    </div>`).join('')}
  </div>
  <div class="modal-actions"><button class="play" id="closeMod">Teşekkürler</button></div>
 `)
 requestAnimationFrame(()=>{
  $('modalCard').querySelectorAll('.aud-bar').forEach(el=>{
   el.style.height=Math.max(4,Number(el.dataset.h))+'%'
  })
 })
 $('closeMod').onclick=closeModal
}

function usePhone(){
 if(used.jPhone)return
 used.jPhone=true
 updateLifelines()

 openModal(`
  <h2>📞 Telefon Jokeri</h2>
  <p class="sub">Soru kategorisi: <strong>${current.cat}</strong> — Kimi aramak istersin?</p>
  <div class="friends">
   ${FRIENDS.map((f,i)=>`
    <button class="friend-btn" data-f="${i}">
     <span class="friend-ava">${f.icon}</span>
     <div><strong>${f.name}</strong><small>${f.spec}</small></div>
    </button>`).join('')}
  </div>
 `)
 $('modalCard').querySelectorAll('.friend-btn').forEach(btn=>{
  btn.onclick=()=>callFriend(FRIENDS[Number(btn.dataset.f)])
 })
}

function callFriend(friend){
 sfx.phone()
 openModal(`
  <h2>📞 ${friend.name} aranıyor…</h2>
  <p class="sub">Bağlantı kuruluyor, lütfen bekle...</p>
 `)
 setTimeout(()=>{
  const isExpert=friend.cats.includes(current.cat)
  const chance=Math.min(.95,Math.max(.45,(isExpert?.92:.78)-level*.035))
  const right=Math.random()<chance
  const active=[0,1,2,3].filter(i=>!eliminated.has(i)&&i!==wrongFirstIdx)
  const wrongs=active.filter(i=>i!==current.c)
  const pick=right?current.c:wrongs[Math.floor(Math.random()*wrongs.length)]
  const conf=right?(isExpert?88+Math.floor(Math.random()*10):72+Math.floor(Math.random()*16)):52+Math.floor(Math.random()*20)

  const line=conf>=85
   ? `Bunu çok iyi biliyorum! Cevap kesinlikle "${LETTERS[pick]}: ${current.a[pick]}". %${conf} eminim.`
   : `Zor soru ama hatırladığım kadarıyla "${LETTERS[pick]}: ${current.a[pick]}" olması lazım. Yaklaşık %${conf} eminim.`

  openModal(`
   <h2>📞 ${friend.name}</h2>
   <div class="phone-bubble">
    <b>${friend.icon} &nbsp; ${friend.spec}</b>
    “${line}”
   </div>
   <div class="modal-actions"><button class="play" id="closeMod">Kapat ve Devam Et</button></div>
  `)
  $('closeMod').onclick=closeModal
 },850)
}

function useDouble(){
 if(used.jDouble||level<7)return
 used.jDouble=true
 doubleActive=true
 sfx.joker()
 $('doubleBanner').textContent='✦ Çift Cevap Jokeri Aktif — İlk tahminin yanlış çıkarsa bir hakkın daha var!'
 $('doubleBanner').hidden=false
 updateLifelines()
}

function askWithdraw(){
 if(level===0||doubleActive||(phase!=='playing'&&phase!=='locked'))return
 const take=wonSoFar()
 openModal(`
  <h2>Yarışmadan Çekil</h2>
  <p class="sub">Şu ana kadar kazandığın <strong>${fmt(take)}</strong> ödülle yarışmadan çekilmek istiyor musun?</p>
  <div class="modal-actions">
   <button class="btn-sec" id="stayBtn">Devam Et</button>
   <button class="play" id="leaveBtn">Çekil ve ${fmt(take)} Al</button>
  </div>
 `)
 $('stayBtn').onclick=closeModal
 $('leaveBtn').onclick=()=>{
  closeModal()
  stopTimer()
  saveStats(take,0,false)
  sfx.correct()
  endGame('withdraw',take,'Akıllıca bir karar! Yarışmadan çekilerek ödülünü garantiledin.')
 }
}

function endGame(kind,prize,subtitle){
 phase='ended'
 stopTimer()
 updateLifelines()
 const title=kind==='win'?'🏆 MİLYONER OLDUN!':kind==='withdraw'?'🎉 Ödülle Çekildin!':'Yarışma Sona Erdi'
 openModal(`
  <h2>${title}</h2>
  <div class="big-prize">${fmt(prize)}</div>
  <p class="sub">${subtitle}</p>
  <div class="result-exp">
   <b>DOĞRU CEVAP · ${LETTERS[current.c]}: ${current.a[current.c]}</b>
   ${current.exp}
  </div>
  <div class="modal-actions">
   <button class="play" id="replayBtn">▶ &nbsp; Tekrar Oyna</button>
   <a class="btn-sec" href="${location.protocol==='file:'?'index.html':'/'}">← Ana Menü</a>
  </div>
 `)
 $('replayBtn').onclick=()=>{closeModal();stopConfetti();startGame()}
}

function openModal(html){
 $('modalCard').innerHTML=html
 $('modal').hidden=false
}
function closeModal(){
 $('modal').hidden=true
}

// Konfeti (5.000.000 ₺ zaferi için)
function startConfetti(){
 const cv=$('confetti'),ctx=cv.getContext('2d')
 cv.hidden=false;cv.width=innerWidth;cv.height=innerHeight
 const pieces=Array.from({length:130},()=>({
  x:Math.random()*cv.width,y:-20-Math.random()*cv.height*.6,
  vx:(Math.random()-.5)*180,vy:120+Math.random()*220,
  r:Math.random()*Math.PI*2,vr:(Math.random()-.5)*8,
  w:7+Math.random()*7,h:10+Math.random()*8,
  col:['#bcff54','#ffd447','#51caff','#ff678f','#ffffff'][Math.floor(Math.random()*5)]
 }))
 let last=performance.now()
 function loop(now){
  const dt=Math.min(.05,(now-last)/1000);last=now
  ctx.clearRect(0,0,cv.width,cv.height)
  for(const p of pieces){
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt
   if(p.y>cv.height+30){p.y=-20;p.x=Math.random()*cv.width}
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r)
   ctx.fillStyle=p.col;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore()
  }
  confettiAnim=requestAnimationFrame(loop)
 }
 confettiAnim=requestAnimationFrame(loop)
}
function stopConfetti(){
 if(confettiAnim){cancelAnimationFrame(confettiAnim);confettiAnim=null}
 $('confetti').hidden=true
}

function startGame(){
 stopConfetti()
 level=0
 used={j50:false,jAud:false,jPhone:false,jDouble:false}
 saveStats(0,0,true)
 $('intro').hidden=true
 $('stage').hidden=false
 sfx.joker()
 loadQuestion()
}

// Olay dinleyicileri
$('startBtn').onclick=startGame
$('cancelChoice').onclick=cancelSelection
$('lockChoice').onclick=commitAnswer
$('nextBtn').onclick=()=>{level++;loadQuestion()}
$('j50').onclick=use5050
$('jAud').onclick=useAudience
$('jPhone').onclick=usePhone
$('jDouble').onclick=useDouble
$('withdrawBtn').onclick=askWithdraw

window.addEventListener('keydown',e=>{
 if(!$('modal').hidden)return
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 if(phase==='playing'||phase==='locked'){
  const map={KeyA:0,Digit1:0,KeyB:1,Digit2:1,KeyC:2,Digit3:2,KeyD:3,Digit4:3}
  if(e.code in map){e.preventDefault();onSelectOption(map[e.code]);return}
  if((e.code==='Enter'||e.code==='NumpadEnter')&&phase==='locked'){e.preventDefault();commitAnswer();return}
  if(e.code==='Escape'&&phase==='locked'){e.preventDefault();cancelSelection();return}
 }else if(phase==='revealed'&&(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='Space')){
  e.preventDefault();level++;loadQuestion()
 }
})

paintStats()

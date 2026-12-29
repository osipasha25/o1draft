let audioCtx
function fx(freq,end,duration=.12){
 if(localStorage.mute==='1'||!window.AudioContext)return
 audioCtx??=new AudioContext()
 const c=audioCtx,o=c.createOscillator(),g=c.createGain()
 o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(end,c.currentTime+duration)
 g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration)
 o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+duration)
}

const muteButton=document.getElementById('mute')
function audioLabel(){
 muteButton.textContent=localStorage.mute==='1'?'Ses kapalı':'Ses açık'
 muteButton.setAttribute('aria-pressed',localStorage.mute==='1')
}
function toggleAudio(){
 localStorage.mute=localStorage.mute==='1'?'0':'1'
 if(localStorage.mute==='1'){audioCtx?.close();audioCtx=null}
 else fx(460,740)
 audioLabel();muteButton.blur()
}
muteButton.onclick=toggleAudio
window.addEventListener('keydown',e=>{
 if(e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.matches('input,select,textarea'))toggleAudio()
})
window.addEventListener('storage',audioLabel)
audioLabel()

const adminDialog=document.createElement('dialog')
adminDialog.style.cssText='width:min(92vw,580px);padding:25px;border:1px solid #657499;border-radius:18px;background:#121c33;color:white'
adminDialog.innerHTML='<form><h2>Yönetici paneli</h2><label>Şifre <input autocomplete="current-password" type="password" required></label> <button style="color:white">Göster</button><button type="button" style="float:right;color:white">Kapat</button><pre aria-live="polite" style="white-space:pre-wrap"></pre></form>'
document.body.append(adminDialog)
const adminForm=adminDialog.querySelector('form'),adminOutput=adminForm.querySelector('pre')
adminForm.querySelector('[type=button]').onclick=()=>adminDialog.close()
adminForm.onsubmit=async event=>{
 event.preventDefault()
 const input=adminForm.querySelector('input'),password=input.value
 input.value=''
 adminOutput.textContent='Kontrol ediliyor…'
 try{
 const response=await fetch('/admin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})})
 if(!response.ok)throw Error(response.status===403?'Şifre geçersiz veya deneme sınırına ulaşıldı.':'Panel için O1 Draft sunucusunu başlat.')
 const data=await response.json()
 const path=location.pathname
 const current=path.startsWith('/renk-baskini/')?'renk-baskini':path.startsWith('/son-harf/')?'son-harf':path.includes('parkur/')?'parkur':path.endsWith('arena.html')?'arena':path.endsWith('chess.html')?'chess':path.endsWith('milyoner.html')?'quiz':path.includes('futdraft/')?'draft':'all'
 const labels={parkur:'Parkur',arena:'Kafa Arenası',chess:'Satranç','son-harf':'Son Harf','renk-baskini':'Renk Baskını'}
 const rooms=data.rooms.filter(room=>current==='all'||room.game===current)
 adminOutput.textContent=rooms.length?rooms.map(room=>labels[room.game]+' · '+room.code+' · '+room.count+' oyuncu').join('\n'):['quiz','draft'].includes(current)?'Bu oyun tek oyunculu.':'Aktif oda yok.'
 }catch(e){adminOutput.textContent=e.message}
}
window.addEventListener('keydown',event=>{
 if(event.shiftKey&&event.code==='Digit8'&&!event.repeat){
 event.preventDefault()
 if(adminDialog.open){adminDialog.close();return}
 if(document.pointerLockElement)document.exitPointerLock()
 adminOutput.textContent=''
 adminDialog.showModal()
 }
})

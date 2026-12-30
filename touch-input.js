const touchInput=matchMedia('(pointer: coarse)')
document.documentElement.classList.toggle('touch-input',touchInput.matches)
touchInput.addEventListener('change',event=>{
 document.documentElement.classList.toggle('touch-input',event.matches)
})

function bindTouchKeys(container, isActive, changeKey){
 for(const button of container.querySelectorAll('[data-key]')){
  let owner=null
  button.addEventListener('pointerdown',event=>{
   if(owner!==null||event.pointerType==='mouse'||!isActive())return
   event.preventDefault()
   owner=event.pointerId
   button.setPointerCapture(owner)
   button.classList.add('held')
   changeKey(button.dataset.key,true)
  })
  function release(event){
   if(owner!==event.pointerId)return
   owner=null
   button.classList.remove('held')
   changeKey(button.dataset.key,false)
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture']){
   button.addEventListener(type,release)
  }
  window.addEventListener('blur',()=>{
   if(owner!==null)release({pointerId:owner})
  })
 }
}

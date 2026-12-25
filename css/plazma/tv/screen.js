document.querySelectorAll('.pcase').forEach(root=>{
 const v=root.querySelector('video'),btn=root.querySelector('button'),msg=root.querySelector('output')
 let timer,seq=0
 btn.hidden=false;v.tabIndex=-1
 function reset(error=false){
  seq++
  clearTimeout(timer)
  root.classList.remove('pc-on')
  root.classList.toggle('pc-off',!error)
  btn.hidden=false;v.tabIndex=-1
  btn.setAttribute('aria-label',error?'Retry playback':'Replay case film')
  msg.textContent=error?'Unable to load film. Press play to retry.':''
  if(document.activeElement===v)btn.focus({preventScroll:true})
 }
 btn.onclick=async()=>{
  const id=++seq
  if(v.error)v.load()
  msg.textContent=''
  root.classList.remove('pc-off')
  btn.hidden=true;v.tabIndex=0
  v.focus({preventScroll:true})
  timer=setTimeout(()=>msg.textContent='Loading…',800)
  try{await v.play()}catch(e){if(id===seq&&e.name!=='AbortError')reset(true)}
 }
 v.addEventListener('playing',()=>{
  clearTimeout(timer)
  msg.textContent=''
  btn.hidden=true;v.tabIndex=0
  root.classList.remove('pc-off')
  root.classList.add('pc-on')
 })
 v.addEventListener('pause',()=>{clearTimeout(timer);msg.textContent=''})
 v.addEventListener('ended',()=>reset())
 v.addEventListener('error',()=>reset(true))
})

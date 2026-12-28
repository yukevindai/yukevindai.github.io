const slides = [...document.querySelectorAll('.gallery figure')]
const controls = document.querySelector('.switch')
if(controls) {
  let index = 0
  const thumbnails = document.querySelectorAll('.gallery .thumbnails button')
  function show(next){
    slides[index].querySelector('video')?.pause()
    slides[index].hidden = true
    thumbnails[index]?.setAttribute('aria-current','false')
    index = next
    slides[index].hidden = false
    thumbnails[index]?.setAttribute('aria-current','true')
    controls.querySelector('span').textContent = (index + 1) + ' / ' + slides.length
  }
  function move(step){
    show((index + step + slides.length) % slides.length)
  }
  thumbnails.forEach((button,i)=>{ button.onclick = () => show(i) })
  controls.firstElementChild.onclick = () => move(-1)
  controls.lastElementChild.onclick = () => move(1)
  document.addEventListener('keydown', event => {
    if(event.target.tagName==='VIDEO' || event.altKey || event.ctrlKey || event.metaKey) return
    if(event.key==='ArrowLeft') move(-1)
    if(event.key==='ArrowRight') move(1)
  })
}

/* About me: on short laptop screens (or with a longer bio from Sanity) the bio text shrinks a little
   so it always ends above the tool-logo strip, never behind it. Phones stack, so they're left alone.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupFitBio() {
  this.fitBio = () => {
    const p = document.querySelector('#top .about-p-1')
    const strip = document.querySelector('#top .hn-mq')
    if (!p || !strip) return
    const key = innerWidth + 'x' + innerHeight + ':' + p.textContent.length + ':' + (document.fonts ? document.fonts.status : '')
    if (p.dataset.fit === key) return // nothing changed since the last fit
    p.dataset.fit = key
    const sec = document.getElementById('top')
    p.style.fontSize = '' // start from the design's size every time
    if (sec) {
      sec.style.height = ''
      sec.style.minHeight = ''
    }
    if (window.innerWidth <= 680) return
    const room = () => strip.getBoundingClientRect().top - 16 - p.getBoundingClientRect().bottom
    let size = parseFloat(getComputedStyle(p).fontSize)
    while (room() < 0 && size > 15) {
      size -= 0.5
      p.style.fontSize = size + 'px'
    }
    // a very short screen (e.g. a phone held sideways): let About me grow taller than the screen instead of hiding text
    if (room() < 0 && sec) {
      sec.style.height = 'auto'
      sec.style.minHeight = 'calc(100svh - 72px)'
    }
  }
  const run = () => requestAnimationFrame(this.fitBio)
  window.addEventListener('resize', run)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run)
  run()
}

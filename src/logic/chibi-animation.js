/* Chibi me cover: the stop-motion loop.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupChibiAnimation() {
  /* ---------- chibi me cover: stop motion, loops forever ---------- */
  this.bindAnim = () => {
    const el = document.querySelector('#project .hca')
    if (el === this.animEl) return
    clearTimeout(this.animT)
    this.animEl = el
    if (!el) return
    const ms = [1600, 160, 140, 220, 320, 130, 120, 160, 130, 160, 1000]
    this.animPlay = () => {
      clearTimeout(this.animT)
      let f = 0,
        loop = 0
      el.dataset.f = '1'
      el.dataset.done = '0'
      const step = () => {
        this.animT = setTimeout(() => {
          if (this.animEl !== el) return
          f = (f + 1) % ms.length
          el.dataset.f = String(f + 1)
          step()
        }, ms[f])
      }
      step()
    }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.done = '1'
      return
    }
    Promise.all(
      [...el.querySelectorAll('img')].map((im) => (im.decode ? im.decode().catch(() => {}) : null)),
    ).then(() => {
      if (this.animEl === el) this.animPlay()
    })
  }
  this.bindAnim()
}

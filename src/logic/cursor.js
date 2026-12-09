/* Inside my head: custom cursor and the skull lens that follows it.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupCursor() {
  this.onMove = (e) => {
    const c = document.getElementById('hn-cursor')
    if (!c) return
    c.style.transform = 'translate(' + e.clientX + 'px, ' + e.clientY + 'px)'
    const inHead = e.target && e.target.closest ? e.target.closest('#head') : null
    c.classList.toggle('is-on', !!inHead)
    const face = inHead && e.target.closest('#hn-face')
    const sk = document.getElementById('hn-skull')
    if (sk) {
      if (face && window.innerWidth > 680) {
        const tm = (el) => {
          const t = getComputedStyle(el).transform
          return t && t !== 'none' ? new DOMMatrix(t) : new DOMMatrix()
        }
        const M = tm(face).multiply(tm(sk))
        const op = face.offsetParent || document.body
        const pr = op.getBoundingClientRect()
        const w = face.offsetWidth,
          h = face.offsetHeight
        const cx = pr.left + face.offsetLeft + w / 2,
          cy = pr.top + face.offsetTop + h / 2
        const pt = M.inverse().transformPoint(new DOMPoint(e.clientX - cx, e.clientY - cy))
        const sc = Math.hypot(M.a, M.b) || 1
        sk.style.clipPath = 'circle(' + 90 / sc + 'px at ' + (pt.x + w / 2) + 'px ' + (pt.y + h / 2) + 'px)'
      } else {
        sk.style.clipPath = 'circle(0px at 50% 50%)'
      }
    }
    c.classList.toggle('is-lens', !!face && window.innerWidth > 680)
    const hit = inHead && !face && e.target.closest('a, button')
    c.classList.toggle('is-hover', !!hit)
  }
  this.onLeave = () => {
    const c = document.getElementById('hn-cursor')
    if (c) c.classList.remove('is-on')
  }
  window.addEventListener('mousemove', this.onMove)
  document.addEventListener('mouseleave', this.onLeave)
}

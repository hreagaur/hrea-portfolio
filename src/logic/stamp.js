/* Say hi: the stamp thumps down each time you arrive.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupStamp() {
  /* ---------- the stamp: it thumps down once each time you arrive at "say hi" ---------- */
  this.bindStamp = () => {
    const el = document.querySelector('.hn-chibi-slot .hn-stamp')
    if (!el || el === this.stampEl) return
    if (this.stampIO) this.stampIO.disconnect()
    this.stampEl = el
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.dataset.stamp = 'pre'
    this.stampIO = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio >= 0.5) el.dataset.stamp = 'go'
          else if (!e.isIntersecting) el.dataset.stamp = 'pre'
        }),
      { threshold: [0, 0.5] },
    )
    this.stampIO.observe(el)
  }
  this.bindStamp()
}

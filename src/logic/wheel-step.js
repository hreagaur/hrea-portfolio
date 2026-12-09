/* Step-by-step scrolling on laptops and desktops (wider than 680px, mouse or trackpad), on every page: home sections,
   gallery projects, art rows, case-study sections and field-note sections.
   One mouse-wheel notch, one trackpad swipe or one key press (Page Down, Space, arrows) moves to the next stop.
   The stops are the elements the CSS marks with `scroll-snap-align` (start or end), so the CSS files still decide
   what is a "screen". The browser's own CSS snapping is switched off on these screens (logic/navigation.js),
   because the two together fight on Mac trackpads.
   Something taller than the screen scrolls normally until its edge, then the next step begins.
   Phones keep the browser's touch snapping. Runs once when the page mounts; `this` is the Site component. */
export default function setupWheelStep() {
  let locked = false,
    lastWheel = 0,
    lockedAt = 0,
    cache = null
  const pad = () => (window.innerWidth <= 680 ? 68 : 72)
  const scroller = () => this.getScroller()[0] || document.scrollingElement
  const isDoc = (sc) => sc === document.scrollingElement || sc === document.documentElement || sc === document.body
  const scrollTop = (sc) => (isDoc(sc) ? window.scrollY : sc.scrollTop)
  const fine = () => !window.matchMedia || window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const off = () =>
    window.innerWidth <= 680 ||
    !fine() || this.state.open || this.state.splash || this.state.comic || this.state.lb != null

  /* where the stops are, in page pixels: [{ y, end }] where y..end is the stretch a tall element scrolls freely */
  const stops = () => {
    const now = performance.now()
    if (cache && now - cache.t < 700 && cache.view === this.state.view && cache.h === document.body.scrollHeight) return cache.list
    const sc = scroller(),
      P = pad(),
      H = window.innerHeight,
      base = (isDoc(sc) ? 0 : sc.getBoundingClientRect().top) - scrollTop(sc)
    const root = document.querySelector('#gallery, #project, #fnote') || document.getElementById('root') || document.body
    const list = []
    // pages whose CSS turns snapping off (case studies, field-note pages) just scroll freely
    const el0 = isDoc(sc) ? document.documentElement : sc,
      inl = el0.style.scrollSnapType
    el0.style.scrollSnapType = ''
    const intent = getComputedStyle(el0).scrollSnapType
    el0.style.scrollSnapType = inl
    if (!/mandatory|proximity/.test(intent)) {
      cache = { t: now, view: this.state.view, h: document.body.scrollHeight, list }
      return list
    }
    root.querySelectorAll('*').forEach((el) => {
      const a = getComputedStyle(el).scrollSnapAlign
      if (!a || a === 'none' || el.offsetParent === null) return
      // skip things inside their own scrolling strip (e.g. the sideways tools ticker)
      for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
        if (n === sc) break
        const cs = getComputedStyle(n)
        if (/(auto|scroll)/.test(cs.overflowY + cs.overflowX)) return
      }
      const r = el.getBoundingClientRect()
      if (r.height < 4) return
      const kind = a.split(' ').pop()
      const top = r.top - base
      if (kind === 'end') list.push({ y: r.bottom - base - H, end: r.bottom - base - H })
      else list.push({ y: top - P, end: top - P + Math.max(0, r.height - (H - P)) })
    })
    const max = (isDoc(sc) ? document.scrollingElement.scrollHeight : sc.scrollHeight) - H
    const out = []
    list
      .map((s) => ({ y: Math.max(0, Math.min(max, Math.round(s.y))), end: Math.max(0, Math.min(max, Math.round(s.end))) }))
      .sort((a, b) => a.y - b.y)
      .forEach((s) => {
        const last = out[out.length - 1]
        if (last && Math.abs(last.y - s.y) <= 4) last.end = Math.max(last.end, s.end)
        else out.push(s)
      })
    cache = { t: now, view: this.state.view, h: document.body.scrollHeight, list: out }
    return out
  }

  const lock = () => {
    locked = true
    lockedAt = performance.now()
    // stay locked while a trackpad swipe's momentum keeps sending wheel events, so one swipe = one step
    const tick = () => {
      const now = performance.now()
      if (now - lastWheel > 160 && now - lockedAt > 700) locked = false
      else setTimeout(tick, 60)
    }
    setTimeout(tick, 60)
  }

  /* one step in direction dir (1 down, -1 up); dy = how far this wheel event wants to move (0 for keys).
     Returns true when it handled the move (the browser's own scroll must be stopped). */
  const step = (dir, dy) => {
    const sc = scroller(),
      y = scrollTop(sc),
      list = stops()
    if (!list.length) return false
    // inside something taller than the screen: scroll normally, but stop exactly at its edge
    const tall = list.find((s) => s.end - s.y > 4 && y >= s.y - 4 && y <= s.end + 4)
    if (tall) {
      const left = dir > 0 ? tall.end - y : y - tall.y
      if (left > 4) {
        if (dy && dy < left) return false
        const to = dy ? (dir > 0 ? tall.end : tall.y) : y + dir * Math.min(left, window.innerHeight * 0.8)
        sc.scrollTo({ top: to, behavior: dy ? 'instant' : 'smooth' })
        return true
      }
    }
    const next = dir > 0 ? list.find((s) => s.y > y + 4) : [...list].reverse().find((s) => s.y < y - 4)
    if (!next) return false
    // going up into something tall: land at its bottom edge, so it reads back the way it came
    const to = dir < 0 && next.end > next.y ? Math.min(next.end, y - 1) : next.y
    sc.scrollTo({ top: to, behavior: 'smooth' })
    return true
  }

  this.onWheelStep = (e) => {
    if (off() || e.ctrlKey) return
    if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return
    if (e.target.closest && e.target.closest('.hn-track, [data-scroll-inside], #side-menu, .hn-lb')) return
    lastWheel = performance.now()
    if (locked) return e.preventDefault()
    const H = window.innerHeight
    const dy = Math.abs(e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * H : e.deltaY)
    const dir = e.deltaY > 0 ? 1 : -1
    if (dy < 4) {
      // the tiny tail of a trackpad swipe must not start another step (or nudge the page)
      e.preventDefault()
      return
    }
    if (step(dir, dy)) {
      e.preventDefault()
      lock()
    }
  }
  window.addEventListener('wheel', this.onWheelStep, { passive: false })

  this.onKeyStep = (e) => {
    if (off() || e.altKey || e.ctrlKey || e.metaKey) return
    const t = e.target
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
    const down = e.key === 'PageDown' || e.key === 'ArrowDown' || (e.key === ' ' && !e.shiftKey)
    const up = e.key === 'PageUp' || e.key === 'ArrowUp' || (e.key === ' ' && e.shiftKey)
    if (!down && !up) return
    if (e.key === ' ' && t && /^(BUTTON|A|SUMMARY)$/.test(t.tagName)) return
    if (locked) return e.preventDefault()
    if (step(down ? 1 : -1, 0)) {
      e.preventDefault()
      locked = true
      lockedAt = performance.now()
      lastWheel = 0
      setTimeout(() => (locked = false), 450)
    }
  }
  window.addEventListener('keydown', this.onKeyStep)
}

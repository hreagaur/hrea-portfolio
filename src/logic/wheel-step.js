/* Step-by-step scrolling on laptops and desktops (wider than 680px, mouse or trackpad), on every page: home sections,
   gallery projects, art rows, case-study sections and field-note sections.
   One mouse-wheel notch, one trackpad swipe or one key press (Page Down, Space, arrows) moves to the next stop.
   The stops are the elements the CSS marks with `scroll-snap-align` (start or end), so the CSS files still decide
   what is a "screen". The browser's own CSS snapping is switched off on these screens (logic/navigation.js),
   because the two together fight on Mac trackpads.
   Something taller than the screen scrolls normally until its edge, then the next step begins.
   Phones keep the browser's touch snapping. Runs once when the page mounts; `this` is the Site component. */
export default function setupWheelStep() {
  let cache = null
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

  /* --- moving ---------------------------------------------------------------------------------------
     One scroll gesture (a wheel burst or a trackpad swipe, momentum included) = one step.
     A new push while the page is still gliding is remembered and runs as soon as the glide ends,
     so a quick second scroll is never lost. */
  let anim = null, // the glide in progress: { to, t0 }
    queued = 0, // a step asked for during the glide (1 down, -1 up)
    watch = 0
  const g = { last: 0, used: false, usedAt: 0, acc: 0, dir: 0, prev: 0, prev2: 0, low: 0, peak: 0, fade: 0, faded: false }
  const gliding = () => {
    if (!anim) return false
    const y = scrollTop(scroller())
    if (Math.abs(y - anim.to) <= 2 || performance.now() - anim.t0 > 1100) {
      anim = null
      return false
    }
    return true
  }
  const glideTo = (to) => {
    scroller().scrollTo({ top: to, behavior: 'smooth' })
    anim = { to, t0: performance.now() }
    clearInterval(watch)
    watch = setInterval(() => {
      if (gliding()) return
      clearInterval(watch)
      if (queued && !off()) {
        const d = queued
        queued = 0
        const to2 = target(d)
        if (to2 != null) glideTo(to2)
      }
    }, 40)
  }

  /* where one step in direction dir (1 down, -1 up) goes, or null when there is nowhere to go */
  const target = (dir) => {
    const y = scrollTop(scroller()),
      list = stops()
    if (!list.length) return null
    const tall = list.find((s) => s.end - s.y > 4 && y >= s.y - 4 && y <= s.end + 4)
    if (tall) {
      const left = dir > 0 ? tall.end - y : y - tall.y
      if (left > 4) return y + dir * Math.min(left, window.innerHeight * 0.8)
    }
    const next = dir > 0 ? list.find((s) => s.y > y + 4) : [...list].reverse().find((s) => s.y < y - 4)
    if (!next) return null
    // going up into something tall: land at its bottom edge, so it reads back the way it came
    return dir < 0 && next.end > next.y ? Math.min(next.end, y - 1) : next.y
  }

  /* inside something taller than the screen, a wheel event that does not reach its edge scrolls normally */
  const scrollsInside = (dir, dy) => {
    const y = scrollTop(scroller()),
      list = stops()
    const tall = list.find((s) => s.end - s.y > 4 && y >= s.y - 4 && y <= s.end + 4)
    if (!tall) return false
    const left = dir > 0 ? tall.end - y : y - tall.y
    if (left <= 4) return false
    if (dy < left) return true
    // this event would cross the edge: stop exactly at it
    scroller().scrollTo({ top: dir > 0 ? tall.end : tall.y, behavior: 'instant' })
    return 'edge'
  }

  this.onWheelStep = (e) => {
    if (off() || e.ctrlKey) return
    if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return
    if (e.target.closest && e.target.closest('.hn-track, [data-scroll-inside], #side-menu, .hn-lb')) return
    const now = performance.now(),
      gap = now - g.last
    g.last = now
    const H = window.innerHeight
    const dy = Math.abs(e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * H : e.deltaY)
    const dir = e.deltaY > 0 ? 1 : -1
    if (!stops().length) return
    // a pause or a change of direction = a new gesture. A short pause followed by the same faint movement is
    // still the old swipe's fading tail (a busy page can deliver those late), not a new swipe
    const tail = g.used && dy <= 4 && dy <= g.low + 1
    const fresh = dir !== g.dir || gap > 400 || (gap > 220 && !tail)
    // a new push inside a stream of events: a Mac trackpad keeps sending fading "momentum" events for a
    // second or two after a swipe, so a new swipe shows up as the movement growing again, well above
    // the weakest fading event seen since the last step
    // (it only counts once the earlier swipe has clearly faded, so one strong swipe's own speed-up is not a new push)
    // macOS also starts its own momentum glide when the fingers lift, often STRONGER than the fingers' last
    // movement; that surge comes within a few hundred ms of the swipe, so nothing counts as a new push until
    // 350 ms after the step, and only after the movement has been fading for a while
    const push =
      !fresh &&
      g.used &&
      now - g.usedAt > 350 &&
      g.faded &&
      g.low <= g.peak * 0.5 &&
      dy >= Math.max(6, g.low * 3) &&
      // and it must be growing right now (a glide only ever shrinks)
      dy >= g.prev * 1.3 &&
      dy >= g.prev + 2 &&
      // for at least two events in a row: fingers build up speed, while the momentum surge is one sudden jump
      g.prev > g.prev2
    if (fresh) {
      g.used = false
      g.acc = 0
      g.dir = dir
    }
    // strongest movement since the last step, and the weakest after it
    if (fresh || push || dy > g.peak) {
      g.peak = dy
      g.low = dy
      g.fade = 0
      g.faded = false
    } else {
      g.low = Math.min(g.low, dy)
      // how many events in a row the movement has not grown; 4 in a row = the earlier swipe is fading out
      g.fade = dy <= g.prev ? g.fade + 1 : 0
      if (g.fade >= 4) g.faded = true
    }
    if (gliding()) {
      e.preventDefault()
      if ((fresh && dir === g.dir) || push) {
        queued = dir
        g.usedAt = now
      }
      g.prev2 = g.prev
      g.prev = dy
      return
    }
    if (g.used && !push) {
      // the rest of a gesture that already moved the page (trackpad momentum, extra wheel clicks)
      e.preventDefault()
      g.prev2 = g.prev
      g.prev = dy
      return
    }
    if (push) {
      g.used = false
      g.acc = 0
    }
    g.prev2 = g.prev
    g.prev = dy
    const inside = scrollsInside(dir, dy)
    if (inside === true) return
    if (inside === 'edge') {
      e.preventDefault()
      g.used = true
      g.usedAt = now
      return
    }
    // collect a little movement first, so a slow, gentle swipe still counts as one step
    g.acc += dy
    e.preventDefault()
    if (g.acc < 8) return
    const to = target(dir)
    if (to == null) return
    g.used = true
    g.usedAt = now
    glideTo(to)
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
    if (!stops().length) return
    e.preventDefault()
    const dir = down ? 1 : -1
    if (gliding()) {
      queued = dir
      return
    }
    const to = target(dir)
    if (to != null) glideTo(to)
  }
  window.addEventListener('keydown', this.onKeyStep)
}

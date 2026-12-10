/* Navigation: page switching, scroll snapping, project step counter.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupNavigation() {
  this.getScroller = () => {
    const start = document.querySelector('#top, #gallery, #project, #fnote')
    let n = start && start.parentElement,
      sc = null
    while (n && n !== document.body) {
      const cs = getComputedStyle(n)
      if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 2) {
        sc = n
        break
      }
      n = n.parentElement
    }
    return [sc || document.scrollingElement || document.documentElement, document.documentElement]
  }
  /* the screen height to plan with. On phones the address bar sliding in and out changes window.innerHeight
     while scrolling; using the tallest height seen at this width keeps everything still instead of re-sizing
     (and re-snapping) mid-scroll, which made sections jump up and down */
  this.stableVh = () => {
    const w = window.innerWidth,
      h = window.innerHeight
    if (this._svW !== w || w > 680) {
      this._svW = w
      this._svH = h
      this._svMin = h
      if (w <= 680) {
        // ask the browser for its own address-bar-hidden / -showing heights, so the size is right from the start
        const probe = (u) => {
          const d = document.createElement('div')
          d.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;top:0;left:0;width:1px;height:' + u
          document.body.appendChild(d)
          const v = d.getBoundingClientRect().height
          d.remove()
          return v
        }
        if (window.CSS && CSS.supports('height', '100lvh')) {
          this._svH = Math.max(h, Math.round(probe('100lvh')))
          this._svMin = Math.min(h, Math.round(probe('100svh')) || h)
        }
      }
    } else {
      this._svH = Math.max(this._svH || 0, h)
      this._svMin = Math.min(this._svMin || h, h)
    }
    /* phone section heights in the CSS use these (--hn-vh: tallest screen = address bar hidden,
       --hn-svh: shortest = address bar showing, for the first screen); they only change with the width */
    const root = document.documentElement.style,
      big = this._svH + 'px',
      small = this._svMin + 'px'
    if (root.getPropertyValue('--hn-vh') !== big) root.setProperty('--hn-vh', big)
    if (root.getPropertyValue('--hn-svh') !== small) root.setProperty('--hn-svh', small)
    return this._svH
  }
  this.stableVh()
  window.addEventListener('resize', () => this.stableVh())
  this.setupSnap = () => {
    if (this.pendingNav) return
    const small = window.innerWidth <= 680
    this.getScroller().forEach((el) => {
      // phones and tablets: the browser snaps one section per swipe. Laptops/desktops: no CSS snapping, because
      // logic/wheel-step.js already moves one section per wheel notch or trackpad swipe, and the two together
      // fight each other on Mac trackpads (the page jumps or keeps scrolling on its own)
      // touch screens (phones, iPads) keep it; mouse/trackpad screens hand over to wheel-step
      const fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches
      const want = small || !fine ? (this.stableVh() < 600 ? 'y proximity' : 'y mandatory') : 'none'
      // only touch it when it really changes: re-setting it makes the browser re-snap (a visible jump)
      if (el.style.scrollSnapType !== want) el.style.scrollSnapType = want
      const pad = (small ? 68 : 72) + 'px'
      if (el.style.scrollPaddingTop !== pad) el.style.scrollPaddingTop = pad
    })
  }
  window.addEventListener('resize', () => { clearTimeout(this.snapRz); this.snapRz = setTimeout(this.setupSnap, 200) })
  this.scrollToEl = (t, smooth) => {
    if (!t) return
    const sc = this.getScroller()[0]
    const docSc = sc === document.scrollingElement || sc === document.documentElement || sc === document.body
    const pad = window.innerWidth <= 680 ? 68 : 72
    const base = docSc ? 0 : sc.getBoundingClientRect().top
    const y = Math.max(0, Math.round(t.getBoundingClientRect().top - base + sc.scrollTop - pad))
    sc.scrollTo({ top: y, behavior: smooth ? 'smooth' : 'instant' })
  }
  this.navTo = (patch, id) => {
    this.navSeq = (this.navSeq || 0) + 1
    const seq = this.navSeq
    clearTimeout(this.navT0)
    clearTimeout(this.navT1)
    clearTimeout(this.navT2)
    cancelAnimationFrame(this.navR)
    /* the old page fades out briefly before the new one fades in, instead of cutting to blank.
       Not needed when the menu is open (it covers the page) or when the visitor asked for less motion. */
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fadeOut = this.state.open || calm ? 0 : 160
    const small = window.innerWidth <= 680
    this.getScroller().forEach((el) => {
      el.style.scrollSnapType = 'none'
      el.style.scrollPaddingTop = (small ? 68 : 72) + 'px'
    })
    const wrapOf = () =>
      (document.querySelector('#top, #gallery, #project, #fnote') || {}).parentElement || null
    const wrap = wrapOf()
    if (wrap) {
      wrap.style.transition = fadeOut ? 'opacity ' + fadeOut + 'ms ease-in' : 'none'
      wrap.style.opacity = '0'
    }
    this.pendingNav = true
    const want = {
      top: 'home',
      works: 'home',
      notes: 'home',
      head: 'home',
      contact: 'home',
      gallery: 'gal',
      project: 'project',
      fnote: 'note',
    }[id]
    const ready = () => {
      const v = this.state.view
      const ok = want === 'gal' ? v !== 'home' && v !== 'project' && v !== 'note' : !want || v === want
      return ok && !!document.getElementById(id)
    }
    const jump = () => {
      if (seq !== this.navSeq) return
      this.scrollToEl(document.getElementById(id), false)
    }
    const reveal = () => {
      if (seq !== this.navSeq) return
      ;[wrapOf(), wrap].forEach((x) => {
        if (x) {
          x.style.transition = calm ? 'none' : 'opacity .32s cubic-bezier(.2,.7,.2,1)'
          x.style.opacity = '1'
        }
      })
    }
    let tries = 0
    const tick = () => {
      if (seq !== this.navSeq) return
      if (ready() || tries++ > 90) {
        jump()
        this.navR = requestAnimationFrame(() => {
          jump()
          reveal()
        })
        this.navT1 = setTimeout(jump, 180)
        this.navT2 = setTimeout(() => {
          if (seq !== this.navSeq) return
          jump()
          this.pendingNav = false
          this.setupSnap()
          jump()
          reveal()
        }, 500)
        return
      }
      this.navR = requestAnimationFrame(tick)
    }
    const start = () => {
      if (seq !== this.navSeq) return
      this.setState(Object.assign({}, patch, { navN: seq }))
      this.navR = requestAnimationFrame(tick)
    }
    if (fadeOut) this.navT0 = setTimeout(start, fadeOut)
    else start()
  }
  this.snapT = setTimeout(this.setupSnap, 300)
  this.updStep = () => {
    const pr = document.querySelector('#project, #gallery, #fnote') || document.getElementById('top')
    const show = !!pr && pr.getBoundingClientRect().top < -window.innerHeight * 0.6
    if (show !== !!this.state.showTop) this.setState({ showTop: show })
    return
    const els = [...document.querySelectorAll('#project [data-step]')]
    if (!els.length) {
      out.textContent = ''
      return
    }
    const mid = window.innerHeight * 0.45
    let cur = 0
    els.forEach((e) => {
      if (e.getBoundingClientRect().top <= mid) cur = Number(e.getAttribute('data-step'))
    })
    const isCase = document.querySelector('#project [data-kind="case"]')
    out.textContent = cur ? (isCase ? 'step ' : 'part ') + cur + ' / ' + els.length : ''
  }
  document.addEventListener('scroll', this.updStep, { passive: true, capture: true })
}

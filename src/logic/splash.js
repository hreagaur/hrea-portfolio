/* Splash: Lili flies from Gloriosa C-137 to Earth (+ the comic).
   Runs once when the page mounts; `this` is the Site component. */
export default function setupSplash() {
  /* ---------- splash: Lili flies from Gloriosa C-137 to Earth, a star flares, and the page opens out of it ---------- */
  this.endSplash = () => {
    if (this.splashDone) return
    this.splashDone = true
    const sp = this.sp || {}
    sp.dead = true
    if (sp.cleanupComic) sp.cleanupComic()
    cancelAnimationFrame(sp.raf)
    cancelAnimationFrame(sp.skyRaf)
    ;(sp.timers || []).forEach(clearTimeout)
    ;(sp.anims || []).forEach((a) => {
      try {
        a.cancel()
      } catch (e) {}
    })
    window.removeEventListener('keydown', this.splashKey)
    window.removeEventListener('resize', this.splashResize)
    const storyOnly = !!(this.state.storyOnly || this.storyWanted)
    this.storyWanted = false
    this.setState({ splash: false, storyOnly: false, comic: false })
    if (!storyOnly)
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (this.enterHome) this.enterHome()
        }),
      )
    else {
      const back = this.storyScroll || []
      requestAnimationFrame(() =>
        back.forEach(([el, y]) => {
          el.scrollTop = y
        }),
      )
    }
  }
  this.skipSplash = () => {
    if (this.sp && this.sp.comicSkip && !this.sp.comicDone) {
      this.sp.comicSkip()
      return
    } /* skipping the story still shows Lili's journey */
    const root = document.getElementById('hn-splash')
    if (!root || !root.animate || this.splashDone) {
      this.endSplash()
      return
    }
    if (this.sp) {
      this.sp.dead = true
      cancelAnimationFrame(this.sp.raf)
    }
    const f = root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' })
    f.onfinish = this.endSplash
  }
  this.openStory = () => {
    if (this.state.splash) return
    this.splashDone = false
    this.splashStarted = false
    const sc = (this.getScroller && this.getScroller()) || []
    this.storyScroll = sc.map((el) => [el, el.scrollTop])
    this.storyWanted = true
    this.setState({ splash: true, comic: true, storyOnly: true })
    /* start as soon as the story screen is on the page (checked every frame, so it doesn't depend on update hooks) */
    let tries = 0
    const go = () => {
      if (this.splashStarted || !this.storyWanted) return
      const root = document.getElementById('hn-splash'),
        comic = document.getElementById('sp-comic')
      if (!root || !comic) {
        if (++tries < 240) requestAnimationFrame(go)
        return
      }
      const first = comic.querySelector('img[src]')
      const start = () => {
        if (!this.splashStarted && this.storyWanted) {
          this.splashStarted = true
          window.addEventListener('keydown', this.splashKey)
          this.runSplash()
        }
      }
      ;(first && first.decode ? first.decode().catch(() => {}) : Promise.resolve()).then(start)
      setTimeout(start, 2500)
    }
    requestAnimationFrame(go)
  }
  this.closeStory = () => {
    const root = document.getElementById('hn-splash')
    if (!root || !root.animate) {
      this.endSplash()
      return
    }
    const f = root.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 420,
      easing: 'ease-in',
      fill: 'forwards',
    })
    f.onfinish = this.endSplash
  }
  this.splashKey = (e) => {
    if (e.key === 'Escape') this.skipSplash()
  }
  this.runSplash = () => {
    const $ = (id) => document.getElementById('sp-' + id),
      root = document.getElementById('hn-splash')
    if (!root) return
    const cv = $('sky'),
      glo = $('glo'),
      earth = $('earth'),
      ship = $('ship'),
      fireArm = $('fireArm'),
      fireBox = $('fireBox'),
      gl = $('gloLabel'),
      el = $('earthLabel'),
      sparkle = $('sparkle'),
      skipB = $('skip')
    if (!root.animate || !cv || !glo || !earth || !ship) {
      this.endSplash()
      return
    }
    const sp = (this.sp = { timers: [], anims: [], dead: false })
    const later = (fn, ms) =>
      sp.timers.push(
        setTimeout(() => {
          if (!sp.dead) fn()
        }, ms),
      )
    const A = (n, k, o) => {
      const a = n.animate(k, Object.assign({ fill: 'both' }, o))
      sp.anims.push(a)
      return a
    }
    window.addEventListener('keydown', this.splashKey)
    root.addEventListener('wheel', (e) => e.preventDefault(), { passive: false })
    root.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false })
    /* sky: grid dots and far galaxies drawn once; twinkling stars each frame */
    const cx = cv.getContext('2d')
    let W = 0,
      H = 0,
      dpr = 1,
      tw = [],
      base = null,
      skyAlpha = 0
    /* the sky is drawn from a fixed seed, so if it ever has to be redrawn (a resize) every star and galaxy lands in the same place */
    let skyW = -1,
      skyH = -1,
      SW = 0,
      SH = 0
    const sizeSky = (force) => {
      const nW = root.clientWidth,
        nH = root.clientHeight
      /* ignore tiny size changes (scrollbars, a phone's address bar sliding away): redrawing for those made the sky jump */
      if (!force && Math.abs(nW - skyW) < 2 && Math.abs(nH - skyH) < 140) return
      skyW = nW
      skyH = nH
      let seed = 20261117
      const rnd = () => {
        seed |= 0
        seed = (seed + 0x6d2b79f5) | 0
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
      }
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = nW
      H = nH
      /* drawn a little taller than the screen, so a phone's address bar sliding away never reveals an edge */
      SW = W
      SH = H + 160
      cv.style.height = SH + 'px'
      cv.width = SW * dpr
      cv.height = SH * dpr
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      base = document.createElement('canvas')
      base.width = SW * dpr
      base.height = SH * dpr
      const n = base.getContext('2d')
      n.setTransform(dpr, 0, 0, dpr, 0, 0)
      n.fillStyle = '#F6F5EF'
      n.globalAlpha = 0.16
      tw = []
      for (let y = 11; y < SH; y += 22)
        for (let x = 11; x < SW; x += 22) {
          if (rnd() < 0.11)
            tw.push({
              x,
              y,
              c:
                rnd() < 0.3 ? ['#F08A6E', '#8FB6F0', '#F2C46D', '#C9A3E8'][Math.floor(rnd() * 4)] : '#F6F5EF',
              ph: rnd() * 6.283,
              sp: 1.6 + rnd() * 3.2,
              big: rnd() < 0.35,
            })
          else {
            n.beginPath()
            n.arc(x, y, 1.1, 0, Math.PI * 2)
            n.fill()
          }
        }
      const keep = [glo, earth, gl, el, skipB].map((e0) => {
        const r = e0.getBoundingClientRect(),
          m = e0 === earth ? r.width * 0.3 : 24
        return { l: r.left - m, t: r.top - m, r: r.right + m, b: r.bottom + m }
      })
      const placed = [],
        small = W <= 680
      const spot = (rad) => {
        for (let i = 0; i < 160; i++) {
          const x = rnd() * W,
            y = rnd() * H
          if (
            x - rad > 8 &&
            y - rad > 8 &&
            x + rad < W - 8 &&
            y + rad < H - 8 &&
            !keep.some((k) => x + rad > k.l && x - rad < k.r && y + rad > k.t && y - rad < k.b) &&
            !placed.some((q) => Math.hypot(q.x - x, q.y - y) < q.rad + rad + 40)
          ) {
            placed.push({ x, y, rad })
            return { x, y }
          }
        }
        return null
      }
      const galaxy = (rad, tint) => {
        const p = spot(rad)
        if (!p) return
        const tilt = rnd() * Math.PI,
          sq = 0.38 + rnd() * 0.2,
          cnt = small ? 220 : 340
        for (let i = 0; i < cnt; i++) {
          const t = rnd(),
            a = t * Math.PI * 3.2 + (i % 2) * Math.PI + (rnd() - 0.5) * 0.5,
            rr = Math.pow(t, 0.8) * rad,
            lx = Math.cos(a) * rr,
            ly = Math.sin(a) * rr * sq,
            z = t < 0.15 ? 1.6 : 1.1
          n.globalAlpha = (1 - t) * 0.45 + 0.05
          n.fillStyle = rnd() < 0.3 ? tint : '#F6F5EF'
          n.fillRect(
            p.x + lx * Math.cos(tilt) - ly * Math.sin(tilt),
            p.y + lx * Math.sin(tilt) + ly * Math.cos(tilt),
            z,
            z,
          )
        }
        n.globalAlpha = 0.5
        n.fillStyle = '#F6F5EF'
        n.beginPath()
        n.arc(p.x, p.y, 2.2, 0, Math.PI * 2)
        n.fill()
      }
      galaxy(small ? 34 : 58, '#C9A3E8')
      galaxy(small ? 22 : 38, '#8FB6F0')
      if (!small) galaxy(26, '#F08A6E')
    }
    const sky = (now) => {
      if (sp.dead) return
      cx.clearRect(0, 0, SW, SH)
      cx.globalAlpha = skyAlpha
      cx.drawImage(base, 0, 0, SW, SH)
      for (const d of tw) {
        const s = (Math.sin((now / 1000) * d.sp + d.ph) + 1) / 2
        cx.globalAlpha = (0.2 + s * 0.75) * skyAlpha
        cx.fillStyle = d.c
        cx.beginPath()
        cx.arc(d.x, d.y, d.big ? 1.2 + s * 1.3 : 1.2, 0, Math.PI * 2)
        cx.fill()
        if (d.big && s > 0.7) {
          cx.globalAlpha = (s - 0.7) * 2 * skyAlpha
          cx.fillRect(d.x - 4, d.y - 0.5, 8, 1)
          cx.fillRect(d.x - 0.5, d.y - 4, 1, 8)
        }
      }
      cx.globalAlpha = 1
      sp.skyRaf = requestAnimationFrame(sky)
    }
    sizeSky(true)
    sp.skyRaf = requestAnimationFrame(sky)
    this.splashResize = () => {
      if (sp.dead) return
      W = root.clientWidth
      H = root.clientHeight
      if (sp.rebuild) sp.rebuild()
      clearTimeout(sp.rz)
      sp.rz = setTimeout(() => {
        if (!sp.dead) sizeSky()
      }, 200)
    }
    window.addEventListener('resize', this.splashResize)
    /* flight path */
    const bez = (p0, p1, p2, p3, t) => {
      const u = 1 - t
      return {
        x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
        y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
      }
    }
    const ss = (t) => t * t * (3 - 2 * t),
      sineIO = (t) => (1 - Math.cos(Math.PI * t)) / 2
    const seg = (pts) => {
      let L = 0
      pts[0].d = 0
      for (let i = 1; i < pts.length; i++) {
        L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
        pts[i].d = L
      }
      return { pts, L }
    }
    const walk = (S, f) => {
      const target = Math.max(0, Math.min(1, f)) * S.L,
        a = S.pts
      let lo = 0,
        hi = a.length - 1
      while (hi - lo > 1) {
        const m = (lo + hi) >> 1
        if (a[m].d < target) lo = m
        else hi = m
      }
      const p = a[lo],
        q = a[hi],
        k = q.d > p.d ? (target - p.d) / (q.d - p.d) : 0
      return {
        x: p.x + (q.x - p.x) * k,
        y: p.y + (q.y - p.y) * k,
        s: p.s + (q.s - p.s) * k,
        back: k < 0.5 ? p.back : q.back,
        hx: q.x - p.x,
        hy: q.y - p.y,
      }
    }
    const TA = 1800,
      HOVER = 350,
      TB = 1150,
      LAND = 250 /* shortened so visitors reach the work in about 5 seconds */
    let small = W <= 680,
      P = null
    /* the path is measured from where the planets really are, and re-measured whenever the screen changes size
   (phones resize the page when the address bar moves), so Lili never flies to a stale spot */
    const build = () => {
      small = W <= 680
      const g = glo.getBoundingClientRect(),
        e = earth.getBoundingClientRect(),
        lr = el.getBoundingClientRect()
      const uw = ship.offsetWidth,
        uh = ship.offsetHeight || uw * 0.76
      const gc = { x: g.left + g.width * 0.55, y: g.top + g.height * 0.545 },
        rx = g.width * 0.56,
        ry = g.width * 0.17
      const land = { x: e.left + e.width * 0.47, y: e.top + e.height * 0.48 }
      const front = { x: W * 0.5, y: small ? (lr.bottom + g.top) / 2 : H * 0.44 },
        BIG = small ? Math.min(2.9, (W * 0.62) / uw) : 2.5 /* phone: she comes right up to the glass */
      const pa = []
      for (let i = 0; i <= 160; i++) {
        const th = Math.PI * 1.5 - Math.PI * (i / 160),
          sn = Math.sin(th)
        pa.push({ x: gc.x + Math.cos(th) * rx, y: gc.y + sn * ry, s: 0.86 + 0.14 * sn, back: sn < 0 })
      }
      const ex = { x: gc.x, y: gc.y + ry },
        D = Math.hypot(front.x - ex.x, front.y - ex.y)
      for (let i = 1; i <= 140; i++) {
        const t = i / 140,
          p = bez(
            ex,
            { x: ex.x + D * 0.45, y: ex.y + D * 0.05 },
            { x: front.x - D * 0.35, y: front.y + D * 0.12 },
            front,
            t,
          )
        pa.push({ x: p.x, y: p.y, s: 1 + (BIG - 1) * ss(t), back: false })
      }
      /* phone: a gentle curve that stays inside the screen; desktop: a wider swoop */
      const pb = [],
        c1 = small
          ? { x: Math.min(W - uw * 0.6, front.x + W * 0.18), y: front.y - 10 }
          : { x: front.x + (land.x - front.x) * 0.45, y: front.y - 6 }
      const c2 = small
        ? { x: Math.min(W - uw * 0.6, land.x + W * 0.2), y: land.y + (front.y - land.y) * 0.35 }
        : { x: land.x - (land.x - front.x) * 0.25, y: land.y - Math.max(60, H * 0.1) }
      for (let i = 0; i <= 160; i++) {
        const t = i / 160,
          p = bez(front, c1, c2, land, t)
        pb.push({ x: p.x, y: p.y, s: BIG + (0.42 - BIG) * ss(t), back: false })
      }
      const fw = uw * 1.65
      fireBox.style.width = fw + 'px'
      fireBox.style.left = -0.955 * fw + 'px'
      fireBox.style.top = -0.48 * fw * 0.6 + 'px'
      P = { SA: seg(pa), SB: seg(pb), uw, uh }
    }
    build()
    sp.rebuild = build
    const TOTAL = TA + HOVER + TB + LAND
    const pose = (ms) => {
      let p, th
      if (ms < TA) {
        const f = ms / TA
        p = walk(P.SA, sineIO(f))
        th = 0.3 + 0.7 * Math.sin(Math.PI * f)
      } else if (ms < TA + HOVER) {
        const f = (ms - TA) / HOVER
        p = walk(P.SA, 1)
        p.y += Math.sin(f * Math.PI * 2) * 6
        p.hx = 1
        p.hy = 0
        th = 0.3
      } else if (ms < TA + HOVER + TB) {
        const f = (ms - TA - HOVER) / TB
        p = walk(P.SB, sineIO(f))
        th = f < 0.5 ? 0.3 + 0.7 * Math.sin(Math.PI * f) : Math.sin(Math.PI * f)
      } else {
        const f = Math.min(1, (ms - TA - HOVER - TB) / LAND)
        p = walk(P.SB, 1)
        p.s *= 1 + 0.12 * Math.sin(Math.PI * f)
        p.hx = p.hy = 0
        th = 0
      }
      p.thrust = th
      return p
    }
    let heading = 180,
      lastT = 0
    const place = (p, now, el0, arm0, box0) => {
      const sh = el0 || ship,
        fa = arm0 || fireArm,
        fb = box0 || fireBox
      if (Math.abs(p.hx) + Math.abs(p.hy) > 0.001) {
        let dd = (Math.atan2(p.hy, p.hx) * 180) / Math.PI - heading
        while (dd > 180) dd -= 360
        while (dd < -180) dd += 360
        heading += dd * (now ? 1 - Math.exp(-Math.min(64, now - lastT) / 90) : 1)
      }
      lastT = now || 0
      const bank = Math.cos((heading * Math.PI) / 180) * 6
      sh.style.transform =
        'translate(' +
        (p.x - P.uw / 2).toFixed(1) +
        'px,' +
        (p.y - P.uh / 2).toFixed(1) +
        'px) rotate(' +
        bank.toFixed(1) +
        'deg) scale(' +
        p.s.toFixed(3) +
        ')'
      sh.classList.toggle('behind', !!p.back)
      fa.style.transform = 'rotate(' + (heading - bank).toFixed(1) + 'deg)'
      fb.style.transform = 'scale(' + (0.25 + 0.75 * p.thrust).toFixed(3) + ')'
      fb.style.opacity = Math.min(1, p.thrust * 1.6).toFixed(2)
    }
    /* the star that opens the page */
    const reveal = () => {
      const keep = [glo, earth, gl, el, skipB].map((e0) => {
        const r = e0.getBoundingClientRect(),
          m = e0 === earth ? r.width * 0.3 : 30
        return { l: r.left - m, t: r.top - m, r: r.right + m, b: r.bottom + m }
      })
      const want = small ? { x: W * 0.8, y: H * 0.5 } : { x: W * 0.5, y: H * 0.18 }
      let st = want,
        bd = 1e9
      for (let y = 11; y < H; y += 22)
        for (let x = 11; x < W; x += 22) {
          if (
            x < 40 ||
            y < 40 ||
            x > W - 40 ||
            y > H - 40 ||
            keep.some((k) => x > k.l && x < k.r && y > k.t && y < k.b)
          )
            continue
          const dd = Math.hypot(x - want.x, y - want.y)
          if (dd < bd) {
            bd = dd
            st = { x, y }
          }
        }
      const R = Math.hypot(Math.max(st.x, W - st.x), Math.max(st.y, H - st.y)) + 30
      sparkle.style.left = st.x + 'px'
      sparkle.style.top = st.y + 'px'
      A(
        sparkle,
        [
          { opacity: 0, transform: 'scale(.1) rotate(0deg)' },
          { opacity: 1, transform: 'scale(.55) rotate(20deg)', offset: 0.35 },
          { opacity: 0.85, transform: 'scale(.4) rotate(30deg)', offset: 0.55 },
          { opacity: 1, transform: 'scale(1.15) rotate(45deg)' },
        ],
        { duration: 750, easing: 'ease-out' },
      )
      later(() => {
        const t0 = performance.now(),
          DUR = 750,
          ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
        const step = (now) => {
          if (sp.dead) return
          const f = Math.min(1, (now - t0) / DUR),
            r = ease(f) * R
          const m =
            'radial-gradient(circle at ' +
            st.x +
            'px ' +
            st.y +
            'px, transparent ' +
            r.toFixed(1) +
            'px, #000 ' +
            (r + 1).toFixed(1) +
            'px)'
          root.style.webkitMaskImage = m
          root.style.maskImage = m
          if (f < 1) sp.raf = requestAnimationFrame(step)
          else this.endSplash()
        }
        sp.raf = requestAnimationFrame(step)
      }, 450)
    }
    /* images arrive one at a time in the background, in the order they are needed: comic panels 2-6, then the journey.
   Nothing ever waits for them, so the comic keeps its timing even on a slow connection. */
    const loadImg = (img) =>
      new Promise((res) => {
        if (!img) {
          res()
          return
        }
        if (!img.getAttribute('src') && img.dataset.src) {
          if (img.dataset.srcset) img.setAttribute('srcset', img.dataset.srcset)
          img.setAttribute('src', img.dataset.src)
        }
        if (img.complete && img.naturalWidth) {
          res()
          return
        }
        img.addEventListener('load', () => res(), { once: true })
        img.addEventListener('error', () => res(), { once: true })
      })
    const comicEl = document.getElementById('sp-comic')
    const journeyImgs = [
      glo,
      earth.querySelector('.sp-e'),
      earth.querySelector('.sp-m'),
      document.getElementById('sp-ufo'),
      document.getElementById('sp-fire'),
    ]
    const queue = [
      ...(comicEl ? [...comicEl.querySelectorAll('.cp-panel img')].slice(1) : []),
      ...journeyImgs,
    ]
    if (!comicEl && skipB) skipB.style.display = 'none' /* returning visitors: the journey only, no skip */
    ;(async () => {
      for (const im of queue) {
        if (sp.dead) return
        await loadImg(im)
      }
    })()
    sp.loadImg = loadImg
    /* run it: the comic first (if it is there), then the journey */
    const startJourney = () => {
      if (sp.dead) return
      if (sp.rebuild) sp.rebuild()
      if (skipB) skipB.style.display = 'none' /* the journey is the loading screen: no skip */
      window.removeEventListener('keydown', this.splashKey)
      const t0 = performance.now(),
        go = 600
      const fade = (now) => {
        if (sp.dead) return
        skyAlpha = Math.max(skyAlpha, Math.min(1, (now - t0) / 800))
        if (skyAlpha < 1) requestAnimationFrame(fade)
      }
      requestAnimationFrame(fade)
      const ez = 'cubic-bezier(.2,.7,.2,1)'
      A(
        glo,
        [
          { opacity: 0, transform: 'translateY(26px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 600, delay: 100, easing: ez },
      )
      A(
        gl,
        [
          { opacity: 0, transform: 'translateY(26px) rotate(-4deg)' },
          { opacity: 1, transform: 'rotate(-4deg)' },
        ],
        { duration: 600, delay: 100, easing: ez },
      )
      A(
        earth,
        [
          { opacity: 0, transform: 'scale(.92)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 600, delay: 220, easing: ez },
      )
      A(
        el,
        [
          { opacity: 0, transform: 'scale(.92) rotate(3deg)' },
          { opacity: 1, transform: 'rotate(3deg)' },
        ],
        { duration: 600, delay: 220, easing: ez },
      )
      place(pose(0), 0)
      A(ship, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: go, easing: 'ease-out' })
      const tick = (now) => {
        if (sp.dead) return
        const ms = now - t0 - go
        if (ms >= 0) {
          const t = Math.min(TOTAL, ms)
          place(pose(t), now)
          if (t >= TOTAL) {
            later(reveal, 120)
            return
          }
        }
        sp.raf = requestAnimationFrame(tick)
      }
      sp.raf = requestAnimationFrame(tick)
    }
    /* ---------- the comic: six panels in order, each with one handwritten line ---------- */
    const comic = document.getElementById('sp-comic')
    const runComic = (done) => {
      const panels = [...comic.querySelectorAll('.cp-panel')],
        tags = [...comic.querySelectorAll('.cp-tag')],
        caps = [...comic.querySelectorAll('.cp-cap')],
        dots = [...comic.querySelectorAll('.cp-dots span')],
        hint = comic.querySelector('.cp-hint'),
        page = comic.querySelector('.cp-page')
      const N = panels.length,
        DUR = [4300, 4000, 3800, 4300, 4000, 4600],
        TEXT = [...tags.map((t) => t.textContent.trim()), ...caps.map((c) => c.textContent.trim())]
      let cur = -1,
        timer = 0,
        busy = false,
        focusI = -1
      const an = (el, k, o) => {
        const a = el.animate(k, o)
        sp.anims.push(a)
        return a
      }
      const wait = (fn, ms) => {
        const t = setTimeout(() => {
          if (!sp.dead) fn()
        }, ms)
        sp.timers.push(t)
        return t
      }
      const t0 = performance.now(),
        sf = (now) => {
          if (sp.dead) return
          skyAlpha = Math.min(1, (now - t0) / 700)
          if (skyAlpha < 1) requestAnimationFrame(sf)
        }
      requestAnimationFrame(sf)
      /* desktop: each panel appears big with its line in the empty space beside it, then settles into its place on the page.
     phones and portrait tablets: one picture at a time with a gentle zoom, its line underneath */
      const desk = () =>
        window.innerWidth > 1024 && window.innerWidth > window.innerHeight * 1.15 && window.innerHeight > 560
      const fBox = document.createElement('div')
      fBox.className = 'cp-fbox'
      const fImg = document.createElement('img')
      fImg.alt = ''
      fBox.appendChild(fImg)
      const fCap = document.createElement('div')
      fCap.className = 'cp-fcap'
      const fTxt = document.createElement('span')
      fCap.appendChild(fTxt)
      ;[fBox, fCap].forEach((e) => {
        e.style.display = 'none'
        document.body.appendChild(e)
      })
      sp.cleanupComic = () => {
        fBox.remove()
        fCap.remove()
      }
      /* how each line arrives matches the moment: calm, curious, excited, determined, a little sad, off we go */
      const MOODS = [
        [
          [
            { opacity: 0, transform: 'translateY(16px) rotate(-2deg)' },
            { opacity: 1, transform: 'rotate(-2deg)' },
          ],
          900,
          'cubic-bezier(.2,.7,.2,1)',
        ],
        [
          [
            { opacity: 0, transform: 'rotate(8deg) scale(.9)' },
            { opacity: 1, transform: 'rotate(-3deg) scale(1.02)', offset: 0.7 },
            { opacity: 1, transform: 'rotate(-1deg)' },
          ],
          700,
          'ease-out',
        ],
        [
          [
            { opacity: 0, transform: 'scale(.3) rotate(-8deg)' },
            { opacity: 1, transform: 'scale(1.22) rotate(4deg)', offset: 0.45 },
            { opacity: 1, transform: 'scale(.94) rotate(-3deg)', offset: 0.7 },
            { opacity: 1, transform: 'scale(1.04) rotate(2deg)', offset: 0.85 },
            { opacity: 1, transform: 'scale(1) rotate(-2deg)' },
          ],
          750,
          'ease-out',
        ],
        [
          [
            { opacity: 0, transform: 'translateX(-40px) rotate(-1deg)' },
            { opacity: 1, transform: 'translateX(4px) rotate(-1deg)', offset: 0.8 },
            { opacity: 1, transform: 'rotate(-1deg)' },
          ],
          450,
          'cubic-bezier(.2,.9,.3,1)',
        ],
        [
          [
            { opacity: 0, transform: 'translateY(-10px) rotate(1deg)' },
            { opacity: 1, transform: 'rotate(1deg)' },
          ],
          1300,
          'ease-out',
        ],
        [
          [
            { opacity: 0, transform: 'translateY(40px) scale(.9) rotate(-2deg)' },
            { opacity: 1, transform: 'translateY(-8px) scale(1.05) rotate(-2deg)', offset: 0.7 },
            { opacity: 1, transform: 'rotate(-2deg)' },
          ],
          700,
          'cubic-bezier(.2,.8,.3,1)',
        ],
      ]
      const place = (r) =>
        Object.assign(fBox.style, {
          left: r.left + 'px',
          top: r.top + 'px',
          width: r.width + 'px',
          height: r.height + 'px',
        })
      const bigRect = () => {
        const W = window.innerWidth,
          H = window.innerHeight,
          w = Math.min(W * 0.72, (H - 260) * 2.357),
          h = w / 2.357
        return { left: (W - w) / 2, top: Math.max(84, (H - h - 110) / 2), width: w, height: h }
      }
      const say = (i, delay) => {
        fTxt.textContent = TEXT[i].replace(/-/g, '\u2011')
        fTxt.getAnimations().forEach((x) => x.cancel())
        const m = MOODS[i]
        an(fTxt, m[0], { duration: m[1], delay, easing: m[2], fill: 'both' })
      }
      /* the big view picks the file for ITS size (not the small panel's), so it is never blurry on sharp screens */
      const srcOf = (img, cssW) => {
        const set = (img.getAttribute('srcset') || img.dataset.srcset || '')
          .split(',')
          .map((x) => x.trim().split(/\s+/))
          .filter((x) => x[0])
          .map((x) => ({ u: x[0], w: parseInt(x[1], 10) || 0 }))
          .sort((a, b) => a.w - b.w)
        if (cssW && set.length) {
          const need = cssW * Math.min(window.devicePixelRatio || 1, 3)
          const pick = set.find((x) => x.w >= need) || set[set.length - 1]
          return pick.u
        }
        return img.currentSrc || img.getAttribute('src') || img.dataset.src
      }
      /* the picture is decoded before it is shown, so decoding never steals frames from the animation */
      const ready = (src) => {
        fImg.src = src
        return Promise.race([
          fImg.decode ? fImg.decode().catch(() => {}) : Promise.resolve(),
          new Promise((r) => setTimeout(r, 1500)),
        ])
      }
      const focus = (i) => {
        const img = panels[i].querySelector('img')
        fImg.style.objectPosition = getComputedStyle(img).objectPosition
        const r = bigRect()
        place(r)
        fBox.style.transform = ''
        fBox.style.clipPath = ''
        fBox.style.opacity = '0'
        fBox.style.display = 'block'
        focusI = i
        ready(srcOf(img, r.width)).then(() => {
          if (sp.dead || focusI !== i) return
          fBox.style.opacity = ''
          an(
            fBox,
            [
              { opacity: 0, transform: 'scale(.94)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 450, easing: 'cubic-bezier(.2,.8,.3,1)' },
          )
          Object.assign(fCap.style, {
            display: 'flex',
            left: r.left + 'px',
            width: r.width + 'px',
            top: r.top + r.height + 26 + 'px',
            transform: 'none',
          })
          say(i, 280)
        })
      }
      /* settling into the page moves and scales the picture on the GPU and trims it to the panel's crop,
     instead of resizing it every frame, which is what made it stutter */
      /* settling: the whole framed picture glides and shrinks into its place (GPU only), keeping its ivory frame the whole way;
     the page's own panel fades in underneath as it lands, so the frame never vanishes and reappears */
      const settle = (i, then) => {
        busy = true
        const B = fBox.getBoundingClientRect(),
          C = panels[i].parentElement.getBoundingClientRect()
        const s = C.width / B.width
        const tx = C.left - B.left,
          ty = C.top + (C.height - B.height * s) / 2 - B.top
        fBox.style.transformOrigin = '0 0'
        fBox.style.clipPath = ''
        an(fTxt, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' })
        const D = 620
        const a = an(
          fBox,
          [
            { transform: 'translate(0px, 0px) scale(1)' },
            {
              transform:
                'translate(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px) scale(' + s.toFixed(4) + ')',
            },
          ],
          { duration: D, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' },
        )
        /* timed on the clock (linear), so the panel underneath is fully in before the moving copy fades */
        an(
          panels[i],
          [{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1, offset: 0.85 }, { opacity: 1 }],
          { duration: D, easing: 'linear', fill: 'forwards' },
        )
        an(fBox, [{ opacity: 1 }, { opacity: 1, offset: 0.86 }, { opacity: 0 }], {
          duration: D,
          easing: 'linear',
          fill: 'forwards',
        })
        a.onfinish = () => {
          if (sp.dead) return
          panels[i].style.opacity = 1
          fBox.style.display = 'none'
          fCap.style.display = 'none'
          a.cancel()
          fBox.style.transformOrigin = ''
          focusI = -1
          busy = false
          if (then) then()
        }
      }
      const single = (i) => {
        page.style.display = 'none'
        comic.style.justifyContent = 'flex-end'
        tags.forEach((t) => {
          t.style.display = 'none'
        })
        const img = panels[i].querySelector('img'),
          W = window.innerWidth,
          H = window.innerHeight
        /* the progress dashes and hint sit at the bottom; the picture and its line always fit in the space above them */
        const dotsEl = comic.querySelector('.cp-dots'),
          floor = (dotsEl ? dotsEl.getBoundingClientRect().top : H - 60) - 16,
          capH = 64,
          gap = 18,
          ceil = 76
        const avail = Math.max(120, floor - ceil - capH - gap)
        let w = Math.min(W * 0.94, 900),
          h = w / 1.5
        if (h > avail) {
          h = avail
          w = h * 1.5
        }
        const left = (W - w) / 2,
          top = ceil + Math.max(0, (floor - ceil - (h + gap + capH)) / 2)
        const swap = () =>
          ready(srcOf(img, w)).then(() => {
            if (sp.dead) return
            fBox.style.opacity = ''
            fImg.style.objectPosition = getComputedStyle(img).objectPosition
            place({ left, top, width: w, height: h })
            fBox.style.display = 'block'
            Object.assign(fCap.style, {
              display: 'flex',
              left: W * 0.04 + 'px',
              width: W * 0.92 + 'px',
              top: top + h + 18 + 'px',
              transform: 'none',
            })
            an(fBox, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' })
            say(i, 200)
          })
        if (fBox.style.display === 'block') {
          const out = an(fBox, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' })
          an(fTxt, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' })
          out.onfinish = () => {
            fBox.style.opacity = '0'
            out.cancel()
            if (!sp.dead) swap()
          }
        } else swap()
      }
      const dim = (on) => {
        an(page, [{ opacity: getComputedStyle(page).opacity }, { opacity: on ? 0.4 : 1 }], {
          duration: 400,
          fill: 'forwards',
        })
      }
      /* simple and calm: one big picture at a time (fade out, fade in); at the end the whole comic page appears once */
      const END = 'She landed in Mangaluru… and moved into Hrea’s head.'
      const fadeOutBig = (then) => {
        if (fBox.style.display !== 'block') {
          if (then) then()
          return
        }
        busy = true
        an(fTxt, [{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' })
        const a = an(fBox, [{ opacity: 1 }, { opacity: 0 }], {
          duration: 260,
          easing: 'ease-in',
          fill: 'forwards',
        })
        a.onfinish = () => {
          if (sp.dead) return
          fBox.style.display = 'none'
          fCap.style.display = 'none'
          a.cancel()
          focusI = -1
          busy = false
          if (then) then()
        }
      }
      const finale = () => {
        /* the full page, panel by panel, with one closing line under it */
        page.style.visibility = ''
        page.style.display = ''
        ;[comic.querySelector('.cp-dots'), hint].forEach((e) => {
          if (e)
            an(e, [{ opacity: getComputedStyle(e).opacity }, { opacity: 0 }], {
              duration: 250,
              fill: 'forwards',
            })
        })
        an(page, [{ opacity: getComputedStyle(page).opacity }, { opacity: 1 }], {
          duration: 400,
          fill: 'forwards',
        })
        panels.forEach((pn, k) => {
          loadImg(pn.querySelector('img'))
          an(
            pn,
            [
              { opacity: 0, transform: 'scale(.97)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 420, delay: 80 * k, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' },
          )
        })
        const pr = page.getBoundingClientRect()
        fTxt.textContent = END
        Object.assign(fCap.style, {
          display: 'flex',
          left: pr.left + 'px',
          width: pr.width + 'px',
          top: pr.bottom + 22 + 'px',
          transform: 'none',
        })
        fTxt.getAnimations().forEach((x) => x.cancel())
        an(
          fTxt,
          [
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 600, delay: 600, easing: 'ease-out', fill: 'both' },
        )
        timer = wait(finish, 3400)
      }
      const show = (i) => {
        clearTimeout(timer)
        if (busy || sp.comicDone) return
        if (i >= N) {
          dots.forEach((d) => {
            d.dataset.on = '1'
          })
          if (desk()) {
            fadeOutBig(finale)
            return
          }
          /* phones: the last picture stays and the closing line takes over the caption */
          fTxt.getAnimations().forEach((x) => x.cancel())
          fTxt.textContent = END
          an(fTxt, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-out', fill: 'both' })
          timer = wait(finish, 3000)
          return
        }
        cur = i
        loadImg(panels[i].querySelector('img'))
        dots.forEach((d, k) => {
          d.dataset.on = k <= i ? '1' : '0'
        })
        if (i > 0 && hint) hint.style.opacity = '0'
        if (desk()) {
          tags.forEach((t) => {
            t.style.display = 'none'
          })
          if (i === 0) {
            page.style.visibility = 'hidden'
          }
          fadeOutBig(() => {
            focus(i)
            timer = wait(() => show(i + 1), DUR[i])
          })
          return
        }
        single(i)
        timer = wait(() => show(i + 1), DUR[i])
      }
      const next = () => {
        if (!busy && cur < N) show(cur + 1)
      }
      const finish = () => {
        if (sp.comicDone) return
        sp.comicDone = true
        clearTimeout(timer)
        try {
          localStorage.setItem('hn-comic-seen', String(Date.now()))
        } catch (e) {} /* next visits go straight to the journey */
        if (skipB) skipB.style.display = 'none'
        comic.removeEventListener('click', next)
        window.removeEventListener('keydown', key)
        ;[fBox, fCap].forEach((e) => {
          if (e.style.display !== 'none')
            an(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'forwards' })
        })
        const out = an(comic, [{ opacity: 1 }, { opacity: 0 }], {
          duration: 600,
          easing: 'ease-in',
          fill: 'forwards',
        })
        /* give the journey's pictures up to 2.5s if a slow connection still needs them; usually they are long done */
        out.onfinish = () => {
          if (sp.dead) return
          comic.hidden = true
          sp.cleanupComic()
          Promise.race([Promise.all(journeyImgs.map(loadImg)), new Promise((r) => setTimeout(r, 2500))]).then(
            done,
          )
        }
      }
      const key = (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          next()
        }
      }
      comic.addEventListener('click', next)
      window.addEventListener('keydown', key)
      sp.comicSkip = finish
      show(0)
    }
    if (comic) runComic(this.state.storyOnly || this.storyWanted ? () => this.closeStory() : startJourney)
    else
      Promise.race([Promise.all(journeyImgs.map(loadImg)), new Promise((r) => setTimeout(r, 2500))]).then(
        startJourney,
      )
  }
  if (!this.state.splash) setTimeout(() => this.guideStart && this.guideStart(), 600)
  if (this.state.splash) {
    const imgs = [
      ...document.querySelectorAll('#hn-splash img[src]'),
    ] /* only comic panel 1 has a src at first */
    const start = () => {
      if (!this.splashStarted) {
        this.splashStarted = true
        this.runSplash()
      }
    }
    Promise.all(imgs.map((im) => (im.decode ? im.decode().catch(() => {}) : null))).then(start)
    setTimeout(
      start,
      3000,
    ) /* images now load as separate files; give them a moment, but never wait forever */
  }
}

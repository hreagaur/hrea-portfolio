/* About me scene: places your chibi, the pinned notes and the stars around the art panel.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupAboutScene() {
  /* lays out the desktop scene: plant at the panel's left, resume at its right, floor line across the panel */
  /* top band of the panel: your two notes side by side on the left (small), the resume note on the right (big);
   your scene sits below the band; stars are scattered in the free space around everything */
  this.placeTop = (art) => {
    const h = art.querySelector('.hsc'),
      me = art.querySelector('.hsc-note-me'),
      li = art.querySelector('.hsc-note-lili'),
      res = h && h.querySelector('.hsc-res')
    if (!h || !me || !li || !res) return
    /* side-by-side layout only when the panel is landscape-ish; a tall narrow panel (small laptop window) uses the top band like a tablet */
    const A0 = art.getBoundingClientRect(),
      wide = window.innerWidth > 900 && A0.width >= A0.height * 0.85,
      pad = window.innerWidth <= 680 ? 20 : 32,
      top = 16
    art.classList.toggle('hsc-band', !wide)
    const hairBox = () => {
      const r = h.querySelector('.hsc-head').getBoundingClientRect()
      return {
        left: r.left + r.width * 0.05,
        right: r.left + r.width * 0.62,
        top: r.top + r.height * 0.1,
        bottom: r.bottom,
      }
    }
    let A, H, rw, rh, nh
    const place = () => {
      A = art.getBoundingClientRect()
      H = h.getBoundingClientRect()
      const hb = hairBox(),
        cw = A.width - pad * 2
      if (wide) {
        /* laptops: notes in the free space left of your hair, resume in the free space right of it; you keep your full size */
        /* a normal-sized resume note, about the same size as your two notes together, not a poster */
        rw = Math.round(Math.max(66, Math.min(104, cw * 0.2, A.right - pad - (hb.right + 14))))
        nh = Math.round(
          Math.max(40, Math.min(100, (rw / 0.806) * 0.6, (hb.left - 12 - (A.left + pad) - 12) / 1.672)),
        )
      } else {
        /* phones/tablets: a band across the top, your scene sits below it */
        /* on short phones the band stays low so your scene keeps a good size */
        /* the resume note is the big one; your two notes are clearly smaller (about 60% of its height) */
        rw = Math.round(Math.max(72, Math.min(160, cw * 0.36, A.height * 0.24 * 0.806)))
        nh = Math.round(Math.max(44, Math.min(96, (rw / 0.806) * 0.6, (cw - rw - 40) / 1.672)))
      }
      rh = Math.round(rw / 0.806)
      me.dataset.on = li.dataset.on = 'true'
      /* laptops: your two notes sit a little lower than the resume, beside your hair */
      const nTop = wide ? top + Math.round(A.height * 0.08) : Math.max(top, top + rh - nh)
      Object.assign(me.style, {
        left: pad + 'px',
        top: nTop + 'px',
        height: nh + 'px',
        width: Math.round(nh * 0.894) + 'px',
      })
      Object.assign(li.style, {
        left: Math.round(pad + nh * 0.894 + 12) + 'px',
        top: Math.round(nTop + nh * 0.06) + 'px',
        height: nh + 'px',
        width: Math.round(nh * 0.778) + 'px',
      })
      Object.assign(res.style, {
        left: Math.round(A.right - pad - rw - H.left) + 'px',
        top: Math.round(A.top + top - H.top) + 'px',
        width: rw + 'px',
        height: rh + 'px',
      })
    }
    if (wide) {
      art.style.setProperty('--band', '0px')
      place()
    } else {
      let band = top + 16
      art.style.setProperty('--band', band + 'px')
      place()
      band = top + Math.max(rh, nh) + 16
      for (let k = 0; k < 4; k++) {
        art.style.setProperty('--band', band + 'px')
        place()
        const hb = hairBox()
        const low =
          Math.max(
            me.getBoundingClientRect().bottom,
            li.getBoundingClientRect().bottom,
            res.getBoundingClientRect().bottom,
          ) + 10
        if (hb.top >= low) break
        band += Math.ceil(low - hb.top)
      }
      /* tighten: no wasted gap between the notes/resume and the top of your hair */
      for (let k = 0; k < 3; k++) {
        const hb = hairBox()
        const low =
          Math.max(
            me.getBoundingClientRect().bottom,
            li.getBoundingClientRect().bottom,
            res.getBoundingClientRect().bottom,
          ) + 10
        const slack = Math.floor(hb.top - low)
        if (slack <= 2) break
        band = Math.max(top + 16, band - slack)
        art.style.setProperty('--band', band + 'px')
        place()
      }
      /* if you are narrower than the space (width-limited), bring the notes and resume down so they sit just above your hair, not stranded at the top */
      {
        const hb = hairBox()
        const low = Math.max(
          me.getBoundingClientRect().bottom,
          li.getBoundingClientRect().bottom,
          res.getBoundingClientRect().bottom,
        )
        const shift = Math.floor(hb.top - 16 - low)
        if (shift > 4)
          [me, li, res].forEach((el) => {
            el.style.top = parseFloat(el.style.top) + shift + 'px'
          })
      }
      /* floor line under you, across the panel */
      const fl = art.querySelector('.hsc-floor2'),
        H2 = h.getBoundingClientRect(),
        A2 = art.getBoundingClientRect()
      if (fl) {
        const k2 = (0.976916 * H2.width) / 1058
        Object.assign(fl.style, {
          left: pad + 'px',
          width: Math.round(A2.width - pad * 2) + 'px',
          top: Math.round(H2.top - A2.top + H2.height * 0.075655 + 1100 * k2) + 'px',
        })
      }
    }
    const cw = A.width - pad * 2
    /* stars: preset spots, kept only where they touch nothing */
    const stars = [...art.querySelectorAll('.hn-star')],
      spots = [
        [0.06, 0.5, 16],
        [0.16, 0.63, 12],
        [0.07, 0.8, 18],
        [0.93, 0.55, 15],
        [0.86, 0.69, 12],
        [0.95, 0.82, 17],
        [0.5, 0.95, 12],
        [0.27, 0.9, 14],
        [0.74, 0.92, 13],
        [0.13, 0.97, 11],
        [0.9, 0.97, 12],
        [0.3, 0.72, 11],
        [0.7, 0.76, 12],
        [0.55, 0.04, 13],
        [0.03, 0.3, 12],
        [0.12, 0.42, 9],
        [0.22, 0.52, 13],
        [0.04, 0.66, 10],
        [0.2, 0.78, 9],
        [0.34, 0.86, 12],
        [0.42, 0.6, 10],
        [0.58, 0.64, 9],
        [0.62, 0.86, 13],
        [0.8, 0.6, 10],
        [0.97, 0.4, 12],
        [0.88, 0.42, 9],
        [0.98, 0.68, 11],
        [0.8, 0.84, 12],
        [0.45, 0.12, 10],
        [0.66, 0.14, 12],
        [0.36, 0.2, 9],
        [0.12, 0.2, 11],
        [0.92, 0.24, 10],
        [0.24, 0.34, 9],
        [0.72, 0.4, 11],
        [0.5, 0.78, 10],
      ]
    const obst = [me.getBoundingClientRect(), li.getBoundingClientRect(), res.getBoundingClientRect()]
    const hd = h.querySelector('.hsc-head'),
      bs = h.querySelector('.hsc-base')
    if (hd) {
      const r = hd.getBoundingClientRect()
      obst.push({
        left: r.left + r.width * 0.05,
        right: r.left + r.width * 0.62,
        top: r.top + r.height * 0.1,
        bottom: r.bottom,
      })
    }
    if (bs) {
      const r = bs.getBoundingClientRect()
      obst.push({
        left: r.left + r.width * 0.04,
        right: r.right,
        top: r.top + r.height * 0.45,
        bottom: r.bottom,
      })
    }
    /* phones: keep Lili's walkway under the scene free of stars */
    if (!wide) obst.push({ left: A.left, right: A.right, top: A.bottom - 110, bottom: A.bottom })
    const fl = art.querySelector('.hsc-floor2')
    if (fl && getComputedStyle(fl).display !== 'none') {
      const r = fl.getBoundingClientRect()
      obst.push({ left: r.left, right: r.right, top: r.top - 8, bottom: r.bottom + 8 })
    }
    stars.forEach((st, i) => {
      const [fx, fy, sz] = spots[i] || [0, 0, 0]
      const x = A.left + pad + (cw - sz) * fx,
        y = A.top + 8 + (A.height - 16 - sz) * fy
      const box = { left: x - 6, right: x + sz + 6, top: y - 6, bottom: y + sz + 6 }
      const clash = obst.some(
        (o) => box.left < o.right && box.right > o.left && box.top < o.bottom && box.bottom > o.top,
      )
      Object.assign(st.style, {
        left: Math.round(x - A.left) + 'px',
        top: Math.round(y - A.top) + 'px',
        width: sz + 'px',
        height: sz + 'px',
        animationDelay: (i * 0.13).toFixed(2) + 's',
      })
      st.dataset.on = clash ? 'false' : 'true'
    })
  }
  this.placeChibi = () => {
    const art = document.querySelector('#top .hn-about2-art'),
      h = art && art.querySelector('.hsc')
    const plant = art && art.querySelector('.hsc-plant2'),
      floor = art && art.querySelector('.hsc-floor2'),
      res = h && h.querySelector('.hsc-res')
    if (!art || !h) return
    /* when the section is hidden (you are on another page) nothing is measured; it is laid out again as soon as it is visible */
    if (!art.offsetWidth || !art.offsetHeight || !art.getClientRects().length) return
    if (!this.artRO || this.artRO.el !== art) {
      if (this.artRO) this.artRO.disconnect()
      this.artRO = new ResizeObserver(() => requestAnimationFrame(() => this.placeChibi && this.placeChibi()))
      this.artRO.el = art
      this.artRO.observe(art)
    }
    this.placeTop(art)
    if (window.innerWidth <= 900 || art.classList.contains('hsc-band')) return
    const A = art.getBoundingClientRect(),
      H = h.getBoundingClientRect()
    if (!H.width) return
    const k = (0.976916 * H.width) / 1058,
      pad = 32,
      baseTop = H.top - A.top + H.height * 0.075655
    /* the plant stands on the floor line in the bottom-left corner, so the whole scene shares one floor */
    /* plant size: a bit bigger than in the drawing, but never reaching the laptop (it shrinks on narrower laptops) */
    const floorY = baseTop + 1100 * k,
      laptopLeft = H.left - A.left + H.width * 0.06,
      pk = Math.max(0, Math.min(k * 1.45, (laptopLeft - 14 - pad) / 236))
    if (plant) plant.style.visibility = pk < k * 0.7 ? 'hidden' : ''
    /* the whole plant (pot on its shelf + the trailing vine), with the vine's tip just touching the floor line */
    if (plant)
      Object.assign(plant.style, {
        left: pad + 'px',
        top: Math.round(floorY - 430 * pk) + 'px',
        width: Math.round(236 * pk) + 'px',
        height: Math.round(432 * pk) + 'px',
      })
    if (floor)
      Object.assign(floor.style, {
        left: pad + 'px',
        width: Math.round(A.width - pad * 2) + 'px',
        top: Math.round(floorY) + 'px',
      })
    art.classList.add('hsc-placed')
  }
  window.addEventListener('resize', () => requestAnimationFrame(() => this.placeChibi && this.placeChibi()))
  setTimeout(() => this.placeChibi && this.placeChibi(), 300)
  this.readyChibi = () => {
    const art = document.querySelector('#top .hn-about2-art')
    if (art && !art.dataset.hscWait) {
      art.dataset.hscWait = '1'
      const imgs = [...art.querySelectorAll('img')]
      let done = false
      const ready = () => {
        if (done) return
        /* only reveal once the section is actually on screen and the layout has settled (laid out a few times in a row), so nothing visibly moves */
        if (!art.isConnected) return
        if (!art.offsetWidth) {
          setTimeout(ready, 80)
          return
        }
        done = true
        for (let n = 0; n < 4; n++) {
          if (this.placeChibi) this.placeChibi()
        }
        /* the section's own sizes settle a moment after arriving (header heights etc.), so lay out once more after that, then reveal */
        setTimeout(() => {
          if (this.layoutHero) this.layoutHero()
          for (let n = 0; n < 3; n++) {
            if (this.placeChibi) this.placeChibi()
          }
          requestAnimationFrame(() => art.classList.add('hsc-ready'))
        }, 180)
      }
      Promise.all(
        imgs.map((im) =>
          im.complete
            ? Promise.resolve()
            : new Promise((r) => {
                im.addEventListener('load', r, { once: true })
                im.addEventListener('error', r, { once: true })
              }),
        ),
      )
        .then(() => Promise.all(imgs.map((im) => (im.decode ? im.decode().catch(() => {}) : null))))
        .then(ready)
      setTimeout(ready, 4000)
    }
  }
  this.readyChibi()
}

/* Home entrance: grid lines draw in, then header and content arrive.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupHomeEntrance() {
  /* ---------- home entrance: the grid lines draw themselves in, then the header and the content arrive ---------- */
  this.enterHome = () => {
    const top = document.getElementById('top'),
      hdr = document.querySelector('header')
    if (this.state.enter !== 'pre') return
    if (!top || !top.animate) {
      this.setState({ enter: 'done' })
      return
    }
    if (this.layoutHero)
      this.layoutHero() /* make sure the hero is at its final size before lines are measured */
    const VH = window.innerHeight,
      small = window.innerWidth <= 680,
      col = 'rgba(33,31,28,0.14)',
      lines = []
    const sel = [
      top,
      ...top.querySelectorAll(
        '.hn-about2-head, .hn-about2-head > div, .hn-about2-tag, .hn-about2-body, .hn-about2-body > div, .hn-mq',
      ),
    ]
    sel.forEach((n) => {
      const r = n.getBoundingClientRect(),
        cs = getComputedStyle(n)
      const add = (side, w) => {
        if (w < 0.5) return
        if (side === 'top' || side === 'bottom') {
          const y = side === 'top' ? r.top : r.bottom - w
          if (y >= 0 && y < VH) lines.push({ h: true, x: r.left, y, len: r.width, w })
        } else {
          const x = side === 'left' ? r.left : r.right - w,
            y0 = Math.max(0, r.top),
            y1 = Math.min(VH, r.bottom)
          if (y1 > y0) lines.push({ h: false, x, y: y0, len: y1 - y0, w })
        }
      }
      ;['top', 'right', 'bottom', 'left'].forEach((sd) =>
        add(sd, parseFloat(cs['border-' + sd + '-width']) || 0),
      )
    })
    const tr = top.getBoundingClientRect()
    /* the side lines are background layers whose positions change per screen size: read them from the real styles */
    const hadDraw = top.classList.contains('hn-drawing')
    top.classList.remove('hn-drawing')
    const splitTop = (str) => {
      const out = []
      let dep = 0,
        cur = ''
      for (const ch of str) {
        if (ch === '(') dep++
        if (ch === ')') dep--
        if (ch === ',' && dep === 0) {
          out.push(cur)
          cur = ''
        } else cur += ch
      }
      out.push(cur)
      return out
    }
    const tcs = getComputedStyle(top),
      bgi = splitTop(tcs.backgroundImage),
      bgp = splitTop(tcs.backgroundPosition)
    if (hadDraw) top.classList.add('hn-drawing')
    bgi.forEach((layer, k) => {
      if (layer.trim().indexOf('linear-gradient') !== 0 || !bgp[k]) return
      const px = bgp[k].trim().split(/\s+/)[0],
        x = /%$/.test(px) ? tr.left + ((tr.width - 1) * parseFloat(px)) / 100 : tr.left + parseFloat(px)
      const y0 = Math.max(0, tr.top),
        y1 = Math.min(VH, tr.bottom)
      if (y1 > y0 && isFinite(x)) lines.unshift({ h: false, x, y: y0, len: y1 - y0, w: 1, gutter: true })
    })
    const seen = new Set(),
      uniq = lines.filter((l) => {
        const k = [l.h, Math.round(l.x), Math.round(l.y), Math.round(l.len)].join()
        if (seen.has(k)) return false
        seen.add(k)
        return true
      })
    const ov = document.createElement('div')
    ov.setAttribute('aria-hidden', 'true')
    Object.assign(ov.style, { position: 'fixed', inset: '0', zIndex: '29', pointerEvents: 'none' })
    document.body.appendChild(ov)
    const anims = [],
      ease = 'cubic-bezier(.65,0,.35,1)'
    uniq.forEach((l, i) => {
      const d = document.createElement('div')
      Object.assign(d.style, {
        position: 'absolute',
        left: l.x + 'px',
        top: l.y + 'px',
        width: (l.h ? l.len : l.w) + 'px',
        height: (l.h ? l.w : l.len) + 'px',
        background: col,
        transformOrigin: l.h ? '0 50%' : '50% 0',
      })
      ov.appendChild(d)
      anims.push(
        d.animate([{ transform: l.h ? 'scaleX(0)' : 'scaleY(0)' }, { transform: 'none' }], {
          duration: l.gutter ? 700 : 520,
          delay: l.gutter ? 0 : 120 + i * 60,
          easing: ease,
          fill: 'both',
        }),
      )
    })
    const linesEnd = Math.max(700, 120 + uniq.length * 60 + 520)
    if (hdr)
      anims.push(
        hdr.animate([{ transform: 'translateY(-100%)' }, { transform: 'none' }], {
          duration: 480,
          delay: 200,
          easing: 'cubic-bezier(.2,.7,.2,1)',
          fill: 'both',
        }),
      )
    const parts = [
      ...top.querySelectorAll('.hn-about2-head > div, .hn-roles-band, .hn-about2-body > div, .hn-mq'),
    ].filter((n) => getComputedStyle(n).display !== 'none')
    parts.forEach((n, i) =>
      anims.push(
        n.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 560,
            delay: Math.min(linesEnd - 250, 520) + i * 90,
            easing: 'cubic-bezier(.2,.7,.2,1)',
            fill: 'both',
          },
        ),
      ),
    )
    this.setState({ enter: 'draw' })
    const total = Math.max(linesEnd, Math.min(linesEnd - 250, 520) + parts.length * 90 + 560) + 40
    setTimeout(() => {
      this.setState({ enter: 'done' })
      requestAnimationFrame(() => {
        ov.remove()
        anims.forEach((a) => {
          try {
            a.cancel()
          } catch (e) {}
        })
        if (this.guideStart) this.guideStart()
      })
    }, total)
  }
}

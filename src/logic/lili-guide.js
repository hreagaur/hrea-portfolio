/* Lili the guide: her UFO and speech bubble in each section header.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupLiliGuide() {
  /* ---------- Lili the guide: she sits in the empty part of each section's header row and says one line.
   She never covers text: every spot is checked against the words around it. From "inside my head" on she
   stays behind with the field notes header and scrolls away with it. ---------- */
  /* each line stays long enough to read comfortably; on laptops her second line in About me stays up while you are there */
  this.guideShow = () => {
    clearTimeout(this.gHide)
    if (!this.state.gsay) this.setState({ gsay: true })
    /* her 2nd line stays up while you are looking at it (header on laptops, beside your drawing on phones) */
    const keep =
      (window.innerWidth > 680 && this.state.gsec === 'land2') || (window.innerWidth <= 680 && this.state.gsec === 'took')
    if (!keep)
      this.gHide = setTimeout(() => {
        const k2 =
          (window.innerWidth > 680 && this.state.gsec === 'land2') || (window.innerWidth <= 680 && this.state.gsec === 'took')
        if (!k2) this.setState({ gsay: false })
      }, 7000)
  }
  this.guideSection = () => {
    const line = window.innerHeight * 0.45,
      phone = window.innerWidth <= 900
    const at = (id) => {
      const e = document.getElementById(id)
      if (!e) return false
      const r = e.getBoundingClientRect()
      return r.top <= line && r.bottom > line
    }
    if (at('contact')) return 'past'
    if (at('head')) return 'head'
    if (at('notes')) return 'notes'
    if (at('works')) return 'works'
    const art = document.querySelector('#top .hn-about2-art'),
      ar = art && art.getBoundingClientRect()
    /* the art panel now holds the animated workspace scene, so Lili stays in the header there instead of walking over it */
    /* phones: she flies down to this screen, says her line and walks in the free strip under your scene (laptops keep her in the header) */
    /* tablets too: the scene fills the panel there, so she stays in the header and says her 2nd line there */
    if (window.innerWidth > 680 && art && art.querySelector('.hsc')) return this.gTook ? 'land2' : 'land'
    return phone ? (ar && ar.top < window.innerHeight * 0.55 ? 'took' : 'land') : this.gTook ? 'took' : 'land'
  }
  /* the heavy part (measuring words and free space) runs only when something changed, at most every 400ms;
   each frame then just follows the cached spot, which keeps her movement smooth */
  this.guideLayout = (sec, G, scale = 1) => {
    const vw = window.innerWidth,
      vh = window.innerHeight,
      phone = vw <= 680,
      pad = phone ? 20 : 32
    const me = G.querySelector('.hn-guide-me'),
      say = G.querySelector('.hn-guide-say')
    let aw = Math.round((phone ? 68 : vw <= 1100 ? 120 : 144) * scale)
    const R = (n) => n.getBoundingClientRect()
    /* the actual words (line by line, not their full-width boxes), plus buttons, links and drawings */
    const textsIn = (root) => {
      const out = [],
        tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
        rg = document.createRange()
      let n
      while ((n = tw.nextNode())) {
        if (!n.nodeValue.trim() || G.contains(n)) continue
        rg.selectNodeContents(n)
        for (const r of rg.getClientRects()) if (r.width > 0) out.push(r)
      }
      root.querySelectorAll('button, a, svg, img').forEach((e) => {
        if (G.contains(e)) return
        const r = e.getBoundingClientRect()
        if (r.width > 0 && r.height > 0) out.push(r)
      })
      return out
    }
    const hit = (list, x, y, w, h, m = 8) =>
      list.some((t) => x < t.right + m && x + w > t.left - m && y < t.bottom + m && y + h > t.top - m)
    let ax,
      ay,
      texts,
      box,
      walk = 0,
      sectionTexts = null,
      into = false,
      anchor
    if (sec === 'head') {
      /* she heads for the little creature drawn in the bun, shrinks to its size and slips inside */
      const cr = document.querySelector('#head .hn-creature')
      if (!cr) return null
      anchor = cr
      box = R(cr)
      texts = []
      const w = Math.max(28, Math.round(box.width))
      me.style.width = w + 'px'
      aw = w
      const ah0 = me.offsetHeight || w * 0.76
      ax = box.left
      /* she goes down into the middle of the bun (not on top of it), so your hair covers her completely */
      const face = cr.closest('#hn-face'),
        fb = face ? R(face) : null
      ay = fb ? fb.top + fb.height * 0.15 - ah0 / 2 : box.top + (box.height - ah0) / 2
      into = true
    } else if (sec === 'took') {
      /* walk along the top of the tools strip, in the empty part of the resume panel */
      const art = document.querySelector('#top .hn-about2-art'),
        mq = document.querySelector('#top .hn-mq')
      if (!art || !mq) return null
      anchor = art
      box = R(art)
      const mr = R(mq)
      texts = textsIn(art)
      /* a narrow panel gets a slightly smaller Lili, so she never stands on the buttons */
      let ah = 0
      /* laptops: she lands on the floor line beside your scene; phones: on the walkway above the tools strip */
      const fl = art.querySelector('.hsc-floor2'),
        flOn = vw > 900 && fl && getComputedStyle(fl).display !== 'none',
        /* phones: never lower than the visible bottom of the screen with Chrome's address bar showing */
        groundY = flOn ? R(fl).top + 1 : Math.min(mr.top - 6, (this._svMin || window.innerHeight) - 14)
      for (const k of [1, 0.85, 0.7, 0.55]) {
        const w = Math.round(aw * k)
        me.style.width = w + 'px'
        ah = me.offsetHeight || w * 0.76
        ax = box.left + pad
        ay = groundY - ah
        if (!hit(texts, ax, ay, w, ah) || k === 0.55) {
          aw = w
          break
        }
      }
      let right = box.right - pad - aw
      texts.forEach((t) => {
        if (t.bottom > ay - 8 && t.top < ay + ah + 8 && t.left > ax) right = Math.min(right, t.left - 16 - aw)
      })
      walk = Math.max(0, right - ax)
    } else {
      const block =
        sec === 'land' || sec === 'land2'
          ? document.querySelector('#top .hn-about2-head > div:first-child')
          : document.querySelector('#' + sec + ' > div:first-of-type')
      if (!block) return null
      anchor = block
      box = R(block)
      texts = textsIn(block)
      sectionTexts = textsIn(block.closest('section') || block.parentElement)
      for (const k of [1, 0.8, 0.65]) {
        const w = Math.round(aw * k)
        me.style.width = w + 'px'
        const ah = me.offsetHeight || w * 0.76
        const x = box.right - pad - w,
          ys = [box.bottom - ah - 6, box.top + (box.height - ah) / 2, box.top + 10]
        const y = ys.find((yy) => !hit(texts, x, yy, w, ah))
        if (y !== undefined) {
          aw = w
          ax = x
          ay = y
          break
        }
        if (k === 0.65) {
          aw = w
          ax = x
          ay = ys[1]
        }
      }
    }
    me.style.width = aw + 'px'
    /* the speech bubble: beside her, then above, then just under the header row, then its top margin; never on top of words */
    const hdr = document.querySelector('header'),
      top = hdr ? hdr.getBoundingClientRect().bottom + 2 : 74
    /* on phones the bubble may wrap onto more lines to fit in the free space above her; it never goes over words or pictures */
    const ah = me.offsetHeight || aw * 0.76
    const ar = R(anchor)
    /* the bubble's spot is worked out once per section and screen size, then kept: re-measuring every moment made it flicker
     between spots when a gap was only a pixel either way */
    const key =
      sec +
      '|' +
      vw +
      'x' +
      vh +
      '|' +
      (say.textContent || '') +
      '|' +
      Math.round(ax - box.left) +
      ',' +
      Math.round(ay - box.top) +
      '|' +
      Math.round(aw)
    let sayT = null,
      tail = null
    if (this.gSayC && this.gSayC.key === key) {
      ;({ sayT, tail } = this.gSayC)
      const mwc = this.gSayC.mw ? this.gSayC.mw + 'px' : ''
      if (say.style.maxWidth !== mwc) say.style.maxWidth = mwc
    } else {
      let ok = null,
        bw = 0,
        bh = 0,
        mwUsed = 0
      const X = Math.round(ax),
        Y = Math.round(ay)
      /* laptops: try her line on one row first; on short screens it wraps to two or three so it still fits the header */
      for (const mw of phone || sec === 'took' ? [150, 124, 104] : [0, 240, 200, 170, 150]) {
        say.style.maxWidth = mw ? mw + 'px' : ''
        mwUsed = mw
        bw = Math.ceil(say.offsetWidth)
        bh = Math.ceil(say.offsetHeight)
        const cands =
          sec === 'took'
            ? /* on the walkway under your scene she speaks to the side (right first), always right next to her */
              [
                [X + aw + 10, Y + (ah - bh) / 2, 'R'],
                [X - bw - 10, Y + (ah - bh) / 2, 'L'],
                [X, Y - bh - 8, 'A'],
                [X + aw - bw, Y - bh - 8, 'A'],
              ]
            : [
                [X - bw - 10, Y + (ah - bh) / 2, 'L'],
                [X + aw - bw, Y - bh - 8, 'A'],
                [X, Y - bh - 8, 'A'],
                [X + aw - bw, box.top + 6, 'T'],
                [X + aw - bw, box.top + 3, 'T'],
                [vw - pad - bw, box.top + 3, 'T'],
                [X + aw - bw, box.bottom + 8, 'U'],
              ]
        for (let j = 1; j <= 8; j++) cands.push([X, Y - bh - 8 - j * 24, 'A'])
        ok = into
          ? null
          : cands.find(
              ([x, y, kind]) =>
                !(phone && kind === 'U' && sec !== 'took') &&
                x >= Math.max(8, box.left + (sec === 'took' ? 0 : pad) - 6) &&
                x + bw <= (sec === 'took' ? vw - 8 : Math.min(vw - 8, box.right + 2)) &&
                y >= Math.max(top, box.top - 2) &&
                y + bh <=
                  Math.min(
                    vh - 8,
                    kind === 'U'
                      ? box.bottom + bh + 30
                      : Math.min(box.bottom + 2, kind === 'T' ? Y - 4 : 1e9),
                  ) &&
                !hit(
                  kind === 'U' && sectionTexts ? sectionTexts : texts,
                  x,
                  y,
                  bw + 2,
                  bh + 2,
                  kind === 'T' ? 2 : 6,
                ),
            )
        if (ok || into) break
      }
      sayT = ok ? 'translate(' + Math.round(ok[0] - X) + 'px,' + Math.round(ok[1] - Y) + 'px)' : null
      /* a little speech tail from the bubble down to her, so it always reads as hers */
      /* the speech tail always points at Lili, from whichever side the bubble sits on */
      if (ok) {
        const cx = X + aw * 0.5,
          cy = Y + ah * 0.42
        if (ok[1] + bh <= Y)
          tail = {
            d: 'down',
            len: Math.max(8, Math.min(48, Y - (ok[1] + bh) + 2)),
            pos: Math.max(16, Math.min(bw - 16, cx - ok[0])),
          }
        else if (ok[0] + bw <= X + 4) tail = { d: 'right', len: 10, pos: bh / 2 }
        else if (ok[0] >= X + aw - 4) tail = { d: 'left', len: 10, pos: bh / 2 }
        else if (ok[1] >= Y + ah - 4)
          tail = {
            d: 'up',
            len: Math.max(8, Math.min(40, ok[1] - (Y + ah) + 6)),
            pos: Math.max(16, Math.min(bw - 16, cx - ok[0])),
          }
      }
      if (!into) this.gSayC = { key, sayT, tail, mw: mwUsed }
    }
    /* short laptop screens: if her line has nowhere to go, she gets a little smaller to make room for it */
    if (!sayT && !into && !phone && sec !== 'took' && scale > 0.6) return this.guideLayout(sec, G, +(scale - 0.15).toFixed(2))
    return {
      anchor,
      ox: ax - ar.left,
      oy: ay - ar.top,
      aw,
      walk,
      into,
      sec,
      say: sayT,
      tail,
      face:
        sec === 'took'
          ? 1
          : -1 /* faces left (towards the titles); while walking the tools strip she always faces the way she is going */,
    }
  }
  this.guideFrame = () => {
    this.gLoop = requestAnimationFrame(this.guideFrame)
    const G = document.getElementById('hn-guide')
    if (!G || this.state.view !== 'home') return
    const sec0 = this.guideSection(),
      sec = sec0 === 'past' ? 'head' : sec0
    if (sec !== (this.state.gsec || 'land')) {
      this.setState({ gsec: sec })
      this.guideShow()
      this.gNeed = true
    }
    if (sec0 === 'past' && this.state.gsay) {
      clearTimeout(this.gHide)
      this.setState({ gsay: false })
    }
    const now = performance.now()
    /* her words changed (next line): place the bubble for the new words in this same frame,
       so the new line never shows for a moment in the old line's spot and then jumps */
    const sayEl = G.querySelector('.hn-guide-say'),
      txt = sayEl ? sayEl.textContent : ''
    if (
      txt !== this.gTxt ||
      this.gNeed ||
      !this.gL ||
      this.gL.sec !== sec ||
      !this.gL.anchor.isConnected ||
      now - (this.gLT || 0) > 400
    ) {
      const L = this.guideLayout(sec, G)
      if (L) {
        this.gL = L
        this.gFace = L.face
      }
      this.gLT = now
      this.gNeed = false
      this.gTxt = txt
      if (this.gL) {
        const say = G.querySelector('.hn-guide-say')
        if (this.gL.say) {
          say.style.transform = this.gL.say
          say.dataset.fit = 'yes'
        } else say.dataset.fit = 'no'
        if (this.gL.tail) {
          say.dataset.tail = this.gL.tail.d
          say.style.setProperty('--tail-len', this.gL.tail.len.toFixed(0) + 'px')
          say.style.setProperty('--tail-pos', this.gL.tail.pos.toFixed(0) + 'px')
        } else say.dataset.tail = 'none'
        G.style.setProperty('--gw', this.gL.walk.toFixed(0) + 'px')
      }
    }
    const L = this.gL
    if (!L) return
    /* the head is lifted above her in "inside my head", so she disappears behind the hair */
    const cr0 = document.querySelector('#head .hn-creature'),
      hw0 = cr0 && (cr0.closest('#hn-face') || cr0.parentElement)
    if (hw0) {
      if (L.into && !this.state.pop) {
        if (hw0.style.zIndex !== '26') {
          hw0.dataset.gz = hw0.style.zIndex || ''
          hw0.style.zIndex = '26'
        }
      } else if (hw0.style.zIndex === '26') hw0.style.zIndex = hw0.dataset.gz || ''
    }
    const ar = L.anchor.getBoundingClientRect(),
      ax = ar.left + L.ox,
      ay = ar.top + L.oy
    const dt = Math.min(64, now - (this.gT || now))
    this.gT = now
    if (!this.gP || this.gSnap) {
      this.gP = { x: ax, y: ay, vx: 0 }
      this.gSnap = false
    } else if (this.gA && this.gA.el === L.anchor) {
      /* the page scrolled under her: move with it at once (no glide), so she stays stuck to her spot
         instead of trailing behind and catching up */
      this.gP.x += ar.left - this.gA.x
      this.gP.y += ar.top - this.gA.y
    }
    this.gA = { el: L.anchor, x: ar.left, y: ar.top }
    /* heading into the bun she flies a bit quicker, so she doesn't hang around next to the head */
    const k = 1 - Math.exp(-dt / (L.into ? 120 : 220)),
      nx = this.gP.x + (ax - this.gP.x) * k,
      ny = this.gP.y + (ay - this.gP.y) * k
    const vx = dt > 0 ? (nx - this.gP.x) / dt : 0
    this.gP = { x: nx, y: ny, vx: this.gP.vx + (vx - this.gP.vx) * 0.2 }
    G.style.transform = 'translate3d(' + nx.toFixed(2) + 'px,' + ny.toFixed(2) + 'px,0)'
    /* in "inside my head" she slips in behind the hair (no fading); she stays out of sight only while the head is open */
    const op = L.into && this.state.pop ? '0' : '1'
    if (G.style.opacity !== op) G.style.opacity = op
    G.dataset.into = L.into ? '1' : '0'
    const lean = Math.max(-10, Math.min(10, this.gP.vx * 7)) + (sec === 'took' ? 0 : 5)
    const img = G.querySelector('.hn-guide-me img')
    if (img)
      img.style.transform =
        'scaleX(' + (this.gFace || -1) + ') rotate(' + (lean * (this.gFace || -1)).toFixed(2) + 'deg)'
  }
  this.guideStart = () => {
    this.gTook = false
    this.gSnap = true
    this.gNeed = true
    cancelAnimationFrame(this.gLoop)
    if (!this.gRz) {
      this.gRz = () => {
        this.gNeed = true
      }
      window.addEventListener('resize', this.gRz)
    }
    this.gLoop = requestAnimationFrame(this.guideFrame)
    this.guideShow()
    clearTimeout(this.gTookT)
    this.gTookT = setTimeout(() => {
      this.gTook = true
    }, 7200)
  }
}

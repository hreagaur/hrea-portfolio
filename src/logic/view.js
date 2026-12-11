/* Everything the page shows, worked out from state + content (Sanity / defaults).
   Returns the values the section components read as `v.something`. `this` is the Site component. */
export default function renderVals() {
  /* SITE CONTENT: the single place to change links, the resume and field notes (a CMS will fill this later).
   Add a note by adding an entry; the page, the counter and prev/next all follow. Projects live in GAL below:
   add an item with group 'ux' or 'deep' (case studies), 'web' or 'proto' (web & ui), 'brand' or 'self' (branding). */
  const SITE = this.props.content.SITE
  const NN = Math.max(1, SITE.notes.length),
    NI = ((this.state.note % NN) + NN) % NN,
    NOTE = SITE.notes[NI] || { entry: '', text: '' }
  const open = !!this.state.open
  const close = () => this.setState({ open: false })
  const popOn = !!this.state.pop
  const small = typeof window !== 'undefined' && window.innerWidth <= 680
  /* Inside my head: your doodles in one list (add one here, or in the CMS later, and it finds its own place).
   The first 8 marked phone: true are the ones phones show. */
  const DOODLES = this.props.content.DOODLES
  /* layout: laptops/tablets put them in two neat columns beside your head (plus a row above it when there are many);
   phones put two rows of four, one under the title and one under your face. Every doodle the same size. */
  const doodles = (() => {
    const out = DOODLES.map((x) => ({
      ...x,
      l: '50%',
      t: '58%',
      tf: 'translate(-50%, -50%) scale(0) rotate(-40deg)',
      o: '0',
      d: '0s',
      sz: '80px',
      side: 'c',
      lab: 'down',
    }))
    if (typeof window === 'undefined') return out
    const vw = window.innerWidth,
      vh = window.innerHeight,
      rot = small ? [-4, 3, -3, 4, -2, 3] : [-8, 6, -4, 9, -6, 4, -9]
    /* they burst OUT of your head all together (tiny staggers in a mixed order), each flying on a slight curve
     and popping up to size with a bounce as it lands */
    const popOrder = [3, 0, 6, 1, 8, 4, 9, 2, 7, 5, 10, 11, 12]
    const set = (i, x, y, W, H, size, side, k) => {
      const o = out[i]
      o.sz = Math.round(size) + 'px'
      o.side = side
      /* doodles in the lower part show their hover label ABOVE them, so it is never cut off at the bottom */
      o.lab = y / H > 0.62 ? 'up' : 'down'
      const r = rot[k % rot.length]
      if (popOn) {
        o.l = ((x / W) * 100).toFixed(2) + '%'
        o.t = ((y / H) * 100).toFixed(2) + '%'
        o.tf = 'translate(-50%, -50%) scale(1) rotate(' + r + 'deg)'
        o.o = '1'
        o.d = ((popOrder.indexOf(k) >= 0 ? popOrder.indexOf(k) : k) * 0.025).toFixed(3) + 's'
      } else {
        o.l = '50%'
        o.t = small ? '52%' : '50%'
        o.tf = 'translate(-50%, -50%) scale(0.25) rotate(' + (r - 30) + 'deg)'
        o.o = '0'
        o.d = '0s'
      }
    }
    if (small) {
      const W = vw,
        H = Math.max(520, vh - 68),
        titleB = 118
      const fW = Math.min(vw * 0.84, 380, vh * 0.44),
        fH = ((fW * 828) / 720) * 1.05,
        fTop = H * 0.58 - fH / 2,
        fBot = H * 0.58 + fH / 2
      const list = out
        .map((x, i) => i)
        .filter((i) => out[i].phone)
        .slice(0, 8)
      const slot = (W - 40) / 4,
        under = fTop - titleB - 18,
        below = H - fBot - 14,
        beside = under < 46
      const nTop = beside && W <= 340 ? 3 : 4,
        sideSlot = (W - 190) / nTop
      const hT = Math.max(
        34,
        Math.floor(
          Math.min(72, slot * 0.8, beside ? Math.min(54, sideSlot * 0.82) : Math.min(under - 4, below - 6)),
        ),
      )
      const hB = Math.max(34, Math.floor(Math.min(72, slot * 0.8, below - 6)))
      const topY = beside ? 86 : titleB + 12 + hT / 2,
        botY = Math.min(H - 10 - hB / 2, (fBot + H) / 2)
      /* balanced rows, centred: up to a full row all go on top; more are split as evenly as possible
         (e.g. 5 = 3 on top + 2 below, 7 = 4 + 3) */
      const n = list.length,
        nT = n <= nTop ? n : Math.min(nTop, Math.ceil(n / 2)),
        top = list.slice(0, nT),
        bot = list.slice(nT, nT + 4)
      const rowX = (k, m, left, width, step) => left + width / 2 + (k - (m - 1) / 2) * step
      top.forEach((i, k) =>
        set(i, beside ? rowX(k, top.length, 170, W - 190, sideSlot) : rowX(k, top.length, 20, W - 40, slot), topY, W, H, hT, 'c', k),
      )
      bot.forEach((i, k) => set(i, rowX(k, bot.length, 20, W - 40, slot), botY, W, H, hB, 'c', k + nT))
      return out
    }
    const W = vw,
      H = Math.max(520, vh - 72),
      gut = vw * 0.0833,
      pad = 20,
      titleB = 175,
      titleR = gut + 32 + 200
    const fW = Math.min(vw * 0.34, (vh - 72) * 0.56),
      fH = ((fW * 828) / 720) * 1.05,
      fL = W / 2 - fW * 0.53,
      fR = W / 2 + fW * 0.53,
      fTop = H * 0.56 - fH / 2
    const n = out.length
    let size = Math.min(150, vw * 0.11, H * 0.19),
      lay = null
    for (let tries = 0; tries < 8 && !lay; tries++) {
      const bh = size / 1.18 + 26 /* height per doodle, with breathing room */
      const colW = Math.min(fL - (gut + pad), W - gut - pad - fR)
      if (colW < size * 1.1) {
        size *= 0.9
        continue
      }
      const leftCap = Math.max(0, Math.floor((H - 16 - (titleB + 12)) / bh)),
        rightCap = Math.max(0, Math.floor((H - 32) / bh))
      const xR0 = (fR + W - gut - pad) / 2,
        topRoom = fTop - 24 >= bh,
        topCap = topRoom ? Math.max(0, Math.floor((xR0 - size * 1.3 - titleR) / (size * 1.25))) : 0
      if (n <= leftCap + rightCap) {
        const r = Math.ceil(n / 2),
          l = n - r
        lay = { l, r, t: 0 }
      } else if (n <= leftCap + rightCap + topCap)
        lay = { l: leftCap, r: rightCap, t: n - leftCap - rightCap }
      else size *= 0.9
    }
    if (!lay) lay = { l: Math.ceil(n / 2), r: Math.floor(n / 2), t: 0 }
    const xL = (gut + pad + fL) / 2,
      xR = (fR + W - gut - pad) / 2
    let k = 0
    /* a gentle scatter: each doodle is nudged off the straight column (left/right and up/down) by a fixed pattern,
     so it looks like they popped out, but they keep their own space and never overlap */
    const jx = [-0.55, 0.45, -0.25, 0.6, -0.45, 0.3, -0.6],
      jy = [0.1, -0.14, 0.16, -0.08, 0.12, -0.16, 0.06]
    const col = (count, x, y0, y1, side) => {
      const slack = Math.max(0, (Math.min(fL - (gut + pad), W - gut - pad - fR) - size * 1.05) / 2),
        step = (y1 - y0) / Math.max(1, count)
      for (let j = 0; j < count; j++, k++) {
        const sgn = side === 'l' ? -1 : 1
        set(
          k,
          x + sgn * jx[(j + (side === 'l' ? 2 : 0)) % jx.length] * slack,
          y0 + step * (j + 0.5) + jy[(j + k) % jy.length] * Math.max(0, step - size / 1.18 - 10),
          W,
          H,
          size / 1.18,
          side,
          k,
        )
      }
    }
    col(lay.r, xR, 24, H - 16, 'r') /* right column, top to bottom */
    col(lay.l, xL, titleB + 12, H - 16, 'l') /* left column, under the title */
    if (lay.t) {
      const x0 = titleR,
        /* keep clear of the right column: its doodles can sit up to `slack` left of centre */
        slackR = Math.max(0, (Math.min(fL - (gut + pad), W - gut - pad - fR) - size * 1.05) / 2),
        x1 = xR - slackR * 0.6 - size * 1.15
      /* the row above your head stays between the title and the right column */ for (
        let j = 0;
        j < lay.t;
        j++, k++
      )
        set(
          k,
          x0 + ((x1 - x0) * (j + 0.5)) / lay.t,
          Math.max(24 + size / 2.36, (24 + fTop) / 2),
          W,
          H,
          size / 1.18,
          'c',
          k,
        )
    }
    return out
  })()
  const items = [
    { num: '01', label: this.props.content.COPY.menu[0], href: '#top' },
    { num: '02', label: this.props.content.COPY.menu[1], href: '#works' },
    { num: '03', label: this.props.content.COPY.menu[2], href: '#notes' },
    { num: '04', label: this.props.content.COPY.menu[3], href: '#head' },
    { num: '05', label: this.props.content.COPY.menu[4], href: '#contact' },
  ]
  const view = this.state.view
  const IV = [247, 245, 239]
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const mix = (h, k) => {
    const c = hex(h)
    return 'rgb(' + c.map((v, i) => Math.round(v * (1 - k) + IV[i] * k)).join(', ') + ')'
  }
  const GAL = this.props.content.GAL
  const TABS = {
    study: { label: 'Case study type', a: ['ux', 'UI/UX'], b: ['deep', 'General'] },
    web: { label: 'Project type', a: ['web', 'Websites'], b: ['proto', 'UI/UX prototypes'] },
    branding: { label: 'Branding type', a: ['brand', 'Branding'], b: ['self', 'Self projects'] },
  }
  const gal = GAL[view]
  const galList = gal
    ? gal.items.filter(
        (it) =>
          (view !== 'art' || this.state.af === 'all' || it.kind === this.state.af) &&
          (!TABS[view] || (it.group || TABS[view].a[0]) === (this.state['t_' + view] || TABS[view].a[0])),
      )
    : []
  const lbList = galList.filter((it) => !it.case)
  const lbCur = this.state.lb !== null ? lbList[this.state.lb] : null
  const pg = GAL[this.state.from]
  const pj = pg.items[this.state.proj] ||
    pg.items[0] || { title: '', meta: '', color: '#6B5E87', ratio: '4 / 3' }
  const pjNext = (this.state.proj + 1) % pg.items.length
  /* case study sections: each one is a screen with its text on the left and 1, 2 or 3 images on the right.
   A project can list its own (pj.sections); otherwise these placeholders show. */
  const CASE_SECTIONS = []
  const STORY_SECTIONS = []
  /* previous / next stay inside the same tab (e.g. UI/UX case studies only) and stop at the ends, no wrapping round */
  const pjSib = pg.items.map((it, k) => ({ it, k })).filter((x) => !pj.group || x.it.group === pj.group)
  const pjPos = pjSib.findIndex((x) => x.k === this.state.proj),
    pjP = pjPos > 0 ? pjSib[pjPos - 1] : null,
    pjN = pjPos >= 0 && pjPos < pjSib.length - 1 ? pjSib[pjPos + 1] : null
  const openP = (from, i) => () =>
    this.navTo({ view: 'project', from, proj: i, tint: null, retHome: false }, 'project')
  const go = (v) => () => this.navTo({ view: v, tint: null, open: false }, v === 'home' ? 'top' : 'gallery')
  return {
    isHome: view === 'home',
    inGallery: view !== 'home' && view !== 'project' && view !== 'note',
    inNote: view === 'note',
    noteOpen: () => this.navTo({ view: 'note', tint: null, open: false }, 'fnote'),
    noteBack: () => this.navTo({ view: 'home', tint: null }, 'notes'),
    noteGoPrev: (e) => {
      if (e && e.preventDefault) e.preventDefault()
      if (NI > 0) this.navTo({ note: NI - 1 }, 'fnote')
    },
    noteGoNext: (e) => {
      if (e && e.preventDefault) e.preventDefault()
      if (NI < NN - 1) this.navTo({ note: NI + 1 }, 'fnote')
    },
    noteSections: (NOTE.sections || SITE.noteBody).map((b, i) => ({
      lead: i === 0 ? 'yes' : 'no',
      side: i % 2 ? 'left' : 'right',
      ph: (b.photos || []).length ? 'yes' : 'no',
      text: b.text || '',
      hasText: !!b.text,
      hasPhotos: (b.photos || []).length > 0,
      n: String(Math.min(4, (b.photos || []).length || 1)),
      photos: (b.photos || []).map((ph) => ({
        img: ph.src ? '' : ph.img || '',
        src: ph.src || '',
        alt: ph.alt || '',
        caption: ph.caption || '',
        capOn: !!ph.caption,
      })),
    })),
    noteEntry: NOTE.entry,
    noteText: NOTE.text,
    noteNum: String(NI + 1).padStart(2, '0'),
    noteCount: String(NN).padStart(2, '0'),
    resumeUrl: SITE.resume,
    emailHref: SITE.email ? 'mailto:' + SITE.email : '#',
    emailText: SITE.email || '',
    igUrl: SITE.links.instagram || '#',
    beUrl: SITE.links.behance || '#',
    liUrl: SITE.links.linkedin || '#',
    notePrev: () => {
      if (NI > 0) this.setState({ note: NI - 1 })
    },
    noteNext: () => {
      if (NI < NN - 1) this.setState({ note: NI + 1 })
    },
    notePrevTitle: NI > 0 ? SITE.notes[NI - 1].entry || '' : '',
    noteNextTitle: NI < NN - 1 ? SITE.notes[NI + 1].entry || '' : '',
    notePrevHide: NI === 0 ? 'true' : 'false',
    noteNextHide: NI === NN - 1 ? 'true' : 'false',
    notePrevTab: NI === 0 ? '-1' : '0',
    noteNextTab: NI === NN - 1 ? '-1' : '0',
    notePrevVis: NI === 0 ? 'hidden' : 'visible',
    noteNextVis: NI === NN - 1 ? 'hidden' : 'visible',
    notePrevOp: NI === 0 ? '0.25' : '1',
    noteNextOp: NI === NN - 1 ? '0.25' : '1',
    notePrevPe: NI === 0 ? 'none' : 'auto',
    noteNextPe: NI === NN - 1 ? 'none' : 'auto',

    inProject: view === 'project',
    isCaseStudy: this.state.from === 'study',
    isStory: this.state.from !== 'study',
    railCount:
      (this.state.from === 'study' ? 'step ' : 'part ') +
      (this.state.pstep || 0) +
      ' / ' +
      (this.state.from === 'study' ? 7 : 4),
    railSteps: (this.state.from === 'study'
      ? ['the problem', 'research', 'users', 'ideation', 'design', 'testing', 'outcome']
      : ['the start', 'the idea', 'the process', 'the result']
    ).map((label, i) => ({
      label,
      num: String(i + 1).padStart(2, '0'),
      on: (this.state.pstep || 0) === i + 1,
      cur: (this.state.pstep || 0) === i + 1 ? 'step' : 'false',
      go: () => {
        this.setState({ railOpen: false })
        this.scrollToEl(document.getElementById('ps-' + (i + 1)), true)
      },
    })),
    railTop: () => {
      this.setState({ railOpen: false })
      this.scrollToEl(document.getElementById('project'), true)
    },
    railOpen: !!this.state.railOpen,
    railToggle: () => this.setState({ railOpen: !this.state.railOpen }),
    railCurLabel: this.state.pstep
      ? (this.state.from === 'study' ? 'step ' : 'part ') +
        this.state.pstep +
        ' / ' +
        (this.state.from === 'study' ? 7 : 4)
      : 'jump to',

    heroHint:
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: none), (max-width: 680px)').matches
        ? 'tap me'
        : 'hover over me',
    heroPlay: () => {
      const e = document.getElementById('hn-sprite')
      if (!e) return
      ;(this.ht || []).forEach(clearTimeout)
      this.ht = []
      const h = document.getElementById('hn-sprite-hint')
      if (h) h.style.opacity = '0'
      ;[1, 2, 3].forEach((f, k) =>
        this.ht.push(
          setTimeout(
            () => {
              this.heroShow(e, f)
              this.hAt = f
            },
            120 + k * 480,
          ),
        ),
      )
    },
    heroReset: () => {
      const e = document.getElementById('hn-sprite')
      ;(this.ht || []).forEach(clearTimeout)
      this.ht = []
      this.hAt = 0
      if (e) this.heroShow(e, 0)
    },
    heroTap: () => {
      if (!(window.matchMedia && window.matchMedia('(hover: none)').matches)) return
      const e = document.getElementById('hn-sprite')
      if (this.hAt) {
        ;(this.ht || []).forEach(clearTimeout)
        this.ht = []
        this.hAt = 0
        if (e) this.heroShow(e, 0)
      } else {
        ;(this.ht || []).forEach(clearTimeout)
        this.ht = []
        const h = document.getElementById('hn-sprite-hint')
        if (h) h.style.opacity = '0'
        ;[1, 2, 3].forEach((f, k) =>
          this.ht.push(
            setTimeout(
              () => {
                if (e) this.heroShow(e, f)
                this.hAt = f
              },
              120 + k * 480,
            ),
          ),
        )
      }
    },

    isArt: view === 'art',
    notArt: view !== 'art',
    showIntro: view !== 'art' && view !== 'study',
    isStudy: view === 'study',
    tabsOn: !!TABS[view],
    tabsLabel: TABS[view] ? TABS[view].label : '',
    tabALabel: TABS[view] ? TABS[view].a[1] : '',
    tabBLabel: TABS[view] ? TABS[view].b[1] : '',
    tabAOn: TABS[view] ? (this.state['t_' + view] || TABS[view].a[0]) === TABS[view].a[0] : false,
    tabBOn: TABS[view] ? this.state['t_' + view] === TABS[view].b[0] : false,
    tabA: () => TABS[view] && this.setState({ ['t_' + view]: TABS[view].a[0], tint: null }),
    tabB: () => TABS[view] && this.setState({ ['t_' + view]: TABS[view].b[0], tint: null }),
    galleryCls: view === 'art' ? 'hn-art' : '',
    galleryChibiOn: view !== 'art',
    galleryChibiPose: { study: 'peace', web: 'cheer', branding: 'jump' }[view] || 'peace',
    galleryChibi:
      {
        study: '/assets/characters/chibi-pose-peace.webp',
        web: '/assets/characters/chibi-pose-cheer.webp',
        branding: '/assets/characters/chibi-pose-jump.webp',
      }[view] || '/assets/characters/chibi-pose-peace.webp',
    fAll: () => this.setState({ af: 'all', tint: null, fo: false }),
    fSk: () => this.setState({ af: 'sketch', tint: null, fo: false }),
    fPa: () => this.setState({ af: 'painting', tint: null, fo: false }),
    fIl: () => this.setState({ af: 'illustration', tint: null, fo: false }),
    foOn: !!this.state.fo,
    foToggle: () => this.setState({ fo: !this.state.fo }),
    foLabel: { all: 'All', sketch: 'Sketches', painting: 'Paintings', illustration: 'Illustration' }[
      this.state.af
    ],
    fAllOn: this.state.af === 'all',
    fSkOn: this.state.af === 'sketch',
    fPaOn: this.state.af === 'painting',
    fIlOn: this.state.af === 'illustration',
    fAllBg: this.state.af === 'all' ? '#510818' : 'transparent',
    fAllFg: this.state.af === 'all' ? '#F6F5EF' : '#510818',
    fSkBg: this.state.af === 'sketch' ? '#510818' : 'transparent',
    fSkFg: this.state.af === 'sketch' ? '#F6F5EF' : '#510818',
    fPaBg: this.state.af === 'painting' ? '#510818' : 'transparent',
    fPaFg: this.state.af === 'painting' ? '#F6F5EF' : '#510818',
    fIlBg: this.state.af === 'illustration' ? '#510818' : 'transparent',
    fIlFg: this.state.af === 'illustration' ? '#F6F5EF' : '#510818',

    goHome: go('home'),
    goWorks: () => this.navTo({ view: 'home', tint: null, open: false, fo: false }, 'works'),
    goArt: go('art'),
    goWeb: go('web'),
    goStudy: go('study'),
    goBrand: go('branding'),
    tintOff: () => this.setState({ tint: null }),
    pageTop: () => {
      const el = document.querySelector('#project, #gallery, #fnote') || document.getElementById('top')
      this.scrollToEl(el, true)
    },
    pageTint: '#F6F5EF',
    pageBack: () => {
      const b = document.querySelector('.hn-back')
      if (b) b.click()
    },
    topOp: this.state.showTop && this.state.view !== 'home' ? 1 : 0,
    topVis: this.state.showTop && this.state.view !== 'home' ? 'visible' : 'hidden',
    galleryTitle: gal ? gal.title : '',
    galleryIntro: gal ? gal.intro : '',
    galleryItems: galList.map((it, i) => {
      const rr = it.ratio.split('/').map(Number)
      const lbi = lbList.indexOf(it)
      const gh = {
        ux: ['UI/UX case studies', 'Research, decisions and what changed in the product.'],
        deep: ['Deep dives', 'Topics outside product design that I researched properly.'],
      }[it.group]
      return {
        ...it,
        headOn: !!gh && (i === 0 || galList[i - 1].group !== it.group),
        key: (e) => {
          if (e && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            ;(it.case
              ? openP('cases', 0)
              : view !== 'art'
                ? openP(view, gal.items.indexOf(it))
                : () => this.setState({ lb: lbi }))()
          }
        },
        head: gh ? gh[0] : '',
        headNote: gh ? gh[1] : '',
        metaOn: !!it.meta && view !== 'art',
        rn: (rr[0] / rr[1]).toFixed(3),
        span: view === 'art' && it.case ? '1 / -1' : 'auto',
        br: '0',
        cls: it.case ? 'hn-case' : '',
        cta: 'view project',
        isCase: !!it.case,
        label: '',
        refOn: view === 'art' && !!it.ref,
        refBg: it.ref
          ? it.ref.src
            ? 'center / cover no-repeat url(' + it.ref.src + ')'
            : mix(it.ref.color, 0.35)
          : 'none',
        swatch: it.img ? 'center / cover no-repeat url(' + it.img + ')' : mix(it.color, 0.15),
        tint: view === 'art' ? '#F6F5EF' : mix(it.color, gal.strength),
        enter: () => {
          if (view !== 'art') this.setState({ tint: mix(it.color, gal.strength) })
        },
        clickable: view !== 'art' || !!it.case,
        cursor: 'pointer',
        open: it.case
          ? openP('cases', 0)
          : view !== 'art'
            ? openP(view, gal.items.indexOf(it))
            : () => this.setState({ lb: lbi }),
      }
    }),
    lbOn: this.state.lb !== null && !!lbList[this.state.lb],
    lbRefOn: !!(lbCur && lbCur.ref),
    lbRefBg:
      lbCur && lbCur.ref
        ? lbCur.ref.src
          ? 'center / cover no-repeat url(' + lbCur.ref.src + ')'
          : mix(lbCur.ref.color, 0.35)
        : 'none',
    lbTitle: lbCur ? lbCur.title : '',
    lbMeta: lbCur ? lbCur.meta : '',
    lbSwatch: lbCur
      ? lbCur.img
        ? 'center / contain no-repeat url(' + lbCur.img + '), #F6F5EF'
        : mix(lbCur.color, 0.15)
      : '#F3DCDC',
    lbNoImg: !(lbCur && lbCur.img),
    lbRatio: lbCur ? lbCur.ratio : '1 / 1',
    lbRn: lbCur
      ? lbCur.ratio
          .split('/')
          .map(Number)
          .reduce((a, b) => a / b)
          .toFixed(3)
      : '1',
    lbCount: lbCur ? this.state.lb + 1 + ' of ' + lbList.length : '',
    lbDots: lbList.map((_, k) => ({ on: k === this.state.lb ? '1' : '0' })),
    lbClose: () => this.setState({ lb: null }),
    lbPrev: () => this.setState({ lb: (this.state.lb - 1 + lbList.length) % lbList.length }),
    lbNext: () => this.setState({ lb: (this.state.lb + 1) % lbList.length }),
    lbTs: (e) => {
      this.tx = e.touches && e.touches[0] ? e.touches[0].clientX : null
    },
    lbTe: (e) => {
      const t = e.changedTouches && e.changedTouches[0]
      if (this.tx == null || !t) return
      const d = t.clientX - this.tx
      if (Math.abs(d) > 50)
        this.setState({ lb: (this.state.lb + (d < 0 ? 1 : -1) + lbList.length) % lbList.length })
      this.tx = null
    },
    sceneClick: (e) => {
      if (e && e.target && e.target.closest && e.target.closest('.hsc-res')) return
      this.navTo({ view: 'project', from: 'cases', proj: 0, tint: null, retHome: true }, 'project')
    },
    sceneKey: (e) => {
      if (e && (e.key === 'Enter' || e.key === ' ') && !(e.target.closest && e.target.closest('.hsc-res'))) {
        e.preventDefault()
        this.navTo({ view: 'project', from: 'cases', proj: 0, tint: null, retHome: true }, 'project')
      }
    },
    noteMe: () =>
      this.navTo({ view: 'project', from: 'cases', proj: 0, tint: null, retHome: true }, 'project'),
    noteLili: () => this.openStory && this.openStory(),
    seeChibi: () =>
      this.navTo({ view: 'project', from: 'cases', proj: 0, tint: null, retHome: true }, 'project'),
    projTitle: pj.title,
    projChibiPose: ['cheer', 'peace', 'jump'][(this.state.proj || 0) % 3],
    projChibi: [
      '/assets/characters/chibi-pose-cheer.webp',
      '/assets/characters/chibi-pose-peace.webp',
      '/assets/characters/chibi-pose-jump.webp',
    ][(this.state.proj || 0) % 3],
    projType:
      this.state.from === 'study'
        ? pj.group === 'deep'
          ? 'Deep dive'
          : 'Case study'
        : this.state.from === 'cases'
          ? 'Personal project'
          : 'Project' /* every project detail comes from the project's own entry (CMS fields), with placeholders until filled */,
    /* optional link to the detailed version on Behance: the button appears only when a link is set */
    /* case studies always get the Behance button: the project's own link, or your Behance profile until you add one */
    projBehOn: !!pj.behance,
    projLinks: (pj.links || []).slice(0, 3).map((l) => ({ label: l.label || 'Link', url: l.url || '#' })),
    projLinkCount: String((pj.links || []).slice(0, 3).length),
    projBeh: pj.behance || '#',
    projDuration: pj.duration || '',
    projRole: pj.role || '',
    projYear: pj.year || '',
    projTools: pj.tools || '',
    projSummary: pj.summary || '',
    projSwatch: pj.anim
      ? 'transparent'
      : pj.img
        ? 'center / cover no-repeat url(' + pj.img + ')'
        : mix(pj.color, 0.15),
    projNoImg: !pj.img,
    projAnimOn: !!pj.anim,
    projHeroCls: pj.anim ? 'is-anim' : '',
    projPhOn: !pj.anim,
    animNext: () => {
      const n = document.querySelector('#project .hn-cs')
      if (n)
        n.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start',
        })
    },
    animReplay: () => {
      const el = this.animEl
      if (el && el.dataset.done === '1' && this.animPlay) this.animPlay()
    },
    projSections: (() => {
      const list =
        pj.sections && pj.sections.length
          ? pj.sections
          : pg.kind === 'case' || this.state.from === 'study'
            ? CASE_SECTIONS
            : STORY_SECTIONS
      const pk = this.state.from + ':' + this.state.proj,
        T = this.state.csTab || {},
        P = this.state.csPage || {}
      return list.map((c, k) => {
        const key = pk + ':' + k,
          tabs = c.tabs && c.tabs.length ? c.tabs : null
        const ti = tabs ? Math.min(T[key] || 0, tabs.length - 1) : 0
        const all = (tabs ? tabs[ti].images : c.images) || []
        const PER = tabs ? 12 : 1e6,
          pages = Math.max(1, Math.ceil(all.length / PER)),
          pkey = key + ':' + ti,
          pi = Math.min(P[pkey] || 0, pages - 1)
        const ims = all.slice(pi * PER, pi * PER + PER)
        const setPage = (v) => this.setState({ csPage: { ...(this.state.csPage || {}), [pkey]: v } })
        return {
          num: String(k + 1).padStart(2, '0'),
          title: c.title || '',
          text: c.text || '',
          cls: k === list.length - 1 ? 'hn-cs-last' : '',
          hasTabs: !!tabs,
          tabs: (tabs || []).map((t, j) => ({
            name: t.name,
            on: j === ti ? 'true' : 'false',
            go: () => this.setState({ csTab: { ...(this.state.csTab || {}), [key]: j } }),
          })),
          pagesOn: pages > 1,
          pageLabel: String(pi + 1).padStart(2, '0') + ' / ' + String(pages).padStart(2, '0'),
          prevOff: pi === 0 ? 'true' : 'false',
          nextOff: pi >= pages - 1 ? 'true' : 'false',
          prev: () => {
            if (pi > 0) setPage(pi - 1)
          },
          next: () => {
            if (pi < pages - 1) setPage(pi + 1)
          },
          capOn: ims.some((im) => !!im.caption) ? 'true' : 'false',
          n: String(Math.min(ims.length, 4)),
          images: ims.map((im) => ({
            src: im.src || '',
            imgOn: im.src ? 'yes' : '',
            alt: im.alt || '',
            label: im.src ? '' : im.label || im.alt || '',
            caption: im.caption || '',
            capOn: !!im.caption,
          })),
        }
      })
    })(),
    projBack: this.state.retHome ? 'about me' : pg.title,
    projNavOn: !!(pjP || pjN),
    projPrevOff: pjP ? 'false' : 'true',
    projNextOff: pjN ? 'false' : 'true',
    projBackGo: this.state.retHome
      ? () => this.navTo({ view: 'home', tint: null, retHome: false }, 'top')
      : go(this.state.from === 'cases' ? 'art' : this.state.from),
    projNextTitle: pjN ? pjN.it.title : '',
    projNextGo: pjN ? openP(this.state.from, pjN.k) : () => {},
    projPrevTitle: pjP ? pjP.it.title : '',
    projPrevGo: pjP ? openP(this.state.from, pjP.k) : () => {},
    open,
    toggle: () => {
      const b = document.querySelector('.hn-menu-btn')
      if (b) {
        const r = b.getBoundingClientRect(),
          st = document.documentElement.style
        st.setProperty('--mb-top', r.top + 'px')
        st.setProperty('--mb-right', window.innerWidth - r.right + 'px')
        st.setProperty('--mb-w', r.width + 'px')
        st.setProperty('--mb-h', r.height + 'px')
      }
      this.setState({ open: !open })
    },
    popOn,
    popToggle: () => {
      /* opening the head: hide the flying Lili in the same instant (she is "inside" now), so she never
         flashes in front of the face while the head opens */
      const G = document.getElementById('hn-guide')
      if (!popOn && G && G.style.opacity !== '0' && G.dataset.into === '1') G.style.opacity = '0'
      this.setState({ pop: !popOn })
    },
    faceCls: popOn ? 'is-popped' : '',
    noop: () => {},
    worksPrev: () => {
      const el = document.getElementById('works-track')
      if (el) el.scrollBy({ left: -el.clientWidth * 0.8, behavior: 'smooth' })
    },
    worksNext: () => {
      const el = document.getElementById('works-track')
      if (el) el.scrollBy({ left: el.clientWidth * 0.8, behavior: 'smooth' })
    },
    popLabel: popOn ? 'Close my head' : 'Peek inside my head',
    popHint:
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: none), (max-width: 680px)').matches
        ? 'tap my head'
        : 'click my head',
    hintCls: popOn ? 'is-hidden' : '',
    doodles,
    faceTf: popOn ? 'translate(-50%, -50%) scale(1.05) rotate(-3deg)' : 'translate(-50%, -50%)',
    splashOn: !!this.state.splash,
    comicOn: !!this.state.comic,
    guideOn: view === 'home' && this.state.enter === 'done' && !this.state.splash && !this.state.open,
    guideMsg:
      {
        land: this.props.content.COPY.liliHello,
        land2: this.props.content.COPY.liliTook,
        took: this.props.content.COPY.liliTook,
        works: this.props.content.COPY.liliWorks,
        notes: this.props.content.COPY.liliNotes,
      }[this.state.gsec || 'land'] || '',
    guideSay:
      this.state.gsay && ['land', 'land2', 'took', 'works', 'notes'].indexOf(this.state.gsec || 'land') >= 0
        ? 'true'
        : 'false',
    guideCls:
      (this.state.gsec || 'land') === 'land'
        ? 'wave'
        : this.state.gsec === 'took' && !this.state.gsay
          ? 'walk'
          : '',
    guideTap: () => this.guideShow && this.guideShow(),
    topCls:
      this.state.enter === 'pre' ? 'hn-drawing hn-pre' : this.state.enter === 'draw' ? 'hn-drawing' : '',
    hdrCls: (this.state.enter === 'pre' ? 'hn-pre-h ' : '') + (this.state.view !== 'home' ? 'hn-inner' : ''),
    hdrBackOn: this.state.view !== 'home' && !this.state.lb,
    hdrBackLabel:
      this.state.view === 'note'
        ? 'field notes'
        : this.state.view === 'project'
          ? this.state.retHome
            ? 'about me'
            : (GAL[this.state.from === 'cases' ? 'art' : this.state.from] || {}).title || 'back'
          : 'all works',
    hdrBack: () => {
      const b = document.querySelector('.hn-back')
      if (b) b.click()
    },
    splashSkip: () => this.skipSplash && this.skipSplash(),
    skipLabel: this.state.storyOnly ? 'Close' : 'Skip story',
    openStory: () => this.openStory && this.openStory(),
    storyCls: this.state.pop && !this.state.splash ? '' : 'is-hidden',
    introOn: this.state.intro !== 'done',
    introBgOpacity: this.state.intro === 'big' ? '1' : '0',
    introTransform:
      this.state.intro === 'big'
        ? 'translate(calc(50vw - 33px - 50%), calc(50vh - 16px - 50%)) scale(3)'
        : 'translate(0px, 0px) scale(1)',
    logoOpacity: this.state.intro === 'done' ? '1' : '0',
    close,
    panelClip:
      'circle(' +
      (open ? '150%' : '0px') +
      ' at calc(100% - var(--mb-right, 32px) - var(--mb-w, 100px) / 2) calc(var(--mb-top, 16px) + var(--mb-h, 44px) / 2))',
    panelRadius: open ? '0px' : '60% 50%',
    panelVis: open ? 'visible' : 'hidden',
    visDelay: open ? '0s' : '0.75s',
    dash: open ? '0' : '600',
    dashDelay: open ? '0.45s' : '0s',
    menu: items
      .filter((m) => m.href !== '#notes' || SITE.notes.length > 0)
      .map((m, i) => ({ ...m, num: String(i + 1).padStart(2, '0') }))
      .map((m, i) => ({
        ...m,
        go: (e) => {
          if (e && e.preventDefault) e.preventDefault()
          this.navTo({ open: false, view: 'home', tint: null }, m.href.slice(1))
        },
        opacity: open ? '1' : '0',
        shift: open ? 'translateX(0)' : 'translateX(40px)',
        delay: open ? 0.2 + i * 0.08 + 's' : '0s',
      })),
    hasNotes: SITE.notes.length > 0,
    noteCover: ((NOTE.sections || []).flatMap((s) => s.photos || []).find((p) => p.src) || {}).src || '',
  }
}

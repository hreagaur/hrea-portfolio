/* Field notes / art: the last section is shortened so it ends flush with the footer.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupFitLast() {
  /* the last section of a field note / the last row of art is shortened so that, with prev/next and the footer, it fills exactly one screen:
   the footer is always visible on the final scroll */
  this.fitLast = () => {
    const hb = document.querySelector('header')
    const hh = hb ? hb.getBoundingClientRect().height : 72
    const fn = document.getElementById('fnote')
    if (fn) {
      const secs = fn.querySelectorAll('.hn-jsec')
      const last = secs[secs.length - 1]
      if (last) {
        let tail = 0,
          n = last.parentElement.nextElementSibling
        while (n) {
          tail += n.getBoundingClientRect().height
          n = n.nextElementSibling
        }
        last.style.minHeight = '' /* field notes now read as one continuous page */
      }
    }
    /* case studies / web & ui / branding lists: every project is one screen (picture + title together).
     The first one shares the screen with the page title and tabs; the last one leaves room for the footer. */
    const gl = document.querySelector('#gallery:not(.hn-art)')
    if (gl) {
      const gf = [...gl.querySelectorAll('figure')],
        top = gl.firstElementChild,
        ft = gl.querySelector('footer')
      const th = top ? top.getBoundingClientRect().height : 0,
        fh = ft ? ft.getBoundingClientRect().height : 0,
        vh = this.stableVh ? this.stableVh() : window.innerHeight
      gf.forEach((f, i) => {
        const h = vh - hh - (i === 0 ? th : 0) - (i === gf.length - 1 ? fh : 0)
        f.style.setProperty('height', Math.max(300, Math.round(h)) + 'px', 'important')
      })
    }
    const pj = document.getElementById('project')
    /* first screen of a project = title + details + cover image, ending exactly at the bottom of the screen,
     so section 01 starts on the next scroll instead of peeking in half-cut */
    const hero = pj && pj.querySelector('.hn-proj-hero')
    if (hero) {
      let above = 0,
        n = hero.previousElementSibling
      while (n) {
        if (getComputedStyle(n).display !== 'none') above += n.getBoundingClientRect().height
        n = n.previousElementSibling
      }
      /* on very short screens (a phone held sideways) the cover keeps a usable size even if the first screen then scrolls */
      hero.style.height = 'max(220px, calc(100svh - ' + Math.round(hh + above) + 'px))'
    }
    if (pj) {
      const secs = pj.querySelectorAll('.hn-cs')
      const last = secs[secs.length - 1]
      if (last) {
        let tail = 0,
          n = last.nextElementSibling
        while (n) {
          if (getComputedStyle(n).display !== 'none') tail += n.getBoundingClientRect().height
          n = n.nextElementSibling
        }
        last.style.removeProperty('min-height') /* case studies now read as one continuous page */
      }
    }
    const art = document.querySelector('#gallery.hn-art')
    if (art) {
      const figs = [...art.querySelectorAll('figure')]
      /* only re-measure when something that changes the rows changed (screen size, filter, number of artworks);
       re-measuring on every update moved the snap points mid-scroll and made scrolling jump */
      const artKey =
        window.innerWidth +
        'x' +
        window.innerHeight +
        '|' +
        figs.length +
        '|' +
        figs.map((f) => f.getAttribute('aria-label')).join(',')
      const missing = window.innerWidth > 680 && figs.some((f) => !f.style.minHeight)
      if (art.dataset.fitKey !== artKey || missing) {
        art.dataset.fitKey = artKey
        figs.forEach((f) => {
          f.style.removeProperty('min-height')
          f.style.removeProperty('scroll-snap-align')
        })
        art.style.removeProperty('--artpic')
        if (figs.length && window.innerWidth > 680) {
          /* screens of artwork rows: the first screen = title block + its rows; every later screen = its rows;
         the last screen's rows leave room for the footer. Portrait tablets fit 2 rows per screen, everything else 1. */
          const R = window.innerWidth <= 1024 && window.innerHeight > window.innerWidth ? 2 : 1
          const avail = window.innerHeight - hh
          const head = art.querySelector(':scope > div')
          const headH = head ? head.getBoundingClientRect().height : 0
          const foot = art.querySelector('footer')
          const tail = foot ? foot.getBoundingClientRect().height : 0
          /* group the cards into rows BEFORE changing any heights (heights move the later rows) */
          const rowMap = new Map()
          figs.forEach((f) => {
            const t = Math.round(f.getBoundingClientRect().top)
            if (!rowMap.has(t)) rowMap.set(t, [])
            rowMap.get(t).push(f)
          })
          const rowsArr = [...rowMap.keys()].sort((a, b) => a - b).map((t) => rowMap.get(t))
          const groups = []
          for (let i = 0; i < rowsArr.length; i += R) groups.push(rowsArr.slice(i, i + R))
          let minRow = Infinity
          groups.forEach((g, gi) => {
            const T = avail - (gi === 0 ? headH : 0) - (gi === groups.length - 1 ? tail : 0)
            const rowH = Math.floor(T / g.length)
            minRow = Math.min(minRow, rowH)
            g.forEach((row, ri) =>
              row.forEach((f) => {
                f.style.setProperty('min-height', rowH + 'px', 'important')
                f.style.setProperty('scroll-snap-align', gi > 0 && ri === 0 ? 'start' : 'none', 'important')
              }),
            )
          })
          /* every artwork the same size: as big as the tightest row allows (title and padding below it) */
          art.style.setProperty('--artpic', Math.max(140, minRow - 116) + 'px')
        }
      }
    }
  }
  window.addEventListener('resize', () => requestAnimationFrame(this.fitLast))
}

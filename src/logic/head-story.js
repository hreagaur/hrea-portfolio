/* Inside my head: "Who is Lili?" finds a free spot once the doodles have popped out.
   Runs once when the page mounts; `this` is the Site component. */
export default function setupHeadStory() {
  /* "Who is Lili?" finds a free spot once the doodles have popped out: it tries the top-right, then under the title,
   then the bottom corners, and takes the first place that touches no doodle, no face, no title and not Lili */
  this.placeStory = () => {
    const sec = document.getElementById('head'),
      st = sec && sec.querySelector('.hn-story'),
      cl = st && st.querySelector('.hn-cloud')
    if (!st || !cl || !this.state.pop) return
    ;['left', 'top', 'right'].forEach((k) => st.style.removeProperty(k))
    const S = sec.getBoundingClientRect(),
      C = cl.getBoundingClientRect(),
      w = C.width,
      h = C.height,
      m = 10
    const obs = [...sec.querySelectorAll('div[aria-hidden="true"].hn-anim')]
      .filter((d) => +getComputedStyle(d).opacity > 0.3)
      .map((d) => d.getBoundingClientRect())
    const face = document.getElementById('hn-face')
    if (face) obs.push(face.getBoundingClientRect())
    const t = sec.querySelector('h2')
    if (t) {
      const rg = document.createRange()
      rg.selectNodeContents(t)
      ;[...rg.getClientRects()].forEach((r) => obs.push(r))
    }
    const g = document.querySelector('#hn-guide img')
    if (g) obs.push(g.getBoundingClientRect())
    const pad = window.innerWidth <= 680 ? 20 : Math.max(32, S.width * 0.0833 + 32),
      tb = t ? t.getBoundingClientRect().bottom - S.top : 120
    const cands = [
      [C.left - S.left, C.top - S.top],
      [S.width - pad - w, 24],
      [pad, tb + 16],
      [pad, S.height - h - 24],
      [S.width - pad - w, S.height - h - 24],
      [(S.width - w) / 2, S.height - h - 24],
      [pad, 24],
    ]
    const free = (x, y) =>
      x >= 4 &&
      y >= 4 &&
      x + w <= S.width - 4 &&
      y + h <= S.height - 4 &&
      !obs.some(
        (r) =>
          S.left + x < r.right + m &&
          S.left + x + w > r.left - m &&
          S.top + y < r.bottom + m &&
          S.top + y + h > r.top - m,
      )
    let ok = cands.find(([x, y]) => free(x, y))
    /* no preset spot is free: search the whole section, top-right first */
    if (!ok) {
      outer: for (let y = 16; y + h <= S.height - 4; y += 12)
        for (let x = S.width - pad - w; x >= 4; x -= 12)
          if (free(x, y)) {
            ok = [x, y]
            break outer
          }
    }
    /* still nothing (very cramped screens): keep the default spot and fade out the doodles that would sit on it */
    if (!ok) {
      const P = [C.left - S.left, C.top - S.top]
      sec.querySelectorAll('div[aria-hidden="true"].hn-anim').forEach((d) => {
        const r = d.getBoundingClientRect()
        if (
          S.left + P[0] < r.right + m &&
          S.left + P[0] + w > r.left - m &&
          S.top + P[1] < r.bottom + m &&
          S.top + P[1] + h > r.top - m
        )
          d.style.setProperty('visibility', 'hidden')
      })
      return
    }
    if (ok && (ok[0] !== cands[0][0] || ok[1] !== cands[0][1])) {
      st.style.setProperty('left', Math.round(ok[0]) + 'px', 'important')
      st.style.setProperty('right', 'auto', 'important')
      st.style.setProperty('top', Math.round(ok[1]) + 'px', 'important')
    }
  }
  window.addEventListener('resize', () => {
    if (this.state.pop) setTimeout(() => this.placeStory && this.placeStory(), 120)
  })
}

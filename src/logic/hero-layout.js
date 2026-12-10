/* About me: sizes the hero to the screen; keyboard (Esc closes the menu).
   Runs once when the page mounts; `this` is the Site component. */
export default function setupHeroLayout() {
  this.layoutHero = () => {
    const ab = document.getElementById('top')
    if (ab && ab.offsetHeight) {
      const hd = ab.querySelector('.hn-about2-head'),
        mqe = ab.querySelector('.hn-mq')
      if (hd) ab.style.setProperty('--hn-hh', hd.offsetHeight + 'px')
      if (mqe) ab.style.setProperty('--hn-mqh', mqe.offsetHeight + 'px')
    }
    if (document.fonts && !this._fw) {
      this._fw = 1
      document.fonts.ready.then(() => this.layoutHero && this.layoutHero())
    }
    const hero = document.getElementById('hero'),
      sp = document.getElementById('hn-sprite')
    if (!hero || !sp) return
    const W = hero.clientWidth * (window.innerWidth <= 680 ? 1 : 0.833),
      H = hero.clientHeight
    let sw = window.innerWidth <= 680 ? W * 0.96 : W * 0.82
    sw = Math.min(sw, H * 0.8 * 2.4)
    sp.style.setProperty('width', sw + 'px', 'important')
    sp.style.bottom = (H - sw / 2.4) / 2 + 'px'
  }
  this.heroT = setTimeout(this.layoutHero, 60)
  window.addEventListener('resize', this.layoutHero)
  // (snap settings are refreshed on resize by logic/navigation.js, once the resizing stops)
  this.onKey = (e) => {
    if (e.key === 'Escape' && this.state.open && this.state.lb === null) {
      this.setState({ open: false })
      const mb = document.querySelector('.hn-menu-btn')
      if (mb) mb.focus()
      return
    }
    if (this.state.lb === null) return
    if (e.key === 'Escape') this.setState({ lb: null })
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const n = document.querySelectorAll('#gallery figure:not(.hn-case)').length || 1
      this.setState({ lb: (this.state.lb + (e.key === 'ArrowRight' ? 1 : -1) + n) % n })
    }
  }
  window.addEventListener('keydown', this.onKey)
}

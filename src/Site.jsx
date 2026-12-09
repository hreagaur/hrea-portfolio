/* eslint-disable */
// Page logic, ported 1:1 from the design (state, navigation, splash, animations).
// Content comes in through props.content (see content/).
import React from 'react'
import Markup from './Markup'
import setupAboutScene from './logic/about-scene'
import setupHeadStory from './logic/head-story'
import setupFitLast from './logic/fit-last'
import setupStamp from './logic/stamp'
import setupChibiAnimation from './logic/chibi-animation'
import setupLiliGuide from './logic/lili-guide'
import setupHomeEntrance from './logic/home-entrance'
import setupSplash from './logic/splash'
import setupNavigation from './logic/navigation'
import setupHeroLayout from './logic/hero-layout'
import setupCursor from './logic/cursor'
import setupFitBio from './logic/fit-bio'
import setupWheelStep from './logic/wheel-step'
import renderVals from './logic/view'
import { TOOLS } from './content/tools'

export default class Site extends React.Component {
  render() {
    return (
      <Markup
        v={{
          ...this.renderVals(),
          cms: this.props.content.CMS || {},
          copy: this.props.content.COPY,
          tools: (this.props.content.CMS || {}).tools?.length ? this.props.content.CMS.tools : TOOLS,
        }}
      />
    )
  }

  constructor(props) {
    super(props)
    let splash = true,
      comic = true
    /* COMIC_ALWAYS: true = the comic plays on every load (review mode). Set to false for launch: then it plays on a first visit and again after 14 days, otherwise only the journey. */
    const COMIC_ALWAYS = false
    /* the story is optional now: every visit starts with the short journey; the comic opens from "Inside my head" (or #story) */
    try {
      comic = /(^|#)story$/.test(location.hash)
    } catch (e) {
      comic = false
    }
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) splash = false
    } catch (e) {}
    this.state = {
      splash,
      comic,
      storyOnly: false,
      enter: splash ? 'pre' : 'done',
      open: false,
      intro: 'done',
      pop: false,
      view: 'home',
      tint: null,
      proj: 0,
      from: 'web',
      note: 0,
      af: 'all',
      lb: null,
    }
  }
  componentDidMount() {
    setupAboutScene.call(this)
    setupHeadStory.call(this)
    setupFitLast.call(this)
    setupStamp.call(this)
    setupChibiAnimation.call(this)
    setupLiliGuide.call(this)
    setupHomeEntrance.call(this)
    setupSplash.call(this)
    setupNavigation.call(this)
    setupHeroLayout.call(this)
    setupCursor.call(this)
    setupFitBio.call(this)
    setupWheelStep.call(this)
  }
  componentDidUpdate(prevProps, prevState) {
    if (this.fitBio) requestAnimationFrame(this.fitBio)
    if (this.bindAnim) this.bindAnim()
    if (this.placeChibi) requestAnimationFrame(this.placeChibi)
    if (prevState && prevState.view === 'home' && this.state.view !== 'home') {
      const art = document.querySelector('#top .hn-about2-art')
      if (art) {
        art.classList.remove('hsc-ready')
        delete art.dataset.hscWait
      }
    }
    if (prevState && prevState.view !== this.state.view && this.state.view === 'home' && this.readyChibi) {
      requestAnimationFrame(() => this.readyChibi && this.readyChibi())
    }
    if (prevState && prevState.view !== this.state.view && this.state.view === 'home' && this.placeChibi) {
      ;[60, 250, 700].forEach((t) => setTimeout(() => this.placeChibi && this.placeChibi(), t))
    }
    if (this.readyChibi) this.readyChibi()
    if (prevState && !prevState.pop && this.state.pop) {
      setTimeout(() => this.placeStory && this.placeStory(), 1150)
    }
    if (prevState && prevState.pop && !this.state.pop) {
      document
        .querySelectorAll('#head div[aria-hidden="true"].hn-anim')
        .forEach((d) => d.style.removeProperty('visibility'))
    }
    if (this.fitLast) requestAnimationFrame(this.fitLast)
    if (this.bindStamp) this.bindStamp()
    if (prevState && prevState.lb !== this.state.lb)
      document.documentElement.style.overflow = this.state.lb !== null ? 'hidden' : ''
    if (prevState && prevState.view !== this.state.view && this.state.view === 'home')
      setTimeout(() => this.layoutHero && this.layoutHero(), 60)
    if (
      prevState &&
      (prevState.view !== this.state.view ||
        prevState.from !== this.state.from ||
        prevState.proj !== this.state.proj)
    )
      setTimeout(() => this.updStep && this.updStep(), 150)
    if (prevState && prevState.view !== this.state.view) {
      this.watchTint()
      setTimeout(() => this.setupSnap && this.setupSnap(), 120)
    }
  }
  watchTint() {
    if (this.io) {
      this.io.disconnect()
      this.io = null
    }
    const v = this.state.view
    if (v === 'home' || v === 'project' || v === 'art') return
    if (typeof window === 'undefined' || !window.IntersectionObserver) return
    if (!window.matchMedia('(hover: none), (max-width: 680px)').matches) return
    setTimeout(() => {
      const figs = document.querySelectorAll('#gallery figure')
      if (!figs.length) return
      this.io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting && en.intersectionRatio >= 0.55)
              this.setState({ tint: en.target.getAttribute('data-tint') })
          })
        },
        { threshold: [0.55] },
      )
      figs.forEach((f) => this.io.observe(f))
    }, 60)
  }
  heroShow(e, f) {
    ;[...e.children].forEach((c, n) => {
      c.style.transition = 'none'
      c.style.opacity = n === f ? '1' : '0'
    })
    e.classList.remove('hn-pop')
    void e.offsetWidth
    e.classList.add('hn-pop')
  }
  componentWillUnmount() {
    if (this.stampIO) this.stampIO.disconnect()
    cancelAnimationFrame(this.gLoop)
    clearTimeout(this.gHide)
    clearTimeout(this.gTookT)
    clearTimeout(this.gHop)
    document.removeEventListener('scroll', this.updStep, true)
    window.removeEventListener('resize', this.layoutHero)
    window.removeEventListener('keydown', this.onKey)
    clearTimeout(this.snapT)
    clearTimeout(this.navT1)
    clearTimeout(this.navT2)
    cancelAnimationFrame(this.navR)
    window.removeEventListener('resize', this.setupSnap)
    if (this.io) this.io.disconnect()
    window.removeEventListener('mousemove', this.onMove)
    document.removeEventListener('mouseleave', this.onLeave)
    clearTimeout(this.t1)
    clearTimeout(this.t2)
  }
  renderVals() {
    return renderVals.call(this)
  }
}

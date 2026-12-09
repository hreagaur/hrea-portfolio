import React from 'react'
import './Markup.css'
import About from './sections/About'
import BackToTop from './sections/BackToTop'
import Cursor from './sections/Cursor'
import FieldNotePage from './sections/FieldNotePage'
import FieldNotes from './sections/FieldNotes'
import Gallery from './sections/Gallery'
import Guide from './sections/Guide'
import Header from './sections/Header'
import InsideMyHead from './sections/InsideMyHead'
import Intro from './sections/Intro'
import Lightbox from './sections/Lightbox'
import Menu from './sections/Menu'
import MenuScrim from './sections/MenuScrim'
import Project from './sections/Project'
import SayHi from './sections/SayHi'
import Splash from './sections/Splash'
import Works from './sections/Works'

/** The whole page. `v` is what Site.renderVals() returns. */
export default function Markup({ v }) {
  return (
    <>
      <div className="hn-page page-div-1">
        {' '}
        <Splash v={v} /> <Header v={v} />{' '}
        {v.isHome ? (
          <>
            {' '}
            <About v={v} /> <Works v={v} /> <FieldNotes v={v} /> <InsideMyHead v={v} /> <SayHi v={v} />{' '}
          </>
        ) : null}{' '}
        {v.inGallery ? (
          <>
            {' '}
            <Gallery v={v} />{' '}
          </>
        ) : null}{' '}
        {v.inProject ? (
          <>
            {' '}
            <Project v={v} />{' '}
          </>
        ) : null}{' '}
        {v.inNote ? (
          <>
            {' '}
            <FieldNotePage v={v} />{' '}
          </>
        ) : null}{' '}
      </div>
      <Guide v={v} />
      <BackToTop v={v} />
      <Lightbox v={v} />
      <MenuScrim v={v} />
      <Menu v={v} />
      <Intro v={v} />
      <Cursor v={v} />
    </>
  )
}

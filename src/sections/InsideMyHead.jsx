import React from 'react'
import './InsideMyHead.css'

/** Inside my head: face, skull lens, doodles. */
export default function InsideMyHead({ v }) {
  return (
    <>
      <section id="head" aria-label="Inside my head" className="hn-snap hn-gutter inside-my-head-section-1">
        <div className="inside-my-head-div-1">
          {' '}
          <span className="inside-my-head-span-1">{v.copy.headKicker}</span>{' '}
          <h2 className="inside-my-head-h2-1">
            {v.copy.headTitle}
            <span className="inside-my-head-span-2">.</span>
          </h2>
        </div>{' '}
        {(v.doodles || []).map((d, $index) => (
          <React.Fragment key={$index}>
            <div
              aria-hidden="true"
              className="hn-anim hn-dd inside-my-head-div-2"
              data-lbl={d?.lbl}
              data-side={d?.side}
              data-lab={d?.lab}
              style={{
                '--dds': d?.sz,
                left: d?.l,
                top: d?.t,
                transform: d?.tf,
                opacity: d?.o,
                transition: `left 0.62s cubic-bezier(0.2,1.15,0.35,1) ${d?.d ?? ''}, top 0.62s cubic-bezier(0.3,1.45,0.5,1) ${d?.d ?? ''}, transform 0.62s cubic-bezier(0.34,1.7,0.5,1) ${d?.d ?? ''}, opacity 0.12s ease ${d?.d ?? ''}`,
              }}
            >
              <img src={d?.src} alt="" loading="lazy" decoding="async" draggable="false" />
            </div>
          </React.Fragment>
        ))}{' '}
        <button
          id="hn-face"
          type="button"
          onTouchStart={v.noop}
          onClick={v.popToggle}
          aria-pressed={v.popOn}
          aria-label={v.popLabel}
          className={`hn-anim ${v.faceCls ?? ''} inside-my-head-button-1`}
          style={{
            transform: v.faceTf,
          }}
        >
          <img
            src="/assets/04-inside-my-head/head-face-photo-720w.webp"
            srcSet="/assets/04-inside-my-head/head-face-photo-400w.webp 400w, /assets/04-inside-my-head/head-face-photo-720w.webp 720w"
            sizes="(max-width: 680px) 85vw, (max-width: 1100px) 35vw, 30vw"
            loading="lazy"
            decoding="async"
            alt=""
            className="inside-my-head-img-1"
          />
          <div id="hn-skull" className="inside-my-head-div-3">
            <img
              src="/assets/04-inside-my-head/head-skull-720w.webp"
              srcSet="/assets/04-inside-my-head/head-skull-400w.webp 400w, /assets/04-inside-my-head/head-skull-720w.webp 720w"
              sizes="(max-width: 680px) 85vw, (max-width: 1100px) 35vw, 30vw"
              loading="lazy"
              decoding="async"
              alt=""
              className="inside-my-head-img-2"
            />
            <img
              className="hn-creature inside-my-head-img-3"
              src="/assets/04-inside-my-head/head-lili-on-brain.webp"
              loading="lazy"
              decoding="async"
              alt=""
            />
          </div>
        </button>{' '}
        <div className={`hn-hint ${v.hintCls ?? ''}`} aria-hidden="true">
          <span className="hn-cloud">{v.popHint}</span>
          <i className="hn-dot hn-dot1" />
          <i className="hn-dot hn-dot2" />
        </div>
      </section>
    </>
  )
}

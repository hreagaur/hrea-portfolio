import React from 'react'
import './About.css'
import Rich from '../content/Rich'

/** About me (first screen of the homepage). */
export default function About({ v }) {
  return (
    <>
      <section
        id="top"
        className={`hn-snap hn-gutter hn-about2 ${v.topCls ?? ''} about-section-1`}
        aria-label="About Hrea"
      >
        <div className="hn-about2-head about-div-1">
          <div className="about-div-2">
            <span className="about-span-1">{v.copy.aboutKicker}</span>
            <h2 className="about-h2-1">
              {v.copy.aboutTitle}
              <span className="about-span-2">.</span>
            </h2>
          </div>
          <div className="hn-about2-tag about-div-3">
            <ul className="hn-roles" aria-label="What I do">
              {(v.copy.roles || []).map((r, k) => (
                <li key={k}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hn-roles-band">
          <ul className="hn-roles hn-roles-row" aria-label="What I do">
            {(v.copy.roles || []).map((r, k) => (
              <li key={k}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="hn-about2-body about-div-4">
          <div className="about-div-5">
            <p className="about-p-1">
              {v.cms.bio ? (
                <Rich text={v.cms.bio} />
              ) : (
                <>
                  I’m Hrea Gaur (<em>Rea</em>, not H-rea), a UI/UX{' '}
                  <strong className="about-strong-1">designer who speaks developer</strong>. I started out
                  building React interfaces from other people’s designs, but soon found myself more interested
                  in the design behind them. I wanted to understand how people interact with interfaces, what
                  makes them easy to use and what makes a good experience. That curiosity led me to UI/UX
                  design. Now I design interfaces in Figma, bring them to life with code, and fill sketchbooks
                  with everything in between, all from my desk in Mangaluru.
                </>
              )}
            </p>
          </div>
          <div className="hn-about2-art about-div-6">
            <div
              className="hsc"
              role="img"
              aria-label="Hrea’s chibi sketching wireframes on a beanbag, with a laptop, a sleeping cat, coffee and a pinned resume"
            >
              <span className="hsc-vine" />
              <span className="hsc-tail" />
              <img
                className="hsc-head"
                src="/assets/01-about/about-chibi-head-794w.webp"
                srcSet="/assets/01-about/about-chibi-head-450w.webp 450w, /assets/01-about/about-chibi-head-794w.webp 794w"
                sizes="(max-width: 680px) 66vw, 18vw"
                alt=""
                decoding="async"
                draggable="false"
              />
              <img
                className="hsc-base"
                src="/assets/01-about/about-chibi-beanbag-1058w.webp"
                srcSet="/assets/01-about/about-chibi-beanbag-600w.webp 600w, /assets/01-about/about-chibi-beanbag-1058w.webp 1058w"
                sizes="(max-width: 680px) 87vw, 24vw"
                alt=""
                decoding="async"
                draggable="false"
              />
              <span className="hsc-l1" />
              <span className="hsc-l2" />
              <span className="hsc-l3" />
              <svg className="hsc-steam" viewBox="0 30 1083 1335" aria-hidden="true">
                <g className="hsc-wisp about-g-1">
                  <path
                    d="M806,1158 c-8,-10 8,-18 0,-28 c-8,-10 8,-18 0,-28 c-8,-10 8,-18 0,-28"
                    className="about-g-1"
                  />
                </g>
                <g className="hsc-wisp about-g-2">
                  <path
                    d="M823,1158 c-8,-10 8,-18 0,-28 c-8,-10 8,-18 0,-28 c-8,-10 8,-18 0,-28"
                    className="about-g-2"
                  />
                </g>
                <g className="hsc-wisp about-g-3">
                  <path
                    d="M840,1158 c-8,-10 8,-18 0,-28 c-8,-10 8,-18 0,-28 c-8,-10 8,-18 0,-28"
                    className="about-g-3"
                  />
                </g>
              </svg>
              <span className="hsc-star hsc-s1">
                <i />
              </span>
              <span className="hsc-star hsc-d1">
                <i />
              </span>
              <span className="hsc-star hsc-p1">
                <i />
              </span>
              <span className="hsc-star hsc-s2">
                <i />
              </span>
              <span className="hsc-star hsc-p2">
                <i />
              </span>
              <span className="hsc-star hsc-d2">
                <i />
              </span>
              <span className="hsc-star hsc-p3">
                <i />
              </span>
              <span className="hsc-star hsc-d3">
                <i />
              </span>
              <span className="hsc-star hsc-s3">
                <i />
              </span>
              <span className="hsc-star hsc-s4">
                <i />
              </span>
              <span className="hsc-star hsc-d4">
                <i />
              </span>
              <span className="hsc-star hsc-s5">
                <i />
              </span>
              <span className="hsc-star hsc-s6">
                <i />
              </span>
              <span className="hsc-star hsc-oo">
                <i />
              </span>
              <a className="hsc-res" href={v.resumeUrl} download aria-label="Download my resume (PDF)">
                <span className="hsc-paper" />
                <span className="hsc-pin" />
              </a>
            </div>
            <span className="hsc-floor2" aria-hidden="true" />
            <div className="hn-stars" aria-hidden="true">
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.6l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.8l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
              <i className="hn-star hn-star-x">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 1.5c.6 4.9 2.3 7.6 7 9-4.7 1.4-6.4 4.1-7 9-.6-4.9-2.3-7.6-7-9 4.7-1.4 6.4-4.1 7-9z" />
                </svg>
              </i>
            </div>
            <button
              type="button"
              className="hsc-note hsc-note-me"
              onClick={v.noteMe}
              aria-label="Me! See how I drew my avatar"
            >
              <img
                src="/assets/01-about/about-note-me-322w.webp"
                srcSet="/assets/01-about/about-note-me-160w.webp 160w, /assets/01-about/about-note-me-322w.webp 322w"
                sizes="90px"
                alt=""
                decoding="async"
                draggable="false"
              />
            </button>
            <button
              type="button"
              className="hsc-note hsc-note-lili"
              onClick={v.noteLili}
              aria-label="Lili who? Read her story"
            >
              <img
                src="/assets/01-about/about-note-lili-who-280w.webp"
                srcSet="/assets/01-about/about-note-lili-who-140w.webp 140w, /assets/01-about/about-note-lili-who-280w.webp 280w"
                sizes="90px"
                alt=""
                decoding="async"
                draggable="false"
              />
            </button>
          </div>
        </div>
        <div className="hn-mq about-div-7" aria-label="Tools I use">
          <ul className="hn-mq-track about-ul-1">
            {[...v.tools, ...v.tools].map((tl, k) => (
              <li
                key={k}
                className="hn-tool about-li-1"
                title={tl.name}
                aria-hidden={k >= v.tools.length ? 'true' : undefined}
              >
                <img src={tl.logo} alt="" width="26" height="26" decoding="async" className="about-img-1" />
                <span className="about-span-3">{tl.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

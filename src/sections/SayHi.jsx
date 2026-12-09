import React from 'react'
import './SayHi.css'

/** Say hi + footer. */
export default function SayHi({ v }) {
  return (
    <>
      <section id="contact" className="hn-snap hn-gutter say-hi-section-1">
        <div className="hn-contact-grid say-hi-div-1">
          <div className="hn-contact-main say-hi-div-2">
            <div className="say-hi-div-3">
              <div className="say-hi-div-4">
                <div>
                  {' '}
                  <span className="say-hi-span-1">{v.copy.sayhiKicker}</span>{' '}
                  <h2 className="say-hi-h2-1">
                    {v.copy.sayhiTitle}
                    <span className="say-hi-span-2">?</span>
                  </h2>
                </div>
                <a href={v.resumeUrl} download className="hn-resume hn-resume-main say-hi-a-1">
                  <span className="say-hi-span-3">{v.cms.resumeLabel || 'my resume'}</span>
                  <span className="say-hi-span-4">PDF · 2026</span>
                </a>
              </div>{' '}
              <a href={v.emailHref} className="hn-email say-hi-a-2">
                {v.emailText}
              </a>
            </div>
            <nav aria-label="Elsewhere" className="say-hi-nav-1">
              <a href={v.igUrl} target="_blank" rel="noreferrer" className="hn-link-row say-hi-a-3">
                <span>Instagram</span>
                <span aria-hidden="true" className="say-hi-span-5">
                  ↗
                </span>
              </a>
              <a href={v.beUrl} target="_blank" rel="noreferrer" className="hn-link-row say-hi-a-3">
                <span>Behance</span>
                <span aria-hidden="true" className="say-hi-span-5">
                  ↗
                </span>
              </a>
              <a href={v.liUrl} target="_blank" rel="noreferrer" className="hn-link-row say-hi-a-3">
                <span>LinkedIn</span>
                <span aria-hidden="true" className="say-hi-span-5">
                  ↗
                </span>
              </a>
            </nav>
          </div>
          <div className="hn-laststop hn-chibi-slot say-hi-div-5">
            <svg width="0" height="0" aria-hidden="true" focusable="false" className="say-hi-svg-1">
              <filter id="hn-ink" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n" />
                <feColorMatrix
                  in="n"
                  type="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 1.9"
                  result="m"
                />
                <feComposite in="SourceGraphic" in2="m" operator="in" />
              </filter>
            </svg>
            <picture>
              <source
                media="(max-width: 680px)"
                srcSet="/assets/05-say-hi/stamp-wide-480w.webp 480w, /assets/05-say-hi/stamp-wide-960w.webp 960w"
                sizes="320px"
              />
              <img
                className="hn-stamp"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 680px) 94vw, (max-width: 1024px) 45vw, 380px"
                srcSet="/assets/05-say-hi/stamp-round-300w.webp 300w, /assets/05-say-hi/stamp-round-600w.webp 600w, /assets/05-say-hi/stamp-round-740w.webp 740w"
                src="/assets/05-say-hi/stamp-round-300w.webp"
                alt="Stamp: 100% certified human. No aliens were involved."
                draggable="false"
              />
            </picture>
            <a href={v.resumeUrl} download className="hn-resume hn-resume-side say-hi-a-1">
              <span className="say-hi-span-3">{v.cms.resumeLabel || 'my resume'}</span>
              <span className="say-hi-span-4">PDF · 2026</span>
            </a>
          </div>
        </div>
        <footer className="say-hi-footer-1">
          {' '}
          <span>{v.copy.footerLeft}</span> <span>{v.copy.footerRight}</span>{' '}
        </footer>
      </section>
    </>
  )
}

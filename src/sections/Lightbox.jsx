import React from 'react'
import './Lightbox.css'
import Logo from '../brand/Logo'

/** Full-screen artwork viewer. */
export default function Lightbox({ v }) {
  return (
    <>
      {v.lbOn ? (
        <>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={v.lbTitle}
            onTouchStart={v.lbTs}
            onTouchEnd={v.lbTe}
            className="hn-lb lightbox-div-1"
          >
            <div className="hn-lb-head">
              <span className="hn-lb-logo" aria-hidden="true">
                <Logo />
              </span>
              <div className="hn-lb-dots" aria-label={`Artwork ${v.lbCount ?? ''}`}>
                {(v.lbDots || []).map((d, $index) => (
                  <React.Fragment key={$index}>
                    <span data-on={d?.on} />
                  </React.Fragment>
                ))}
              </div>
              <button
                type="button"
                onClick={v.lbClose}
                className="hn-mbtn hn-lb-close"
                aria-label="Close artwork"
              >
                <span>Close</span>
                <svg
                  className="hn-ico"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path className="l1" d="M2 10 H18" />
                  <path className="l2" d="M2 10 H18" />
                </svg>
              </button>
            </div>
            <div className="lightbox-div-2">
              <div
                style={{
                  '--rn': v.lbRn,
                  aspectRatio: v.lbRatio,
                  background: v.lbSwatch,
                }}
                className="lightbox-div-3"
              >
                {v.lbRefOn ? (
                  <>
                    <span className="hn-ref hn-ref-lb">
                      <i
                        style={{
                          background: v.lbRefBg,
                        }}
                      />
                      <b>reference</b>
                    </span>
                  </>
                ) : null}
              </div>
            </div>
            <div className="lightbox-div-4">
              <div className="lightbox-div-5">{v.lbTitle}</div>
              <div className="lightbox-div-6">{v.lbMeta}</div>
            </div>
            <div className="lightbox-div-7">
              <button
                type="button"
                onClick={v.lbPrev}
                aria-label="Previous artwork"
                className="lightbox-button-1"
              >
                ←
              </button>
              <button
                type="button"
                onClick={v.lbNext}
                aria-label="Next artwork"
                className="lightbox-button-2"
              >
                →
              </button>
            </div>
          </div>
        </>
      ) : null}
    </>
  )
}

import React from 'react'
import './Gallery.css'

/** Gallery pages: case studies, web & ui, branding, art & illustration. */
export default function Gallery({ v }) {
  return (
    <>
      <section
        id="gallery"
        className={`hn-gallery ${v.galleryCls ?? ''}`}
        aria-label={v.galleryTitle}
        style={{
          minHeight: 'calc(100svh - 72px)',
          display: 'flex',
          flexDirection: 'column',
          padding: '0 8.333%',
          boxSizing: 'border-box',
          backgroundColor: v.pageTint,
          backgroundImage:
            'linear-gradient(rgba(33,31,28,0.14),rgba(33,31,28,0.14)),linear-gradient(rgba(33,31,28,0.14),rgba(33,31,28,0.14)),radial-gradient(rgba(33,31,28,0.18) 1.2px, transparent 1.4px)',
          backgroundSize: '1px 100%,1px 100%,22px 22px',
          backgroundPosition: '8.333% 0,91.667% 0,0 0',
          backgroundRepeat: 'no-repeat,no-repeat,repeat',
          backgroundAttachment: 'scroll,scroll,fixed',
          transition: 'background-color 0.6s ease',
        }}
      >
        <div className="gallery-div-1">
          <div>
            {' '}
            <button type="button" onClick={v.goWorks} className="hn-back">
              ← all works
            </button>{' '}
            <div className="gallery-div-2">
              <h1 className="gallery-h1-1">
                {v.galleryTitle}
                <span className="gallery-span-1">.</span>
              </h1>
            </div>
          </div>{' '}
          {v.tabsOn ? (
            <>
              <div className="hn-g-right hn-g-right-tabs">
                <img
                  className="hn-mini hn-mini-list"
                  data-pose={v.galleryChibiPose}
                  src={v.galleryChibi}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
                <div className="hn-seg" role="group" aria-label={v.tabsLabel}>
                  <button type="button" aria-pressed={v.tabAOn} onClick={v.tabA}>
                    {v.tabALabel}
                  </button>
                  <button type="button" aria-pressed={v.tabBOn} onClick={v.tabB}>
                    {v.tabBLabel}
                  </button>
                </div>
              </div>
            </>
          ) : null}{' '}
          {v.isArt ? (
            <>
              <div className="hn-g-right">
                <div className="hn-fdd gallery-div-3">
                  <button
                    type="button"
                    onClick={v.foToggle}
                    aria-haspopup="true"
                    aria-expanded={v.foOn}
                    className="gallery-button-1"
                  >
                    Show: {v.foLabel} <span aria-hidden="true">▾</span>
                  </button>
                  {v.foOn ? (
                    <>
                      <div role="menu" className="gallery-div-4">
                        <button
                          type="button"
                          role="menuitemradio"
                          aria-checked={v.fAllOn}
                          onClick={v.fAll}
                          className="hn-fo-opt gallery-button-2"
                          data-on={v.fAllOn}
                        >
                          All
                        </button>
                        <button
                          type="button"
                          role="menuitemradio"
                          aria-checked={v.fSkOn}
                          onClick={v.fSk}
                          className="hn-fo-opt gallery-button-2"
                          data-on={v.fSkOn}
                        >
                          Sketches
                        </button>
                        <button
                          type="button"
                          role="menuitemradio"
                          aria-checked={v.fPaOn}
                          onClick={v.fPa}
                          className="hn-fo-opt gallery-button-2"
                          data-on={v.fPaOn}
                        >
                          Paintings
                        </button>
                        <button
                          type="button"
                          role="menuitemradio"
                          aria-checked={v.fIlOn}
                          onClick={v.fIl}
                          className="hn-fo-opt gallery-button-2"
                          data-on={v.fIlOn}
                        >
                          Illustration
                        </button>
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
              <div role="group" aria-label="Filter art" className="gallery-div-5">
                <button
                  type="button"
                  onClick={v.fAll}
                  aria-pressed={v.fAllOn}
                  style={{
                    background: v.fAllBg,
                    color: v.fAllFg,
                  }}
                  className="gallery-button-3"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={v.fSk}
                  aria-pressed={v.fSkOn}
                  style={{
                    background: v.fSkBg,
                    color: v.fSkFg,
                  }}
                  className="gallery-button-3"
                >
                  Sketches
                </button>
                <button
                  type="button"
                  onClick={v.fPa}
                  aria-pressed={v.fPaOn}
                  style={{
                    background: v.fPaBg,
                    color: v.fPaFg,
                  }}
                  className="gallery-button-3"
                >
                  Paintings
                </button>
                <button
                  type="button"
                  onClick={v.fIl}
                  aria-pressed={v.fIlOn}
                  style={{
                    background: v.fIlBg,
                    color: v.fIlFg,
                  }}
                  className="gallery-button-3"
                >
                  Illustration
                </button>
              </div>
            </>
          ) : null}
          {v.showIntro ? (
            <>
              <p className="hn-g-intro gallery-p-1">{v.galleryIntro}</p>
            </>
          ) : null}{' '}
        </div>
        <div className="hn-gallery-grid gallery-div-6">
          {' '}
          {(v.galleryItems || []).map((g, $index) => (
            <React.Fragment key={$index}>
              {' '}
              <figure
                className={g?.cls}
                tabIndex="0"
                aria-label={g?.title}
                onKeyDown={g?.key}
                data-tint={g?.tint}
                onMouseEnter={g?.enter}
                onMouseLeave={v.tintOff}
                onClick={g?.open}
                style={{
                  margin: '0',
                  cursor: g?.cursor,
                  gridColumn: g?.span,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  padding: '28px 32px',
                  borderBottom: '1px solid rgba(33,31,28,0.14)',
                  borderRight: g?.br,
                }}
              >
                <div
                  style={{
                    '--r': g?.ratio,
                    '--rn': g?.rn,
                    aspectRatio: g?.ratio,
                    background: g?.swatch,
                  }}
                  className="gallery-div-7"
                >
                  {g?.label ? <span className="gallery-span-2">[{g?.label}]</span> : null}
                  {g?.refOn ? (
                    <>
                      <span className="hn-ref" aria-label="has a reference photo">
                        <i
                          style={{
                            background: g?.refBg,
                          }}
                        />
                        <b>ref</b>
                      </span>
                    </>
                  ) : null}
                </div>
                <figcaption className="gallery-figcaption-1">
                  <span className="hn-gtitle gallery-span-3">{g?.title}</span>
                  {g?.metaOn ? (
                    <>
                      <span className="gallery-span-4">{g?.meta}</span>
                    </>
                  ) : null}
                </figcaption>
              </figure>{' '}
            </React.Fragment>
          ))}{' '}
        </div>
        <footer className="gallery-footer-1">
          {' '}
          <span>{v.copy.footerLeft}</span> <span>{v.copy.footerRight}</span>{' '}
        </footer>
      </section>
    </>
  )
}

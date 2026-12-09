import React from 'react'
import './FieldNotePage.css'

/** One field note, full page. */
export default function FieldNotePage({ v }) {
  return (
    <>
      <section id="fnote" className="hn-gallery field-note-page-section-1" aria-label="Field note">
        <div className="hn-sub-head hn-note-head field-note-page-div-1">
          <button type="button" onClick={v.noteBack} className="hn-back">
            ← field notes
          </button>
          <span className="hn-kicker">
            field note {v.noteNum} / {v.noteCount}
          </span>
          <h1 className="hn-sub-title hn-note-title">{v.noteEntry}</h1>
          <img
            className="hn-mini hn-mini-jump"
            src="/assets/characters/chibi-pose-jump.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </div>
        <article className="hn-journal">
          {' '}
          {(v.noteSections || []).map((b, $index) => (
            <React.Fragment key={$index}>
              {' '}
              <div className="hn-jsec" data-lead={b?.lead} data-side={b?.side} data-ph={b?.ph}>
                {b?.hasPhotos ? (
                  <>
                    <div className="hn-jrow" data-n={b?.n}>
                      {(b?.photos || []).map((ph, $index) => (
                        <React.Fragment key={$index}>
                          <figure>
                            <div className="hn-jph">
                              {ph?.src ? (
                                <img
                                  src={ph.src}
                                  alt={ph.alt || ''}
                                  loading="lazy"
                                  decoding="async"
                                  className="field-note-page-img-1"
                                />
                              ) : (
                                ph?.img
                              )}
                            </div>
                            {ph?.capOn ? (
                              <>
                                <figcaption>{ph?.caption}</figcaption>
                              </>
                            ) : null}
                          </figure>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                {b?.hasText ? (
                  <>
                    <p>{b?.text}</p>
                  </>
                ) : null}
              </div>{' '}
            </React.Fragment>
          ))}{' '}
        </article>
        <div className="field-note-page-div-2" />
        <div className="hn-proj-nav field-note-page-div-3">
          <a
            href="#top"
            onClick={v.noteGoPrev}
            data-off={v.notePrevHide}
            className="hn-pn field-note-page-a-1"
          >
            <span className="field-note-page-span-1">previous note</span>
            <span className="field-note-page-span-2">← {v.notePrevTitle}</span>
          </a>
          <a
            href="#top"
            onClick={v.noteGoNext}
            data-off={v.noteNextHide}
            className="hn-pn hn-pn-next field-note-page-a-2"
          >
            <span className="field-note-page-span-1">next note</span>
            <span className="field-note-page-span-2">{v.noteNextTitle} →</span>
          </a>
        </div>
        <footer className="field-note-page-footer-1">
          {' '}
          <span>{v.copy.footerLeft}</span> <span>{v.copy.footerRight}</span>{' '}
        </footer>
      </section>
    </>
  )
}

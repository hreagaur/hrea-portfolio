import React from 'react'

/** Lili guide bubble on project pages. */
export default function Guide({ v }) {
  return (
    <>
      {v.guideOn ? (
        <>
          <div id="hn-guide" className={`hn-guide ${v.guideCls ?? ''}`}>
            <p className="hn-guide-say" aria-live="polite" data-show={v.guideSay}>
              {v.guideMsg}
            </p>
            <button
              type="button"
              className="hn-guide-me"
              onClick={v.guideTap}
              aria-label={`Lili says: ${v.guideMsg ?? ''}`}
            >
              <img
                src="/assets/characters/lili-guide-ufo-180w.webp"
                width="180"
                height="137"
                srcSet="/assets/characters/lili-guide-ufo-180w.webp 180w, /assets/characters/lili-guide-ufo-340w.webp 340w"
                sizes="160px"
                alt=""
                draggable="false"
                decoding="async"
              />
            </button>
          </div>
        </>
      ) : null}
    </>
  )
}

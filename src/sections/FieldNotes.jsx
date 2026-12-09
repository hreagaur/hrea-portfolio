import React from 'react'
import './FieldNotes.css'

/** Field notes carousel. */
export default function FieldNotes({ v }) {
  if (!v.hasNotes) return null
  return (
    <>
      <section id="notes" className="hn-snap hn-gutter field-notes-section-1">
        <div className="field-notes-div-1">
          {' '}
          <span className="field-notes-span-1">{v.copy.notesKicker}</span>{' '}
          <h2 className="field-notes-h2-1">
            {v.copy.notesTitle}
            <span className="field-notes-span-2">.</span>
          </h2>
        </div>
        <div className="hn-note-one field-notes-div-2">
          <div className="field-notes-div-3">
            <div
              style={{
                background: v.noteCover ? `center / cover no-repeat url(${v.noteCover})` : '#F3DCDC',
              }}
              className="field-notes-div-4"
            ></div>
          </div>
          <div className="field-notes-div-5">
            <span className="field-notes-span-3">
              {v.noteNum} / {v.noteCount}
            </span>
            <h3 className="field-notes-h3-1">{v.noteEntry}</h3>
            <p className="field-notes-p-1">{v.noteText}</p>
            <button type="button" onClick={v.noteOpen} className="hn-cta field-notes-button-1">
              read the full note
            </button>
          </div>
        </div>
        <div className="hn-arrows field-notes-div-6">
          <button
            type="button"
            onClick={v.notePrev}
            aria-label="Previous note"
            aria-disabled={v.notePrevHide}
            style={{
              opacity: v.notePrevOp,
              pointerEvents: v.notePrevPe,
            }}
            className="field-notes-button-2"
          >
            ←
          </button>
          <button
            type="button"
            onClick={v.noteNext}
            aria-label="Next note"
            aria-disabled={v.noteNextHide}
            style={{
              opacity: v.noteNextOp,
              pointerEvents: v.noteNextPe,
            }}
            className="field-notes-button-3"
          >
            →
          </button>
        </div>
      </section>
    </>
  )
}

import React from 'react'

/** Back-to-top button. */
export default function BackToTop({ v }) {
  return (
    <>
      <button
        type="button"
        onClick={v.pageTop}
        aria-label="Back to top"
        className="hn-totop"
        style={{
          opacity: v.topOp,
          visibility: v.topVis,
        }}
      >
        <span aria-hidden="true">↑</span>
        <span className="hn-totop-t" aria-hidden="true">
          top
        </span>
      </button>
    </>
  )
}

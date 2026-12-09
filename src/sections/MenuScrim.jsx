import React from 'react'
import './MenuScrim.css'

/** Click-away layer behind the open menu. */
export default function MenuScrim({ v }) {
  return (
    <>
      {v.open ? (
        <>
          {' '}
          <button
            type="button"
            aria-label="Close menu"
            onClick={v.close}
            className="menu-scrim-button-1"
          />{' '}
        </>
      ) : null}
    </>
  )
}

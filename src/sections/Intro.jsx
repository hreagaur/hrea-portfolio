import React from 'react'
import './Intro.css'

/** Homepage entrance overlay. */
export default function Intro({ v }) {
  return (
    <>
      {v.introOn ? (
        <>
          <div
            aria-hidden="true"
            className="hn-anim intro-div-1"
            style={{
              opacity: v.introBgOpacity,
            }}
          />
          <div
            aria-hidden="true"
            className="hn-anim"
            style={{
              position: 'fixed',
              left: '33px',
              top: '16px',
              zIndex: '61',
              width: '50px',
              height: '40px',
              transformOrigin: 'center',
              transform: v.introTransform,
              transition: 'transform 0.95s cubic-bezier(0.7,0,0.2,1)',
              pointerEvents: 'none',
            }}
          />
        </>
      ) : null}
    </>
  )
}

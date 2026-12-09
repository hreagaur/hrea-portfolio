import React from 'react'
import './Header.css'
import Logo from '../brand/Logo'

/** Burgundy header bar: wordmark slot, location, MENU button. */
export default function Header({ v }) {
  return (
    <>
      <header className={`${v.hdrCls} header-header-1`}>
        {' '}
        <a href="#top" onClick={v.goHome} aria-label="Hrea Gaur, home" className="hn-wordmark header-a-1">
          <Logo />
        </a>{' '}
        {v.hdrBackOn ? (
          <>
            <button
              type="button"
              className="hn-mbtn hn-hback"
              onClick={v.hdrBack}
              aria-label={`Back to ${v.hdrBackLabel ?? ''}`}
            >
              <span aria-hidden="true">←</span>
              <span className="hn-hback-l">{v.hdrBackLabel}</span>
            </button>
          </>
        ) : null}{' '}
        <span className="hn-loc header-span-1">{v.copy.location}</span>{' '}
        <button
          type="button"
          className="hn-menu-btn hn-mbtn"
          onClick={v.toggle}
          aria-expanded={v.open}
          aria-controls="side-menu"
        >
          <span>Menu</span>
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
        </button>{' '}
      </header>
    </>
  )
}

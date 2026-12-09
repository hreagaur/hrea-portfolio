import React from 'react'
import './Menu.css'

/** Side menu panel. */
export default function Menu({ v }) {
  return (
    <>
      <aside
        id="side-menu"
        aria-label="Site menu"
        className="hn-anim menu-aside-1"
        style={{
          clipPath: v.panelClip,
          visibility: v.panelVis,
          transition: `clip-path 0.75s cubic-bezier(0.7,0,0.2,1), visibility 0s linear ${v.visDelay ?? ''}`,
        }}
        data-open={v.open}
      >
        <div className="menu-div-1">
          {' '}
          <button type="button" onClick={v.close} className="hn-mbtn hn-close" aria-label="Close menu">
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
          </button>{' '}
        </div>
        <nav className="menu-nav-1">
          {' '}
          {(v.menu || []).map((m, $index) => (
            <React.Fragment key={$index}>
              {' '}
              <a
                href={m?.href}
                onClick={m?.go}
                className="hn-menu-link hn-anim menu-a-1"
                style={{
                  opacity: m?.opacity,
                  transform: m?.shift,
                  transition: `opacity 0.45s ease ${m?.delay ?? ''}, transform 0.45s cubic-bezier(0.2,0.8,0.2,1) ${m?.delay ?? ''}`,
                }}
              >
                <span className="hn-menu-label menu-span-1">
                  {m?.label}
                  <svg
                    className="hn-circle menu-svg-1"
                    viewBox="0 0 200 100"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      pathLength="1"
                      stroke="#F6F5EF"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      d="M44 10 C112 3 186 8 193 46 C198 82 142 96 94 95 C42 94 7 80 7 50 C8 22 52 7 112 6 C150 5 178 11 188 20"
                    />
                  </svg>
                </span>
              </a>{' '}
            </React.Fragment>
          ))}{' '}
        </nav>
        <div className="hn-menu-help" aria-hidden="true">
          <img
            src="/assets/characters/lili-guide-ufo-340w.webp"
            width="340"
            height="259"
            alt=""
            draggable="false"
            decoding="async"
          />
          <p>
            {v.copy.menuHelpTitle}
            <span>{v.copy.menuHelpText}</span>
          </p>
        </div>
      </aside>
    </>
  )
}

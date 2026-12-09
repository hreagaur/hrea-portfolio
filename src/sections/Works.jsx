import React from 'react'
import './Works.css'

/** Works: the four category tiles. */
export default function Works({ v }) {
  return (
    <>
      <section id="works" className="hn-snap hn-gutter hn-explore works-section-1">
        <div className="hn-works-head works-div-1">
          <span className="works-span-1">{v.copy.worksKicker}</span>
          <h2 className="works-h2-1">
            {v.copy.worksTitle}
            <span className="works-span-2">.</span>
          </h2>
        </div>
        <div className="hn-wgrid works-div-2">
          <a href="#top" onClick={v.goStudy} className="hn-tile">
            <div className="hn-tile-img hn-tile-doodle" aria-hidden="true">
              <img
                src="/assets/02-works/works-tile-case-studies-794w.webp"
                srcSet="/assets/02-works/works-tile-case-studies-400w.webp 400w, /assets/02-works/works-tile-case-studies-794w.webp 794w"
                sizes="(max-width: 680px) 95vw, 40vw"
                alt=""
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
            <div className="hn-tile-cap">
              <h3>
                <span className="hn-tile-t">
                  {v.copy.studyTitle}
                  <svg className="hn-ul" viewBox="0 0 200 22" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M3 8 C 40 4, 90 9, 140 6 S 185 5, 197 7" />
                    <path pathLength="1" d="M8 17 C 50 13, 100 18, 150 14 S 188 15, 194 16" />
                  </svg>
                </span>
                <span className="hn-tdot" aria-hidden="true">
                  .
                </span>
              </h3>
            </div>
          </a>
          <a href="#top" onClick={v.goWeb} className="hn-tile">
            <div className="hn-tile-img hn-tile-doodle" aria-hidden="true">
              <img
                src="/assets/02-works/works-tile-web-ui-756w.webp"
                srcSet="/assets/02-works/works-tile-web-ui-400w.webp 400w, /assets/02-works/works-tile-web-ui-756w.webp 756w"
                sizes="(max-width: 680px) 95vw, 40vw"
                alt=""
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
            <div className="hn-tile-cap">
              <h3>
                <span className="hn-tile-t">
                  {v.copy.webTitle}
                  <svg className="hn-ul" viewBox="0 0 200 22" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M3 8 C 40 4, 90 9, 140 6 S 185 5, 197 7" />
                    <path pathLength="1" d="M8 17 C 50 13, 100 18, 150 14 S 188 15, 194 16" />
                  </svg>
                </span>
                <span className="hn-tdot" aria-hidden="true">
                  .
                </span>
              </h3>
            </div>
          </a>
          <a href="#top" onClick={v.goBrand} className="hn-tile">
            <div className="hn-tile-img hn-tile-doodle" aria-hidden="true">
              <img
                src="/assets/02-works/works-tile-branding-771w.webp"
                srcSet="/assets/02-works/works-tile-branding-400w.webp 400w, /assets/02-works/works-tile-branding-771w.webp 771w"
                sizes="(max-width: 680px) 95vw, 40vw"
                alt=""
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
            <div className="hn-tile-cap">
              <h3>
                <span className="hn-tile-t">
                  {v.copy.brandTitle}
                  <svg className="hn-ul" viewBox="0 0 200 22" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M3 8 C 40 4, 90 9, 140 6 S 185 5, 197 7" />
                    <path pathLength="1" d="M8 17 C 50 13, 100 18, 150 14 S 188 15, 194 16" />
                  </svg>
                </span>
                <span className="hn-tdot" aria-hidden="true">
                  .
                </span>
              </h3>
            </div>
          </a>
          <a href="#top" onClick={v.goArt} className="hn-tile">
            <div className="hn-tile-img hn-tile-doodle" aria-hidden="true">
              <img
                src="/assets/02-works/works-tile-art-illustration-755w.webp"
                srcSet="/assets/02-works/works-tile-art-illustration-400w.webp 400w, /assets/02-works/works-tile-art-illustration-755w.webp 755w"
                sizes="(max-width: 680px) 95vw, 40vw"
                alt=""
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
            <div className="hn-tile-cap">
              <h3>
                <span className="hn-tile-t">
                  {v.copy.artTitle}
                  <svg className="hn-ul" viewBox="0 0 200 22" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M3 8 C 40 4, 90 9, 140 6 S 185 5, 197 7" />
                    <path pathLength="1" d="M8 17 C 50 13, 100 18, 150 14 S 188 15, 194 16" />
                  </svg>
                </span>
                <span className="hn-tdot" aria-hidden="true">
                  .
                </span>
              </h3>
            </div>
          </a>
        </div>
      </section>
    </>
  )
}

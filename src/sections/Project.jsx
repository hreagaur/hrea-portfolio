import React from 'react'
import './Project.css'

/** Project page: case study or snapshot, one section per screen. */
export default function Project({ v }) {
  return (
    <>
      <section id="project" className="hn-gallery project-section-1" aria-label={v.projTitle}>
        <div className="hn-proj-head hn-sub-head project-div-1">
          {' '}
          <button type="button" onClick={v.projBackGo} className="hn-back">
            ← {v.projBack}
          </button>{' '}
          <span className="hn-kicker">{v.projType}</span>
          <h1 className="hn-sub-title">
            {v.projTitle}
            <span className="project-span-1">.</span>
          </h1>
          <div className="hn-plinks" data-n={v.projLinkCount}>
            {v.projBehOn ? (
              <>
                <a className="hn-cta hn-beh" href={v.projBeh} target="_blank" rel="noreferrer">
                  Full case study on Behance
                </a>
              </>
            ) : null}
            {(v.projLinks || []).map((l, $index) => (
              <React.Fragment key={$index}>
                <a className="hn-cta hn-plink" href={l?.url} target="_blank" rel="noreferrer">
                  {l?.label}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </React.Fragment>
            ))}
          </div>{' '}
          <img
            className="hn-mini hn-mini-head hn-mini-proj"
            data-pose={v.projChibiPose}
            data-beh={v.projBehOn}
            src={v.projChibi}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            draggable="false"
          />{' '}
        </div>
        <div className="hn-proj-meta project-div-2">
          <div className="project-div-3">
            <span className="project-span-2">Role</span>
            <p className="project-p-1">{v.projRole}</p>
          </div>
          <div className="project-div-3">
            <span className="project-span-2">Year</span>
            <p className="project-p-1">{v.projYear}</p>
          </div>
          <div className="project-div-3">
            <span className="project-span-2">Duration</span>
            <p className="project-p-1">{v.projDuration}</p>
          </div>
          <div className="project-div-4">
            <span className="project-span-2">Tools</span>
            <p className="project-p-1">{v.projTools}</p>
          </div>
        </div>
        <div className={`hn-proj-hero ${v.projHeroCls ?? ''} project-div-5`}>
          <div
            className="hn-pcover project-div-6"
            style={{
              background: v.projSwatch,
            }}
          >
            {v.projAnimOn ? (
              <>
                <div
                  className="hca"
                  role="img"
                  aria-label="Hrea’s chibi sitting on her name, diving after a fish while a tiger watches"
                >
                  <img
                    className="hca-base"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-00-background.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f1"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-01.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f2"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-02.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f3"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-03.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f4"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-04.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f5"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-05.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f6"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-06.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f7"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-07.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f8"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-08.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f9"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-09.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f10"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-10.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                  <img
                    className="hca-f hca-f11"
                    src="/assets/case-studies/chibi-me/animation/chibi-me-anim-11.webp"
                    alt=""
                    decoding="async"
                    draggable="false"
                  />
                </div>
                <button type="button" className="hca-next" onClick={v.animNext}>
                  see how I made it
                  <span aria-hidden="true">↓</span>
                </button>
              </>
            ) : null}
            {v.projPhOn ? <></> : null}
          </div>
          <p className="hn-proj-sum">{v.projSummary}</p>
          {v.projBehOn ? (
            <>
              <a className="hn-cta hn-beh hn-beh-m" href={v.projBeh} target="_blank" rel="noreferrer">
                Full case study on Behance
              </a>
            </>
          ) : null}
        </div>{' '}
        {(v.projSections || []).map((c, $index) => (
          <React.Fragment key={$index}>
            <div className={`hn-cs ${c?.cls ?? ''} project-div-7`}>
              <div className="project-div-8">
                <span className="project-span-3">{c?.num}</span>
                <h3 className="project-h3-1">
                  {c?.title}
                  <span className="project-span-1">.</span>
                </h3>
                <p className="project-p-2">{c?.text}</p>
              </div>
              <div className="hn-cs-right">
                {c?.hasTabs ? (
                  <>
                    <div className="hn-cs-bar">
                      <div className="hn-seg" role="tablist" aria-label={c?.title}>
                        {(c?.tabs || []).map((t, $index) => (
                          <React.Fragment key={$index}>
                            <button
                              type="button"
                              role="tab"
                              aria-selected={t?.on}
                              aria-pressed={t?.on}
                              onClick={t?.go}
                            >
                              {t?.name}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                      {c?.pagesOn ? (
                        <>
                          <div className="hn-cs-pager">
                            <button
                              type="button"
                              onClick={c?.prev}
                              data-off={c?.prevOff}
                              aria-label="Previous images"
                            >
                              ←
                            </button>
                            <span>{c?.pageLabel}</span>
                            <button
                              type="button"
                              onClick={c?.next}
                              data-off={c?.nextOff}
                              aria-label="Next images"
                            >
                              →
                            </button>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                <div className="hn-cs-imgs" data-n={c?.n} data-cap={c?.capOn}>
                  {(c?.images || []).map((im, $index) => (
                    <React.Fragment key={$index}>
                      <figure className="hn-cs-fig">
                        <div className="hn-cs-ph" data-img={im?.imgOn}>
                          {im?.imgOn ? (
                            <>
                              <img src={im?.src} alt={im?.alt} loading="lazy" decoding="async" />
                            </>
                          ) : null}
                          {im?.label}
                        </div>
                        {im?.capOn ? (
                          <>
                            <figcaption>{im?.caption}</figcaption>
                          </>
                        ) : null}
                      </figure>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </React.Fragment>
        ))}
        {v.projNavOn ? (
          <>
            <div className="hn-proj-nav project-div-9">
              <a href="#top" onClick={v.projPrevGo} data-off={v.projPrevOff} className="hn-pn project-a-1">
                <span className="project-span-2">previous project</span>
                <span className="project-span-4">← {v.projPrevTitle}</span>
              </a>
              <a
                href="#top"
                onClick={v.projNextGo}
                data-off={v.projNextOff}
                className="hn-pn hn-pn-next project-a-2"
              >
                <span className="project-span-2">next project</span>
                <span className="project-span-4">{v.projNextTitle} →</span>
              </a>
            </div>
          </>
        ) : null}{' '}
        <button type="button" onClick={v.railTop} className="hn-totop-row">
          ↑ back to top
        </button>{' '}
        <footer className="project-footer-1">
          {' '}
          <span>{v.copy.footerLeft}</span> <span>{v.copy.footerRight}</span>{' '}
        </footer>
      </section>
    </>
  )
}

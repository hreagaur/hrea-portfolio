import React from 'react'

/** Lili's journey + six-panel comic (first screen on load). */
export default function Splash({ v }) {
  return (
    <>
      {v.splashOn ? (
        <>
          <div
            id="hn-splash"
            role="dialog"
            aria-modal="true"
            aria-label="Intro: Lili travels from Gloriosa C-137 to Earth"
          >
            <canvas id="sp-sky" aria-hidden="true" />{' '}
            {v.comicOn ? (
              <>
                <div
                  id="sp-comic"
                  role="group"
                  aria-label="Lili’s story, a six-panel comic"
                  aria-live="polite"
                >
                  <div className="cp-page">
                    <div className="cp-cell p1">
                      <figure className="cp-panel">
                        <img
                          src="/assets/00-intro-splash/comic/comic-01-lili-with-friends-1000w.webp"
                          srcSet="/assets/00-intro-splash/comic/comic-01-lili-with-friends-1000w.webp 1000w, /assets/00-intro-splash/comic/comic-01-lili-with-friends-1800w.webp 1800w"
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          fetchPriority="high"
                          decoding="async"
                          alt="Lili painting a fire lily with her friends in the Gloriosa village"
                          draggable="false"
                        />
                      </figure>
                      <span className="cp-tag t1" data-on="0">
                        Meet Lili. Home: Gloriosa C-137.
                      </span>
                    </div>
                    <div className="cp-cell p2">
                      <figure className="cp-panel">
                        <img
                          data-src="/assets/00-intro-splash/comic/comic-02-newsstand-1800w.webp"
                          data-srcset="/assets/00-intro-splash/comic/comic-02-newsstand-1000w.webp 1000w, /assets/00-intro-splash/comic/comic-02-newsstand-1800w.webp 1800w"
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          decoding="async"
                          alt="Lili at the village newsstand, where the paper reads Earth discovered"
                          draggable="false"
                        />
                      </figure>
                      <span className="cp-tag t2" data-on="0">
                        Big news at the newsstand…
                      </span>
                    </div>
                    <div className="cp-cell p3">
                      <figure className="cp-panel">
                        <img
                          data-src="/assets/00-intro-splash/comic/comic-03-earth-discovered-1800w.webp"
                          data-srcset="/assets/00-intro-splash/comic/comic-03-earth-discovered-1000w.webp 1000w, /assets/00-intro-splash/comic/comic-03-earth-discovered-1800w.webp 1800w"
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          decoding="async"
                          alt="Lili holding the newspaper, eyes sparkling: Earth discovered!"
                          draggable="false"
                        />
                      </figure>
                      <span className="cp-tag t3" data-on="0">
                        EARTH?!
                      </span>
                    </div>
                    <div className="cp-cell p4">
                      <figure className="cp-panel">
                        <img
                          data-src="/assets/00-intro-splash/comic/comic-04-packing-bag-1800w.webp"
                          data-srcset="/assets/00-intro-splash/comic/comic-04-packing-bag-1000w.webp 1000w, /assets/00-intro-splash/comic/comic-04-packing-bag-1800w.webp 1800w"
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          decoding="async"
                          alt="Lili packing her sketchbook and pencils into her bag in her room"
                          draggable="false"
                        />
                      </figure>
                      <span className="cp-tag t4" data-on="0">
                        Packing the essentials.
                      </span>
                    </div>
                    <div className="cp-cell p5">
                      <figure className="cp-panel">
                        <img
                          data-src="/assets/00-intro-splash/comic/comic-05-leaving-home-1800w.webp"
                          data-srcset="/assets/00-intro-splash/comic/comic-05-leaving-home-1000w.webp 1000w, /assets/00-intro-splash/comic/comic-05-leaving-home-1800w.webp 1800w"
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          decoding="async"
                          alt="Lili leaving her little house with her bag and a rolled-up drawing"
                          draggable="false"
                        />
                      </figure>
                    </div>
                    <div className="cp-cell p6">
                      <figure className="cp-panel">
                        <img
                          data-src="/assets/00-intro-splash/comic/comic-06-ufo-takeoff-1800w.webp"
                          data-srcset="/assets/00-intro-splash/comic/comic-06-ufo-takeoff-1000w.webp 1000w, /assets/00-intro-splash/comic/comic-06-ufo-takeoff-1800w.webp 1800w"
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          decoding="async"
                          alt="Lili flying off in her UFO while her friends wave goodbye"
                          draggable="false"
                        />
                      </figure>
                    </div>
                  </div>
                  <div className="cp-caps">
                    <span className="cp-cap" data-on="0">
                      Bye, little house.
                    </span>
                    <span className="cp-cap" data-on="0">
                      Earth, here I come!
                    </span>
                  </div>
                  <div className="cp-dots" aria-hidden="true">
                    <span data-on="0" />
                    <span data-on="0" />
                    <span data-on="0" />
                    <span data-on="0" />
                    <span data-on="0" />
                    <span data-on="0" />
                  </div>
                  <span className="cp-hint">tap for the next panel</span>
                </div>
              </>
            ) : null}{' '}
            <div className="sp-planet sp-gloP">
              <img
                id="sp-glo"
                data-src="/assets/00-intro-splash/planet-gloriosa-1000w.webp"
                data-srcset="/assets/00-intro-splash/planet-gloriosa-520w.webp 520w, /assets/00-intro-splash/planet-gloriosa-1000w.webp 1000w"
                sizes="(max-width: 680px) 82vw, 34vw"
                decoding="async"
                alt="Gloriosa C-137, a planet covered in fire lilies"
                draggable="false"
              />
              <div className="sp-label" id="sp-gloLabel">
                <span className="sp-paper">Gloriosa C-137</span>
              </div>
            </div>
            <div className="sp-planet sp-earthP">
              <div id="sp-earth">
                <img
                  className="sp-m"
                  data-src="/assets/00-intro-splash/earth-moon-orbit-760w.webp"
                  data-srcset="/assets/00-intro-splash/earth-moon-orbit-760w.webp 760w, /assets/00-intro-splash/earth-moon-orbit-1500w.webp 1500w"
                  sizes="(max-width: 680px) 72vw, 40vw"
                  decoding="async"
                  alt=""
                  draggable="false"
                />
                <img
                  className="sp-e"
                  data-src="/assets/00-intro-splash/earth-840w.webp"
                  data-srcset="/assets/00-intro-splash/earth-420w.webp 420w, /assets/00-intro-splash/earth-840w.webp 840w"
                  sizes="(max-width: 680px) 50vw, 27vw"
                  decoding="async"
                  alt="Earth"
                  draggable="false"
                />
              </div>
              <div className="sp-label" id="sp-earthLabel">
                <span className="sp-paper">Earth</span>
              </div>
            </div>
            <div id="sp-ship">
              <div id="sp-fireArm">
                <div id="sp-fireBox">
                  <img
                    id="sp-fire"
                    data-src="/assets/00-intro-splash/ufo-flame-760w.webp"
                    data-srcset="/assets/00-intro-splash/ufo-flame-400w.webp 400w, /assets/00-intro-splash/ufo-flame-760w.webp 760w"
                    sizes="(max-width: 680px) 50vw, 19vw"
                    decoding="async"
                    alt=""
                    draggable="false"
                  />
                </div>
              </div>
              <img
                id="sp-ufo"
                data-src="/assets/00-intro-splash/ufo-lili-700w.webp"
                data-srcset="/assets/00-intro-splash/ufo-lili-360w.webp 360w, /assets/00-intro-splash/ufo-lili-700w.webp 700w"
                sizes="(max-width: 680px) 60vw, 23vw"
                decoding="async"
                alt="Lili the alien in her UFO"
                draggable="false"
              />
            </div>
            <svg id="sp-sparkle" viewBox="-22 -22 44 44" aria-hidden="true">
              <path
                d="M0 -21 C1.6 -6 6 -1.6 21 0 C6 1.6 1.6 6 0 21 C-1.6 6 -6 1.6 -21 0 C-6 -1.6 -1.6 -6 0 -21Z"
                fill="#F6F5EF"
              />
            </svg>{' '}
            {v.comicOn ? (
              <>
                <div className="sp-logo" aria-hidden="true">
                  <svg viewBox="0 0 64 71" width="100%" height="100%" aria-hidden="true" focusable="false">
                    <path
                      d="M30.74 0.00C32.45 -0.01 34.14 0.63 35.35 1.80C37.59 3.97 37.03 6.65 34.85 8.61C33.52 9.81 31.84 11.59 31.85 13.51C31.85 16.07 34.55 17.58 36.30 19.00C39.05 21.23 41.35 24.17 41.39 27.87C41.41 32.31 38.52 33.98 36.20 36.91C35.08 38.35 34.22 39.96 33.65 41.69C32.88 44.00 32.22 47.44 32.63 49.85C33.01 52.15 33.66 53.28 33.17 55.71C35.18 53.78 36.53 51.54 36.61 48.67C36.65 47.50 36.35 46.18 36.26 44.99C36.04 41.80 37.44 39.05 39.69 36.87C40.43 36.17 41.24 35.54 42.10 34.99C43.55 34.04 45.01 33.32 46.32 32.14C48.55 30.13 49.08 27.91 47.75 25.22C47.65 25.04 47.55 24.80 47.47 24.61C47.76 24.74 47.86 24.79 48.13 24.97C50.99 26.66 52.69 31.26 50.73 34.15C48.62 37.27 46.15 37.63 44.95 41.63C45.65 40.72 46.21 40.04 47.13 39.32C48.21 38.47 49.42 37.91 50.53 37.12C52.58 35.67 54.01 33.30 53.66 30.72C53.31 28.15 51.35 26.17 49.36 24.67C47.01 22.90 44.25 21.48 43.77 18.28C43.56 16.84 43.98 15.32 44.84 14.16C45.90 12.71 47.74 11.75 49.51 11.51C50.72 11.35 51.48 11.51 52.61 11.90C47.11 12.43 47.86 17.61 51.50 20.18C56.03 23.39 61.54 26.41 62.28 32.53C63.02 38.43 58.17 42.13 53.02 43.35C48.72 44.37 47.02 45.82 45.51 49.85C44.08 53.68 39.98 56.09 36.13 57.16C37.03 57.26 37.93 57.40 38.84 57.51C45.21 58.28 52.25 56.83 56.67 51.86C57.01 51.48 57.34 51.08 57.67 50.68C56.90 50.23 55.85 49.70 55.57 48.80C55.44 48.37 55.67 47.72 56.01 47.46C57.53 46.34 60.01 47.51 61.34 48.38C62.45 49.12 64.27 51.03 63.24 52.40C62.32 53.63 59.82 51.95 58.96 51.43C55.36 57.21 48.62 59.73 42.07 59.59C40.37 59.56 38.29 59.41 36.65 59.02C37.98 59.87 39.24 60.69 40.66 61.39C44.73 63.38 49.39 64.72 53.92 63.73C55.49 63.40 57.00 62.80 58.38 61.96C57.74 61.47 56.69 60.79 56.60 59.93C56.52 59.07 57.37 58.41 58.17 58.42C60.38 58.50 63.12 60.23 63.85 62.38C64.08 63.04 64.07 64.12 63.57 64.65C62.49 65.63 61.09 64.05 60.28 63.41C60.06 63.23 59.84 63.05 59.66 62.87C59.11 63.30 58.61 63.69 58.03 64.08C50.53 69.06 41.31 65.37 34.92 60.24C35.67 63.09 33.89 65.00 32.94 67.58C32.63 68.42 32.29 69.85 32.01 70.47C31.64 69.79 31.21 68.70 30.94 67.95C30.02 65.40 28.43 63.15 29.26 60.36C29.28 60.29 29.30 60.22 29.32 60.16C24.93 63.77 17.70 66.86 11.96 66.24C8.92 65.91 6.59 64.77 4.28 62.86C3.41 63.62 1.45 65.60 0.32 64.27C-0.04 63.83 -0.02 63.21 0.03 62.67C0.21 61.59 1.12 60.54 1.98 59.91C3.06 59.11 4.60 58.30 5.98 58.43C6.73 58.50 7.48 59.22 7.33 60.01C7.17 60.87 6.20 61.41 5.56 61.92C8.43 63.95 12.75 64.40 16.15 63.79C20.03 63.09 24.35 61.17 27.60 58.97C26.82 59.19 24.93 59.42 24.11 59.49C19.54 59.89 14.94 59.26 10.89 57.02C8.59 55.75 6.31 53.71 4.98 51.42C4.04 52.01 2.62 52.91 1.46 52.69C0.62 52.51 0.32 51.67 0.55 50.90C0.96 49.50 2.16 48.63 3.37 47.91C4.48 47.24 7.35 46.33 8.23 47.79C9.03 49.13 7.26 50.10 6.27 50.67C9.29 54.67 13.56 56.78 18.46 57.46C22.00 57.95 24.62 57.62 28.09 57.15C24.04 55.91 20.74 54.32 18.61 50.36C18.15 49.51 17.78 48.55 17.38 47.67C16.42 45.59 14.25 44.27 12.09 43.69C8.33 42.72 4.55 41.35 2.61 37.70C1.42 35.45 1.32 33.03 2.07 30.64C3.20 26.92 6.22 24.45 9.29 22.35C11.51 20.83 15.02 18.84 15.20 15.87C15.35 13.33 13.28 12.31 11.11 12.09C12.53 11.42 14.16 11.33 15.65 11.84C17.29 12.41 18.70 13.49 19.45 15.08C20.08 16.41 20.16 17.94 19.67 19.33C18.72 21.97 16.22 23.33 14.15 24.96C12.48 26.28 10.85 28.07 10.35 30.19C10.06 31.49 10.21 32.85 10.78 34.05C12.33 37.42 15.72 37.71 18.04 40.28C18.41 40.69 18.76 41.12 19.07 41.58C18.90 40.91 18.77 40.45 18.44 39.84C16.64 36.52 12.12 35.34 12.33 30.93C12.45 28.38 14.17 25.61 16.54 24.61C15.75 26.26 15.08 27.75 15.75 29.59C16.82 32.47 20.14 33.80 22.46 35.44C25.78 37.78 27.94 41.34 27.47 45.49C27.38 46.27 27.28 47.09 27.22 47.87C27.13 51.25 28.61 53.52 30.92 55.76C30.13 53.51 29.61 51.77 29.84 49.30C30.07 46.86 31.02 44.83 30.45 42.34C30.06 40.64 29.41 39.35 28.28 38.00C27.45 37.01 26.42 36.20 25.54 35.27C23.77 33.38 23.38 31.18 24.49 28.85C25.45 26.80 27.78 24.65 26.89 22.23C25.89 19.53 23.00 18.70 22.65 15.46C22.55 14.52 22.72 13.58 23.14 12.74C24.07 10.82 26.05 9.32 27.82 8.19C30.68 6.34 35.00 3.20 30.74 0.00Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              </>
            ) : null}{' '}
            <button type="button" id="sp-skip" onClick={v.splashSkip}>
              {v.skipLabel}
            </button>{' '}
          </div>
        </>
      ) : null}
    </>
  )
}

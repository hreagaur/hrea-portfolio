# Hrea portfolio: React + Vite + Sanity

The site from the "Hrea Portfolio" design, with all content coming from your Sanity studio (`~/hrea-studio`).
Nothing in it is dummy content. Until you add something in Sanity, that part of the site stays empty. For example, the Field notes section and its menu link only appear once you have a note.

---

## 1. Run it on your computer

```bash
cd hrea-portfolio
cp .env.example .env          # then put your projectId in it (see below)
npm install                   # first time only
npm run dev                   # → http://localhost:5173
```

Your projectId is in `~/hrea-studio/sanity.config.ts`.

Run the studio in a second terminal:
```bash
cd ~/hrea-studio && npm run dev   # → http://localhost:3333
```

In **sanity.io/manage → your project → API → CORS origins**, add `http://localhost:5173`. Leave "Allow credentials" off.

---

## 2. Put it online (Vercel, free)

1. **Put the code on GitHub.** In the `hrea-portfolio` folder:
   ```bash
   git init && git add . && git commit -m "portfolio"
   ```
   Create an empty repo on github.com (e.g. `hrea-portfolio`), then:
   ```bash
   git remote add origin https://github.com/YOUR-NAME/hrea-portfolio.git
   git branch -M main && git push -u origin main
   ```
2. **Import it on vercel.com.** Choose Add New → Project → your repo. Vercel detects Vite by itself.
   - Build command: `npm run build`
   - Output folder: `dist`
   - **Environment variables:** `VITE_SANITY_PROJECT_ID` = your id, `VITE_SANITY_DATASET` = `production`
3. **Deploy.** You get a link like `hrea-portfolio.vercel.app`.
4. **Allow that link in Sanity:** sanity.io/manage → API → CORS origins → add `https://hrea-portfolio.vercel.app` (and your own domain later).
5. **Optional: put the studio online** so you can edit from anywhere:
   ```bash
   cd ~/hrea-studio && npx sanity deploy
   ```
   Pick a name, and it lives at `https://NAME.sanity.studio`.
6. **Optional: your own domain.** Vercel → Project → Settings → Domains. Add it to Sanity CORS too.

**After that:**
- Publish in Sanity, refresh the site, and the change is there (give it up to a minute). No redeploy needed.
- Change code, then `git push`, and Vercel rebuilds by itself.

---

## 3. Test checklist (once it's online)

- [ ] Site settings: email, links, resume PDF (every resume button downloads it), bio with **bold** and *italic*
- [ ] Site settings → Section titles: change one title. It updates on the site.
- [ ] Project, category **UI/UX**: shows under case studies → UI/UX tab
- [ ] Project, category **General**: shows under case studies → General tab
- [ ] Website / Prototype → web & ui tabs. Branding / Self project → branding tabs
- [ ] A project page: empty Role / Year / Duration / Tools boxes are hidden; the Behance button only shows if the project has a Behance link
- [ ] Artwork: grid, filters, viewer, reference photo
- [ ] Field note: the section + menu link appear; `---` splits sections; `![caption](file.jpg)` shows the uploaded photo
- [ ] Doodles: pop out of your head; `onPhone` ones show on a phone
- [ ] Tool logos: replace the built-in strip
- [ ] Phone check: 390 px wide (Chrome DevTools → device toolbar)

---

## 4. Where to change things

| I want to change… | Do this |
|---|---|
| Any text, project, artwork, note, doodle, tool logo, resume, links | **Sanity**, no code |
| The logo (fire lily in the header + artwork viewer) | Replace `src/brand/logo.svg` (keep `fill="currentColor"`). For the browser tab icon, replace the favicon files in `public/` (favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png, android-chrome-192x192.png / 512x512.png) with the same names |
| A drawing (comic, about-me scene, works tiles, stamps, chibi poses…) | Replace the file in `public/assets/…` **with the same name** |
| A built-in tool logo | Replace `public/assets/tools/tool-<name>.svg` (or add tool logos in Sanity) |
| Colours, spacing, fonts of one part | `src/sections/<Part>.css` (phone/tablet rules: `src/styles/`) |
| Layout of one part of the page | `src/sections/<Part>.jsx` |
| How something moves/behaves | `src/logic/<feature>.js` |
| What the site shows before Sanity has text | `src/content/copy.js` |

### Folders

```
index.html                  page shell: fonts, favicon, preloads Lili's intro images
vercel.json                 caching for the live site
public/
  favicon.ico + favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png, android-chrome-*.png, site.webmanifest
  robots.txt                lets Google index the site
  assets/                   drawings that are part of the design (named by section)
    00-intro-splash/  01-about/  02-works/  04-inside-my-head/  05-say-hi/
    characters/  case-studies/chibi-me/animation/
    tools/                  the 14 built-in tool logos (tool-figma.svg …)
    manifest.json           every image + where it's used
src/
  main.jsx                  starts the site, swaps in Sanity content in the background
  Site.jsx                  the page component: state + wiring (short)
  Markup.jsx                puts the sections together
  brand/logo.svg            the logo (+ Logo.jsx that shows it)
  sections/                 one part of the page each, with its own CSS next to it
    About.jsx + About.css   Works.jsx + Works.css   FieldNotes …   InsideMyHead …
    SayHi …   Gallery …   Project …   FieldNotePage …   Menu …   Header …   Lightbox …
    Splash.jsx              Lili's journey + comic      Guide.jsx   Lili's speech bubble
  logic/                    behaviour, one file per feature
    splash.js               Lili's flight + the comic
    lili-guide.js           where Lili sits and what she says
    navigation.js           switching pages, scroll snapping
    about-scene.js          placing your chibi, notes and stars
    home-entrance.js        the grid-lines-draw-in entrance
    head-story.js  cursor.js  stamp.js  chibi-animation.js  fit-last.js  hero-layout.js
    view.js                 turns content + state into what the sections show
  styles/                   the design's shared styles, one file per part (00-base … 13-gallery)
  content/
    load.js                 reads Sanity (match this if you rename fields in the studio)
    sanity.js               tiny Sanity connection + image URLs (no SDK)
    copy.js                 default short text
    tools.js                default tool logo list
    defaults.js             empty starting content (no dummy data)
(Site text lives on the Site settings page in your studio.)
```

**Styles:** each `sections/X.css` holds that part's own look and wins over `styles/`. The shared styles in `styles/` handle phones/tablets and animations.

### Speed

- The page **never waits for Sanity**. It shows the last content the browser saw (or the built-in text) at once, then updates in the background, usually while Lili's intro is still playing.
- Lili's intro images are preloaded. Other images load lazily as you scroll.
- Big drawings come in two sizes (e.g. `about-chibi-head-450w` and `-794w`); each screen downloads only the one it needs.
- Fonts (Space Grotesk, Kalam) are served from the site itself: no Google Fonts request, so nothing blocks the first paint.
- While the page starts, the screen is Lili's night-sky colour, so there's no white flash.
- There's no Sanity SDK, just a plain fetch to Sanity's CDN. Images are resized and served as WebP/AVIF by Sanity.
- On Vercel, code files are cached forever (their names change when they change). Images in `public/assets/` are cached for a day. If you replace a drawing with the same name, visitors get the new one within a day; to force it, give the file a new name.
- The only built-in wait is Lili's intro itself (about 5 seconds, by design). People who prefer reduced motion skip it.

### Image names

- lowercase-with-dashes, no spaces: `comic-03-earth-discovered-1000w.webp`
- section first, then subject: `about-note-me`, `works-tile-branding`, `head-skull`
- two-digit numbers: `comic-01`, `chibi-me-anim-07`
- several sizes end in `-<width>w`: `earth-420w`, `earth-840w`
- `.webp` for drawings/photos, `.svg` for logos and line doodles
- In Sanity, upload files with the same kind of names. Field notes match photos by file name.

Don't re-crop `public/assets/01-about/about-scene-sprites.webp`. The CSS cuts the small pieces out of it by position.

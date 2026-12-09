/* Content for the page, from Hrea's Sanity studio (~/hrea-studio, schemaTypes/).
   Anything the studio leaves empty keeps what's in content/defaults.js. */
import { sanityReady, query, img } from './sanity'
import * as defaults from './defaults'
import { COPY } from './copy'

const pic = `{ ..., "url": asset->url, "name": asset->originalFilename }`
const sections = `sections[]{ title, text, images[]${pic}, tabs[]{ name, images[]${pic} } }`

const QUERY = `{
  "settings": *[_type == "settings"][0]{
    email, behance, linkedin, instagram, bio, resumeLabel,
    siteTitle, siteDescription, shareImage,
    "resume": resume.asset->url
  },
  "chibiMe": *[_type == "chibiMe"][0]{ summary, role, year, duration, tools, behance, links, ${sections} },
  "projects": *[_type == "project"] | order(order asc){
    title, category, cover, summary, role, year, duration, tools, behance, links, ${sections}
  },
  "artworks": *[_type == "artwork"] | order(order asc){ title, image, kind, details, reference },
  "notes": *[_type == "fieldNote"] | order(date desc){ title, teaser, date, body, "photos": photos[]${pic} },
  "doodles": *[_type == "doodle"] | order(order asc){ label, onPhone, "src": image.asset->url },
  "tools": *[_type == "tool"] | order(order asc){ name, "logo": logo.asset->url },
  "siteText": *[_type == "siteText"][0],
  "settingsText": *[_type == "settings"][0]
}`

// project category in the studio -> gallery + tab on the site
const CATEGORY = {
  ux: ['study', 'ux', 'UI/UX case study'],
  deep: ['study', 'deep', 'Case study'],
  web: ['web', 'web', 'Website'],
  proto: ['web', 'proto', 'UI/UX prototype'],
  brand: ['branding', 'brand', 'Branding'],
  brandSelf: ['branding', 'self', 'Self project'],
}
const RATIO = { study: '4 / 3', web: '16 / 10', branding: '1 / 1' }

const image = (i, w = 1600) => ({ src: img(i, w), alt: i.caption || '', caption: i.caption || '' })

const section = (s) => ({
  title: s.title || '',
  text: s.text || '',
  images: (s.images || []).map((i) => image(i)),
  ...(s.tabs?.length ? { tabs: s.tabs.map((t) => ({ name: t.name || '', images: (t.images || []).map((i) => image(i)) })) } : {}),
})

const projectFields = (p) => ({
  ...(p.summary ? { summary: p.summary } : {}),
  ...(p.role ? { role: p.role } : {}),
  ...(p.year ? { year: String(p.year) } : {}),
  ...(p.duration ? { duration: p.duration } : {}),
  ...(p.tools ? { tools: p.tools } : {}),
  ...(p.behance ? { behance: p.behance } : {}),
  ...(p.links?.length ? { links: p.links.filter((l) => l.url) } : {}),
  ...(p.sections?.length ? { sections: p.sections.map(section) } : {}),
})

/* Field note body: sections split by a line with only ---, images written as ![caption](file-name.jpg)
   and matched to the uploaded photos by file name. */
function noteSections(body, photos = []) {
  const byName = new Map(photos.filter((p) => p?.name).map((p) => [p.name.toLowerCase(), p]))
  return String(body)
    .split(/^\s*---\s*$/m)
    .map((chunk) => {
      const imgs = []
      const text = chunk
        .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, caption, file) => {
          const ph = byName.get(file.trim().toLowerCase())
          imgs.push(ph ? { src: img(ph, 1400), alt: caption, caption } : { img: `[${file.trim()}]`, caption })
          return ''
        })
        .replace(/\n{3,}/g, '\n\n')
        .trim()
      return { text, photos: imgs }
    })
    .filter((s) => s.text || s.photos.length)
}

function merge(data) {
  const SITE = structuredClone(defaults.SITE)
  const GAL = structuredClone(defaults.GAL)
  const out = { SITE, DOODLES: defaults.DOODLES, GAL, CMS: {}, COPY: { ...COPY } }

  // short site text: any line filled in Sanity replaces the built-in one
  // short text lives on the Site settings page (an older separate "Site text" document is still read as a fallback)
  const st = { ...(data?.siteText || {}), ...Object.fromEntries(Object.entries(data?.settingsText || {}).filter(([, v]) => v != null && v !== '')) }
  for (const k of Object.keys(COPY)) {
    const val = st[k]
    if (Array.isArray(COPY[k])) {
      if (Array.isArray(val) && val.some(Boolean)) out.COPY[k] = k === 'menu' ? COPY[k].map((d, i) => val[i] || d) : val.filter(Boolean)
    } else if (typeof val === 'string' && val.trim()) out.COPY[k] = val.trim()
  }
  const C = out.COPY
  Object.assign(GAL.study, { title: C.studyTitle, intro: C.studyIntro })
  Object.assign(GAL.web, { title: C.webTitle, intro: C.webIntro })
  Object.assign(GAL.branding, { title: C.brandTitle, intro: C.brandIntro })
  Object.assign(GAL.art, { title: C.artTitle, intro: C.artIntro })
  GAL.cases.title = C.artTitle

  if (!data) return out

  const s = data.settings || {}
  if (s.email) SITE.email = s.email
  // ?dl= makes Sanity send it as a download named Hrea-Gaur-Resume.pdf (otherwise browsers just open it)
  if (s.resume) SITE.resume = s.resume + '?dl=Hrea-Gaur-Resume.pdf'
  for (const k of ['behance', 'linkedin', 'instagram']) if (s[k]) SITE.links[k] = s[k]
  out.CMS = {
    bio: s.bio || '',
    resumeLabel: s.resumeLabel || '',
    siteTitle: s.siteTitle || '',
    siteDescription: s.siteDescription || '',
    shareImage: s.shareImage ? img(s.shareImage, 1200) : '',
    tools: (data.tools || []).filter((t) => t.logo),
  }

  if (data.chibiMe) Object.assign(GAL.cases.items[0], projectFields(data.chibiMe))

  const projects = data.projects || []
  for (const key of ['study', 'web', 'branding']) {
    const items = projects.filter((p) => CATEGORY[p.category]?.[0] === key)
    if (!items.length) continue
    const keepColors = GAL[key].items.map((it) => it.color)
    GAL[key].items = items.map((p, i) => {
      const [, group, label] = CATEGORY[p.category]
      return {
        title: p.title,
        meta: group === 'deep' ? (p.summary || '') : group === 'ux' ? '' : label,
        group,
        color: keepColors[i % keepColors.length] || '#6B5E87',
        ratio: RATIO[key],
        img: img(p.cover, 1600),
        ...projectFields(p),
      }
    })
  }

  if (data.artworks?.length) {
    const keepColors = GAL.art.items.map((it) => it.color)
    GAL.art.items = data.artworks.map((a, i) => ({
      title: a.title,
      kind: a.kind,
      meta: a.details || '',
      color: keepColors[i % keepColors.length] || '#8C8172',
      ratio: '1 / 1', // the grid shows a square crop
      img: img(a.image, 1600),
      ...(a.reference ? { ref: { color: '#8C8172', src: img(a.reference, 400) } } : {}),
    }))
  }

  if (data.notes?.length) {
    SITE.notes = data.notes.map((n) => ({
      entry: n.title,
      text: n.teaser || '',
      ...(n.body ? { sections: noteSections(n.body, n.photos) } : {}),
    }))
  }

  if (data.doodles?.length) {
    out.DOODLES = data.doodles.filter((d) => d.src).map((d) => ({ src: d.src, lbl: d.label || '', phone: !!d.onPhone }))
  }
  return out
}

const CACHE_KEY = 'hrea-content-v1'

/** What to show right away: the last content this browser saw (instant on repeat visits), or the built-in content. */
export function initialContent() {
  try {
    const raw = sanityReady && localStorage.getItem(CACHE_KEY)
    if (raw) return merge(JSON.parse(raw))
  } catch (e) {}
  return merge(null)
}

/** Fresh content from Sanity, fetched in the background. Resolves to null if Sanity isn't set up, is unreachable, or nothing changed. */
export async function refreshContent() {
  if (!sanityReady) return null
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 8000)
    const data = await query(QUERY, { signal: ctrl.signal })
    clearTimeout(timer)
    const raw = JSON.stringify(data)
    let old = null
    try { old = localStorage.getItem(CACHE_KEY); localStorage.setItem(CACHE_KEY, raw) } catch (e) {}
    return raw === old ? null : merge(data)
  } catch (e) {
    console.warn('[content] Sanity not reachable, showing the saved/built-in content.', e)
    return null
  }
}

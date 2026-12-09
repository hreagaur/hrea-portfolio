import React from 'react'
import { createRoot } from 'react-dom/client'
import Site from './Site'
import { initialContent, refreshContent } from './content/load'
// fonts are served from this site (no Google Fonts request, nothing blocks the first paint)
import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-500.css'
import '@fontsource/space-grotesk/latin-600.css'
import '@fontsource/space-grotesk/latin-700.css'
import '@fontsource/kalam/latin-400.css'
import '@fontsource/kalam/latin-700.css'
import './styles/index.css'

function setMeta(name, content, attr = 'name') {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function show(content) {
  const c = content.CMS || {}
  if (c.siteTitle) document.title = c.siteTitle
  setMeta('description', c.siteDescription)
  setMeta('og:title', c.siteTitle, 'property')
  setMeta('og:description', c.siteDescription, 'property')
  setMeta('og:image', c.shareImage, 'property')
  root.render(<Site content={content} />)
}

// No <StrictMode>: it mounts components twice in dev, which would start the splash and animations twice.
const root = createRoot(document.getElementById('root'))

// The page never waits for Sanity: it shows the last content this browser saw (or the built-in content)
// straight away, then swaps in fresh content in the background (usually while Lili's intro is still playing).
show(initialContent())
refreshContent().then((fresh) => fresh && show(fresh))

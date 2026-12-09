/* Talks to Sanity with plain fetch (no SDK), so the site stays small and quick to load. */
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'
const API = '2025-01-01'

export const sanityReady = !!projectId

/** Run a GROQ query against Sanity's CDN (published content only). */
export async function query(groq, { signal } = {}) {
  const url = `https://${projectId}.apicdn.sanity.io/v${API}/data/query/${dataset}?query=${encodeURIComponent(groq)}`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Sanity ${res.status}`)
  return (await res.json()).result
}

/**
 * URL for a Sanity image field, resized to `w` px wide and served as WebP/AVIF when the browser supports it.
 * Respects the crop you set in the studio.
 */
export function img(source, w = 1200) {
  const ref = source?.asset?._ref || source?.asset?._id
  if (!projectId || !ref) return source?.asset?.url || ''
  const m = /^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/.exec(ref)
  if (!m) return ''
  const [, id, W, H, ext] = m
  const p = new URLSearchParams({ w: String(w), auto: 'format', fit: 'max', q: '82' })
  const c = source.crop
  if (c && (c.left || c.right || c.top || c.bottom)) {
    const x = Math.round(c.left * W), y = Math.round(c.top * H)
    p.set('rect', [x, y, Math.round(W - c.right * W) - x, Math.round(H - c.bottom * H) - y].join(','))
  }
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${W}x${H}.${ext}?${p}`
}

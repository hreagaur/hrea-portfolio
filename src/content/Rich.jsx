import React from 'react'

/** Bio text from Sanity: **bold** shows in bold burgundy, *italic* in italics. */
export default function Rich({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((p, i) =>
    p.startsWith('**') && p.endsWith('**') ? <strong key={i} style={{ color: '#510818', fontWeight: 700 }}>{p.slice(2, -2)}</strong>
    : p.startsWith('*') && p.endsWith('*') && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em>
    : <React.Fragment key={i}>{p}</React.Fragment>)
}

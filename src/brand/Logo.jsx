import React from 'react'
import logo from './logo.svg?raw'

/**
 * The fire-lily mark (header + artwork viewer).
 * To change it: replace src/brand/logo.svg with your new SVG.
 * Keep fill="currentColor" on the <svg> so it takes the header's colour.
 */
export default function Logo() {
  return <span aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%', lineHeight: 0 }}
    dangerouslySetInnerHTML={{ __html: logo.replace('<svg ', '<svg width="100%" height="100%" focusable="false" ') }} />
}

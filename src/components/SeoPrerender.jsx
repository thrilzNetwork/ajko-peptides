import React from 'react'

export default function SeoPrerender({ children }) {
  return (
    <div id="seo-prerender" aria-hidden="true">
      {children}
    </div>
  )
}

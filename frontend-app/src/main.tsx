import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PAGES, movedSectionHref, type PageKey } from './lib/site-pages'

const key = document.body.dataset.page as PageKey | undefined
const page: PageKey = key && key in PAGES ? key : 'home'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App page={page} />
  </StrictMode>,
)

// Arriving on page#section: scroll there once the sections have rendered.
// An old home-page link (/#services, /#subscriptions...) whose section moved to its own page
// is forwarded there instead (Shawn 12-19 page split).
if (location.hash.length > 1) {
  const id = decodeURIComponent(location.hash.slice(1))
  const moved = page === 'home' ? movedSectionHref(id) : null
  if (moved) location.replace(moved)
  else setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150)
}

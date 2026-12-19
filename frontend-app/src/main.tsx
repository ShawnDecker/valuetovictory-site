import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PAGES, type PageKey } from './lib/site-pages'

const key = document.body.dataset.page as PageKey | undefined
const page: PageKey = key && key in PAGES ? key : 'home'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App page={page} />
  </StrictMode>,
)

// Arriving on page#section: scroll there once the sections have rendered.
if (location.hash.length > 1) {
  const id = decodeURIComponent(location.hash.slice(1))
  setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150)
}

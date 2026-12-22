import { startTransition, StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { normalizePath } from './components/common/utils/normalizePath'

// Each landing version is its own chunk: a visitor on /v1 never downloads
// the other versions. The server render (entry-server.jsx) imports them all
// through App.jsx.
const PAGES = {
  '/': () => import('./components/LandingV1/LandingV1'),
  '/v1': () => import('./components/LandingV1/LandingV1'),
}

const root = document.getElementById('root')
const path = normalizePath(window.location.pathname)
const { default: Page } = await (PAGES[path] ?? PAGES['/'])()
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

// Pre-rendered pages list the paths they were rendered for on #root.
// Hydrate when the visitor is on one of them; otherwise render fresh.
const prerendered = (root.dataset.paths || '').split(',').filter(Boolean).map(normalizePath)
if (prerendered.includes(path)) {
  startTransition(() => {
    hydrateRoot(root, app)
  })
} else {
  root.textContent = ''
  createRoot(root).render(app)
}

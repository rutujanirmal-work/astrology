// Server entry, used only at build time by scripts/prerender.mjs to turn a
// route into static HTML (the browser then hydrates it).
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export function render(url) {
  return renderToString(
    <StrictMode>
      <App path={url} />
    </StrictMode>,
  )
}

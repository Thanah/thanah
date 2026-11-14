// Renders the page to HTML at build time (see scripts/prerender.mjs), so the
// first response already contains the content and main.tsx only hydrates it.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

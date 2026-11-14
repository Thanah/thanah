import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build ships prerendered HTML (scripts/prerender.mjs) to
// hydrate; the dev server serves an empty root to render into.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

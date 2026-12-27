import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './theme.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// po zbudowaniu strony HTML jest już gotowy (scripts/prerender.mjs), React tylko go ożywia
if (root.hasChildNodes()) {
  root.dataset.gotowy = ''
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}

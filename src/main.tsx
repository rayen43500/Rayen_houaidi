import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Le build écrit le HTML des pages publiques (voir scripts/prerender.mjs) : React s'y attache.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

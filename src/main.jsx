import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/mukta-mahee/400.css'
import '@fontsource/mukta-mahee/600.css'
import '@fontsource/mukta-mahee/700.css'
import '@fontsource/saira-extra-condensed/latin-800.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

// Keep the loader up long enough to see the logo turn, then fade it out.
const loader = document.getElementById('loader')
if (loader) {
  setTimeout(() => {
    loader.classList.add('done')
    setTimeout(() => loader.remove(), 400)
  }, Math.max(0, 1600 - performance.now()))
}

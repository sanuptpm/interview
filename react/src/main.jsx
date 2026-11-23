import { Sentry } from './lib/sentry.js' // must run first
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { startCloud } from './lib/cloudSync.js'

// Sign-in + highlight sync (does nothing until Firebase is configured, see .env)
startCloud()

createRoot(document.getElementById('root'), {
  // React 19: report errors React catches/doesn't catch to Sentry
  onUncaughtError: Sentry.reactErrorHandler(),
  onCaughtError: Sentry.reactErrorHandler(),
  onRecoverableError: Sentry.reactErrorHandler(),
}).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

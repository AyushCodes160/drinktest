import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initBotId } from 'botid/client/core'
import './index.css'
import App from './App.jsx'

// Invisible bot check on the pre-order form (verified in api/preorder.js).
initBotId({ protect: [{ path: '/api/preorder', method: 'POST' }] })

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

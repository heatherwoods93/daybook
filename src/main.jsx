// src/main.jsx
// Application entry point — mounts React into #root

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Global styles — order matters:
// 1. tokens   (CSS variables)
// 2. reset    (browser normalisation)
// 3. typography (type scale and families)
// 4. components (base UI classes)
// 5. utilities  (layout helpers)
// 6. index.css  (app-level overrides if any)
import './styles/tokens.css'
import './styles/reset.css'
import './styles/typography.css'
import './styles/components.css'
import './styles/utilities.css'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

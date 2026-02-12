import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'

import 'primereact/resources/themes/lara-light-blue/theme.css';  // tema
import 'primereact/resources/primereact.min.css';                 // core
import 'primeicons/primeicons.css';                               // ícones
import 'primeflex/primeflex.css';                                  // layout


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)

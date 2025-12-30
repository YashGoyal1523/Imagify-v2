import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AppContextProvider from './context/AppContext'

// Application entry point: Render React app with routing and context providers
createRoot(document.getElementById('root')).render(
  
  <BrowserRouter>
  <AppContextProvider>
    <App />
  </AppContextProvider>
   </BrowserRouter>
   
  
)

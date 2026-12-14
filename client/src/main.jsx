import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LeagueProvider } from './lib/data'
import App from './App'
import './index.css'
createRoot(document.getElementById('root')).render(
  <StrictMode><BrowserRouter><LeagueProvider><App /></LeagueProvider></BrowserRouter></StrictMode>
)

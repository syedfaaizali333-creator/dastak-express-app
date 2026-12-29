import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { ShipmentProvider } from './context/ShipmentContext'
import './index.css'
createRoot(document.getElementById('root')).render(
  <BrowserRouter><AuthProvider><ShipmentProvider><App /></ShipmentProvider></AuthProvider></BrowserRouter>
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import User from './components/User.jsx'
import Event from './components/Event.jsx'
import Character from './components/Character.jsx'


createRoot(document.getElementById('root')).render(
  <>
    <App />
    {/* <User isOnline={true} /> */}
    {/* <Event /> */}
    {/* <Character/> */}
  
  </>,
)

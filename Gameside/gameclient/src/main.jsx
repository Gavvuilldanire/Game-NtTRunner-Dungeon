import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app.jsx' // Ini file menu yang kita buat tadi
import './styling/style.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
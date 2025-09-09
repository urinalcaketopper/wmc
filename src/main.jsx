import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
/* This line is critical. It imports all the styles from
  index.css and makes them available to the entire app.
*/
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

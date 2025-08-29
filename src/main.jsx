import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"
import "/bootstrap-5.3.7-dist/bootstrap-5.3.7-dist/css/bootstrap.min.css"
import "/bootstrap-5.3.7-dist/bootstrap-5.3.7-dist/js/bootstrap.bundle.min.js"
import "./App.css"

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

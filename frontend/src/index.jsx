import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
const root = ReactDOM.createRoot(document.getElementById('root'))

if (import.meta.env.DEV) {
    if (typeof window !== 'undefined') {
        window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = window.__REACT_DEVTOOLS_GLOBAL_HOOK__ || {}
        window.__REACT_DEVTOOLS_GLOBAL_HOOK__.isDisabled = false
    }

    if ('performance' in window) {
        performance.mark('app-start')
    }
}

root.render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>
)

if (import.meta.env.DEV) {
    performance.mark('app-rendered')
    performance.measure('app-startup', 'app-start', 'app-rendered')

    const measures = performance.getEntriesByName('app-startup')
    if (measures.length > 0) {
        console.log(`🚀 App loaded in ${Math.round(measures[0].duration)}ms`)
    }
}

if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration)
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError)
            })
    })
}

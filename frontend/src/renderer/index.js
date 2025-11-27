import { ipcRenderer } from 'electron'
import React from 'react'
import ReactDOM from 'react-dom'
import App from './components/App'
import { NotificationProvider } from './lib/notifications'
import { darkMode } from 'electron-util'

// Helpful startup log to diagnose white-screen issues
console.log('Renderer: index.js loaded')
// Show dark mode if it is already enabled in the operating system
let isDarkMode = darkMode.isEnabled

// Sets the UI theme appropriately
function setTheme () {
  if (isDarkMode) {
    // Use dark theme
    document.body.classList.remove('theme-light')
    document.body.classList.add('theme-dark')
  } else {
    // Use light theme
    document.body.classList.remove('theme-dark')
    document.body.classList.add('theme-light')
  }
}

// Switches the UI theme between light and dark
function switchTheme () {
  isDarkMode = !isDarkMode
  setTheme()
}

// Add a shortcut to switch themes
window.onkeyup = function (e) {
  // ctrl + t
  if (e.ctrlKey && e.key === 't') {
    switchTheme()
  }
}

// Ensure DOM is ready before touching it (prevents null body or missing root)
window.addEventListener('DOMContentLoaded', () => {
  console.log('Renderer: DOMContentLoaded')
  try {
    // Set theme accordingly
    setTheme()

    // Render the entire UI
    const root = document.getElementById('app')
    if (!root) {
      console.error('Renderer: root #app not found')
      return
    }

    console.log('Renderer: Rendering React app')
    ReactDOM.render(
      <NotificationProvider>
        <App />
      </NotificationProvider>,
      root
    )
    console.log('Renderer: React app rendered successfully')
  } catch (err) {
    console.error('Renderer initialization error:', err)
    console.error('Error stack:', err.stack)
  }
})

// Log any unhandled errors
window.addEventListener('error', (event) => {
  console.error('Renderer: Unhandled error:', event.error)
})

// Log unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  console.error('Renderer: Unhandled promise rejection:', event.reason)
})

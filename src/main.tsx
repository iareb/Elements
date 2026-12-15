import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { cssVariables } from './palette/palette.ts'
import './fonts.css'
import './styles.css'

const palette = document.createElement('style')
palette.textContent = cssVariables()
document.head.append(palette)

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element in index.html')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

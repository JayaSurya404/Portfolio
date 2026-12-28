import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const node = document.getElementById('root')!
const portfolio = (
  <StrictMode>
    <App />
  </StrictMode>
)
if (node.hasChildNodes()) hydrateRoot(node, portfolio)
else createRoot(node).render(portfolio)

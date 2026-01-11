import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import BiclusteringDemo from './BiclusteringDemo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BiclusteringDemo />
  </StrictMode>
)

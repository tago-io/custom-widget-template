import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TagoIOProvider } from '@tago-io/custom-widget-react'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TagoIOProvider>
      <App />
    </TagoIOProvider>
  </StrictMode>,
)

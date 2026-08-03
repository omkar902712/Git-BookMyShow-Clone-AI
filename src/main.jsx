import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';

// Paste your copied Client ID inside these quotes:
const CLIENT_ID = '357002852843-0p0l6enign7ivkulgvavhrgimj0iqlkt.apps.googleusercontent.com';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={CLIENT_ID}>
      <App />
    </GoogleOAuthProvider> 
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'react-lazy-load-image-component/src/effects/blur.css'
import App from './App.jsx'
import ChangeLang from './context/ChangeLang.jsx'
import ChangeCart from './context/ChangeCart.jsx'
import AuthProvider from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ChangeLang>
        <ChangeCart>
          <App />
        </ChangeCart>
      </ChangeLang>
    </AuthProvider>
  </StrictMode>,
)

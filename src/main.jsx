import { StrictMode, useRef, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import LoadingBar from 'react-top-loading-bar'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { setLoadingBarRef } from './api/client.js'
import './index.css'

function Root() {
  const barRef = useRef(null);

  useEffect(() => {
    setLoadingBarRef(barRef);
  }, []);

  return (
    <>
      <LoadingBar color="#4f46e5" ref={barRef} height={2} />
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
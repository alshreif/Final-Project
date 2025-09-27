import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import App from './App.jsx'
import { RouterProvider } from 'react-router';
import Router from './Routes/Routes.jsx'
// import CountProvider from './Context/Context.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <AuthProvider> */}
    {/* <CountProvider> */}
    <RouterProvider router={Router}>
      <App />
    </RouterProvider>
    {/* </CountProvider> */}
    {/* </AuthProvider> */}
  </StrictMode>,
)

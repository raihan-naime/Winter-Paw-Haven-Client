import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from './Routers/Router'
import { ToastContainer } from 'react-toastify'
import AuthProvider from './Provider/AuthProvider'
import { Toaster } from 'react-hot-toast'
import 'animate.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    <ToastContainer></ToastContainer>
    <Toaster position='top-center' reverseOrder={false}></Toaster>
    </AuthProvider>
  </StrictMode>,
)

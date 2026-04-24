import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { router } from './routes/index.tsx'
import { RouterProvider } from 'react-router'
import "@radix-ui/themes/styles.css";
import { Toaster } from 'react-hot-toast'
import { ProfileProvider } from './context/profile/ProfileProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='main'>
      <Toaster/>
      <ProfileProvider>
        <RouterProvider router={router} />  
      </ProfileProvider>
    </div>
  </StrictMode>,
)

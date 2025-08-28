// Importing necessary modules and components
import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RoutesProtection from './Components/RoutesProtection.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
// Using lazy loading for certain components
const Signup = lazy(() => import('./Pages/Signup.jsx'))
const Login = lazy(() => import('./Pages/Login.jsx'))
const Home = lazy(() => import('./Pages/Home.jsx'))
const VideoPage = lazy(() => import('./Pages/VideoPage.jsx'))
const ChannelPage = lazy(() => import('./Pages/ChannelPage.jsx'))
const UploadVideo = lazy(() => import('./Pages/UploadVideo.jsx'))
const GoogleFormLogin = lazy(() => import('./Pages/GoogleFormLogin.jsx'))
const CreateChannel = lazy(() => import('./Pages/CreateChannel.jsx'))
// Creating an appRouter as the BrowserRouter
const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      {
        index: true,
        element: (
        <Suspense fallback='loading...'>
        <Home/>
        </Suspense>
        )
      },
      {
        path: '/signup',
        element: <Suspense fallback='Loading'>
          <Signup/>
        </Suspense>
      },
      {
        path: '/login',
        element: <Suspense fallback='Loading'>
          <Login/>
        </Suspense>
      },
      {
        path: '/google-login',
        element: <Suspense fallback='Loading'>
          <GoogleFormLogin/>
        </Suspense>
      },
      {
        path: '/video/:id',
        element: <Suspense fallback='Loading'>
          <VideoPage/>
        </Suspense>
      },
      {
        path: '/channel/:id',
        element: 
        <RoutesProtection>
        <Suspense fallback='Loading'>
          <ChannelPage/>
        </Suspense>
        </RoutesProtection>
      },
      {
        path: '/create-channel',
        element: 
        <RoutesProtection>
        <Suspense fallback='Loading'>
          <CreateChannel/>
        </Suspense>
        </RoutesProtection>
      },
      {
        path: '/upload',
        element: 
        <RoutesProtection>
        <Suspense fallback='Loading'>
          <UploadVideo/>
        </Suspense>
        </RoutesProtection>
      },
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <RouterProvider router={appRouter}/>
    </AuthProvider>
  </StrictMode>,
)

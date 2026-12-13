import '@fontsource-variable/archivo/wdth.css'
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/Layout'
import { CaseStudy } from './pages/CaseStudy'
import { Demo } from './pages/Demo'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Upcoming } from './pages/Upcoming'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'demo', element: <Demo /> },
      { path: 'case-study', element: <CaseStudy /> },
      { path: 'docs', element: <Upcoming title="Docs" summary="How to install, run and configure the system." /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

import '@fontsource-variable/archivo/wdth.css'
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Layout } from './components/Layout'
import { NotFound } from './pages/NotFound'
import { Problem } from './pages/Problem'

// Each page is its own download, so visitors only wait for the one they open.
const pages = {
  home: () => import('./pages/Home').then(({ Home }) => ({ Component: Home })),
  demo: () => import('./pages/Demo').then(({ Demo }) => ({ Component: Demo })),
  caseStudy: () => import('./pages/CaseStudy').then(({ CaseStudy }) => ({ Component: CaseStudy })),
  docs: () => import('./pages/Docs').then(({ Docs }) => ({ Component: Docs })),
}

/** Holds the space while the first page loads, so the footer doesn't jump. */
const HydrateFallback = () => <div className="min-h-screen" />

const router = createBrowserRouter([
  {
    element: <Layout />,
    ErrorBoundary: Problem,
    children: [
      { index: true, lazy: pages.home, HydrateFallback },
      { path: 'demo', lazy: pages.demo, HydrateFallback },
      { path: 'case-study', lazy: pages.caseStudy, HydrateFallback },
      { path: 'docs', lazy: pages.docs, HydrateFallback },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

// Fetch the other pages once things are quiet, so moving between them feels instant.
addEventListener('load', () => {
  setTimeout(() => {
    for (const load of Object.values(pages)) load().catch(() => {})
  }, 4000)
})

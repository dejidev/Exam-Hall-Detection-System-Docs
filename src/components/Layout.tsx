import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { site } from '../site'
import { Header } from './Header'

export function Layout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const shown = useRef(pathname)

  // Keyboard and screen reader users start at the top of each new page.
  useEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:bg-white focus:px-4 focus:py-3">
        Skip to content
      </a>
      <Header />
      <main ref={main} id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <Outlet />
      </main>
      <footer className="border-t border-rule">
        <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1 py-8 text-soft">
          <p>Designed and built by {site.author}</p>
          <p>University of Lagos, 2026</p>
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { pages, site } from '../site'
import { Bubble } from './Bubble'
import { Logo } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-white">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" onClick={close} className="flex min-h-11 items-center gap-3 font-bold tracking-tight">
          <Logo className="size-7" />
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {pages.map((page) => (
            <NavLink key={page.to} to={page.to} className="group flex min-h-11 items-center gap-2.5 font-medium">
              {({ isActive }) => (
                <>
                  <Bubble state={isActive ? 'filled' : 'empty'} className={isActive ? '' : 'group-hover:border-ink'} />
                  {page.label}
                </>
              )}
            </NavLink>
          ))}
          <a
            href={site.repo}
            className="flex min-h-11 items-center rounded-full bg-ink px-5 font-medium text-white transition-colors duration-300 hover:bg-pen"
          >
            GitHub
          </a>
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 rounded-full border-2 border-ink px-4 font-medium lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="shell absolute inset-x-0 top-full border-b border-rule bg-white pb-6 lg:hidden">
        {pages.map((page) => (
          <NavLink key={page.to} to={page.to} onClick={close} className="flex min-h-16 items-center gap-4 border-b border-rule text-2xl font-semibold tracking-tight">
            {({ isActive }) => (
              <>
                <Bubble state={isActive ? 'filled' : 'empty'} />
                {page.label}
              </>
            )}
          </NavLink>
        ))}
        <a href={site.repo} className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-ink font-medium text-white">
          View the code on GitHub
        </a>
      </nav>
    </header>
  )
}

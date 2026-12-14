import { PageMeta } from '../components/PageMeta'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Bubble } from '../components/Bubble'
import { groups } from '../docs/sections'

const sections = groups.flatMap((group) => group.sections)
const firstId = sections[0]?.id ?? ''

/** The section being read: the last one whose heading has passed under the header. */
function useCurrentSection() {
  const [current, setCurrent] = useState(firstId)

  useEffect(() => {
    const update = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const passed = sections.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 180)
      setCurrent((atEnd ? sections : passed).at(-1)?.id ?? firstId)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])

  return current
}

function Contents({ current, onNavigate }: { current: string; onNavigate?: () => void }) {
  return groups.map(({ label, sections: items }) => (
    <div key={label} className="mb-5">
      <p className="mb-1 text-soft">{label}</p>
      <ul>
        {items.map(({ id, title }) => (
          <li key={id}>
            <Link
              to={`#${id}`}
              onClick={onNavigate}
              aria-current={id === current ? 'location' : undefined}
              className="group flex min-h-11 items-center gap-3 font-medium lg:min-h-9"
            >
              <Bubble state={id === current ? 'filled' : 'empty'} className={id === current ? '' : 'group-hover:border-ink'} />
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ))
}

export function Docs() {
  const current = useCurrentSection()
  const menu = useRef<HTMLDetailsElement>(null)

  return (
    <>
      <PageMeta title="Docs" description="Install the AI Examination Monitor, run an exam, change its settings and use its API." />

      <details ref={menu} className="group/menu sticky top-[4.5rem] z-10 border-b border-rule bg-white lg:hidden">
        <summary className="shell flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
          {sections.find(({ id }) => id === current)?.title}
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0 group-open/menu:rotate-180">
            <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </summary>
        <nav aria-label="Documentation" className="shell max-h-[65svh] overflow-y-auto pt-2">
          <Contents current={current} onNavigate={() => menu.current?.removeAttribute('open')} />
        </nav>
      </details>

      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-x-20 lg:grid-cols-[15rem_minmax(0,46rem)]">
        <nav aria-label="Documentation" className="sticky top-[4.5rem] hidden max-h-[calc(100svh-4.5rem)] self-start overflow-y-auto py-12 pl-1 lg:block">
          <Contents current={current} />
        </nav>
        <div className="pt-10 pb-[clamp(4.5rem,9vw,8rem)] lg:pt-12">
          <h1 className="text-hero font-bold">Docs</h1>
          <p className="mt-3 text-lead">Everything you need to install the system, run an exam and adjust it to your room.</p>
          {sections.map(({ id, title, body }) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="doc scroll-mt-32 border-b border-rule py-12 last:border-0 lg:scroll-mt-20">
              <h2 id={`${id}-title`} className="text-[clamp(1.625rem,1.3rem+1vw,2.25rem)] leading-tight font-bold tracking-tight">
                {title}
              </h2>
              {body}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}

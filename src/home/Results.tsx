import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router'
import { SectionTitle } from '../components/SectionTitle'
import { gsap, prefersReducedMotion } from '../motion'

const CAUGHT = 74
const MISSED = 23
const FALSE_ALARMS = 24

const bubble = 'h-[clamp(0.6rem,1.5vw,1rem)] rounded-full border-2'

function Bubbles({ count, kind, className }: { count: number; kind: string; className: string }) {
  return Array.from({ length: count }, (_, index) => <span key={`${kind}${index}`} data-kind={kind} className={`${bubble} ${className}`} />)
}

export function Results() {
  const sheet = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const context = gsap.context(() => {
      const empty = { backgroundColor: 'rgba(255,255,255,0)', borderColor: '#c8708a' }
      gsap
        .timeline({ scrollTrigger: { trigger: sheet.current, start: 'top 80%', end: 'top 35%', scrub: 0.6 } })
        .from('[data-kind="caught"]', { ...empty, duration: 0.3, stagger: 0.05 })
        .from('[data-kind="false"]', { ...empty, duration: 0.3, stagger: 0.05 })
    }, sheet)
    return () => context.revert()
  }, [])

  return (
    <section className="shell grid gap-x-20 gap-y-12 py-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-2 lg:items-center">
      <div>
        <SectionTitle>It caught 74 of 97 staged violations</SectionTitle>
        <p className="mt-5 max-w-[46ch] text-lead">I tested it on eight recorded sessions in a real classroom, where participants acted out a known list of violations.</p>
        <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-6">
          <div className="flex flex-col-reverse">
            <dt className="mt-1">of violations were caught</dt>
            <dd className="text-hero font-bold tabular-nums">76.3%</dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="mt-1">of alerts were correct</dt>
            <dd className="text-hero font-bold tabular-nums">75.5%</dd>
          </div>
        </dl>
        <p className="mt-10 max-w-[52ch] text-soft">This was one room and one camera setup, so treat these as early results.</p>
        <Link to="/case-study" className="mt-3 inline-flex min-h-11 items-center font-medium text-pen underline decoration-2 underline-offset-4 hover:text-ink">
          Read the full results
        </Link>
      </div>

      <div ref={sheet} className="bg-blush p-[clamp(1.25rem,3.5vw,3rem)]">
        <h3 className="text-lg font-bold">74 caught, 23 missed</h3>
        <div aria-hidden="true" className="mt-4 grid grid-cols-10 gap-x-[2%] gap-y-2.5">
          <Bubbles count={CAUGHT} kind="caught" className="border-ink bg-ink" />
          <Bubbles count={MISSED} kind="missed" className="border-mark" />
        </div>
        <h3 className="mt-9 text-lg font-bold">24 false alarms</h3>
        <div aria-hidden="true" className="mt-4 grid grid-cols-10 gap-x-[2%] gap-y-2.5">
          <Bubbles count={FALSE_ALARMS} kind="false" className="border-pen bg-pen" />
        </div>
      </div>
    </section>
  )
}

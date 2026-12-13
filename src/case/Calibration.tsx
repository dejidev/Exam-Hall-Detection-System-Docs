import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router'
import { SectionTitle } from '../components/SectionTitle'
import { gsap, prefersReducedMotion } from '../motion'

type Band = { from: number; to: number; label: string; tone: 'normal' | 'flagged'; raised?: boolean }
type Limit = { at: number; label: string; side: 'left' | 'right'; old?: boolean; movesFrom?: number }
type ScaleProps = { title: string; summary: string; min: number; max: number; bands: Band[]; limits: Limit[] }

/** A number line: what was measured, and where the limit went. */
function Scale({ title, summary, min, max, bands, limits }: ScaleProps) {
  const position = (value: number) => ((value - min) / (max - min)) * 100
  return (
    <figure>
      <figcaption>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-1 max-w-[62ch] text-lg">{summary}</p>
      </figcaption>
      <div aria-hidden="true" className="relative mt-8 h-40 text-[0.9375rem] font-medium">
        <span className="absolute inset-x-0 top-[5.2rem] h-0.5 bg-mark/50" />
        {bands.map(({ from, to, label, tone, raised }) => (
          <span key={label} className="absolute top-16 h-10" style={{ left: `${position(from)}%`, width: `${position(to) - position(from)}%` }}>
            <span className={`absolute inset-0 ${tone === 'flagged' ? 'bg-ink' : 'bg-pink'}`} />
            <span className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap ${raised ? '-top-16' : '-top-7'}`}>{label}</span>
            {raised && <span className="absolute -top-9 left-1/2 h-8 w-0.5 bg-mark/50" />}
          </span>
        ))}
        {limits.map(({ at, label, side, old, movesFrom }) => (
          <span
            key={label}
            data-from={movesFrom === undefined ? undefined : position(movesFrom)}
            className={`absolute top-12 h-[5.75rem] ${old ? 'border-l-2 border-dashed border-mark text-soft' : 'border-l-4 border-pen font-bold text-pen'}`}
            style={{ left: `${position(at)}%` }}
          >
            <span className={`absolute bottom-0 whitespace-nowrap ${side === 'right' ? 'left-2' : 'right-2.5'}`}>{label}</span>
          </span>
        ))}
      </div>
    </figure>
  )
}

export function Calibration() {
  const scales = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const context = gsap.context(() => {
      for (const line of gsap.utils.toArray<HTMLElement>('[data-from]')) {
        gsap.from(line, { left: `${line.dataset.from}%`, duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: line, start: 'top 75%', once: true } })
      }
    }, scales)
    return () => context.revert()
  }, [])

  return (
    <section className="shell py-[clamp(4.5rem,9vw,8rem)]">
      <SectionTitle className="max-w-[18ch]">Facing forward turned out not to be zero degrees</SectionTitle>
      <p className="mt-6 max-w-[56ch] text-lead">My early limit for a turned head was 15°. Then I recorded five people reading, writing, turning and talking, and measured them.</p>

      <div ref={scales} className="mt-16 space-y-14">
        <Scale
          title="Head angle"
          summary="Facing forward read 11° to 15°, right up against my limit, so normal posture was setting off alerts. I moved it to 22°, into the empty gap before a real turn."
          min={-50}
          max={72}
          bands={[
            { from: -44, to: -26, label: 'Left turn', tone: 'flagged' },
            { from: 11, to: 15, label: 'Facing forward', tone: 'normal', raised: true },
            { from: 24, to: 68, label: 'Right turn', tone: 'flagged' },
          ]}
          limits={[
            { at: 15, label: 'Old 15°', side: 'left', old: true },
            { at: 22, label: 'New 22°', side: 'right', movesFrom: 15 },
            { at: -22, label: '−22°', side: 'left', movesFrom: -15 },
          ]}
        />
        <Scale
          title="Mouth opening, as a share of its width"
          summary="A yawn crosses this limit too, and moving the line can't fix that cleanly. The second check, two seconds later, is what usually rules it out."
          min={0}
          max={0.33}
          bands={[
            { from: 0, to: 0.12, label: 'Quiet', tone: 'normal' },
            { from: 0.19, to: 0.21, label: 'Yawning', tone: 'normal', raised: true },
            { from: 0.27, to: 0.3, label: 'Talking', tone: 'flagged' },
          ]}
          limits={[{ at: 0.16, label: 'Limit 0.16', side: 'right' }]}
        />
      </div>

      <p className="mt-8 max-w-[62ch] text-soft">Five people in one room is a small sample, so a new venue needs its own measurements.</p>
      <Link to="/demo" className="mt-2 inline-flex min-h-11 items-center font-medium text-pen underline decoration-2 underline-offset-4 hover:text-ink">
        Move the limit yourself in the demo
      </Link>
    </section>
  )
}

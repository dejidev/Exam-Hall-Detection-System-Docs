import { Bubble } from '../components/Bubble'
import { type Behaviour, behaviourLabels, behaviours, type Candidate } from './rules'
import { students } from './students'

export function explain({ behaviour, status }: Candidate) {
  if (behaviour === 'phone') return status === 'alert' ? 'Phone flagged on sight. It could be hidden again within seconds.' : 'The next check will flag this phone.'
  if (status === 'alert') return 'Alert raised and evidence saved.'
  if (status === 'quiet') return 'Already reported. The same alert waits 10 seconds before repeating.'
  if (status === 'waiting') return 'One glance is not enough. It must show up in two checks.'
  return 'Nothing unusual.'
}

const arrow = 'flex size-11 items-center justify-center rounded-full border-2 border-ink transition-colors duration-300 hover:border-pen hover:bg-pen hover:text-white'

type HallControlsProps = { candidate: Candidate; message: string; note: string; onSelect: (id: number) => void; onBehave: (behaviour: Behaviour) => void }

export function HallControls({ candidate, message, note, onSelect, onBehave }: HallControlsProps) {
  const step = (by: number) => onSelect(((candidate.id - 1 + by + students.length) % students.length) + 1)

  return (
    <section aria-label="Try the alert rule" className="shell grid gap-x-12 gap-y-5 py-7 xl:grid-cols-[auto_1fr] xl:items-center">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => step(-1)} aria-label="Previous student" className={arrow}>
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
            <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </button>
        <p aria-live="polite" className="w-28 text-center text-lg font-bold tabular-nums">
          Student {candidate.id}
        </p>
        <button type="button" onClick={() => step(1)} aria-label="Next student" className={arrow}>
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
            <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </button>
      </div>

      <fieldset className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-8 xl:justify-end">
        <legend className="sr-only">What is student {candidate.id} doing?</legend>
        {behaviours.map((behaviour) => {
          const checked = candidate.behaviour === behaviour
          return (
            <label
              key={behaviour}
              className="group relative flex min-h-11 cursor-pointer items-center gap-2.5 rounded font-medium has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-pen"
            >
              <input type="radio" name="behaviour" value={behaviour} checked={checked} onChange={() => onBehave(behaviour)} className="sr-only" />
              <Bubble state={checked ? 'filled' : 'empty'} className={checked ? '' : 'group-hover:border-ink'} />
              {behaviourLabels[behaviour]}
            </label>
          )
        })}
      </fieldset>

      <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 border-t border-rule pt-5 xl:col-span-2">
        <p role="status" className="min-h-[3em] text-lg font-medium sm:min-h-0">
          {message}
        </p>
        <p className="text-sm text-soft">{note}</p>
      </div>
    </section>
  )
}

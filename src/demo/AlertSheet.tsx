import { Bubble } from '../components/Bubble'
import { type Check, type Row, WINDOW } from './simulation'
import { TICK } from './useSimulation'

const percent = (seconds: number) => `${(seconds / WINDOW) * 100}%`

function fill({ alerts, seen }: Check) {
  if (alerts.length > 0) return 'border-pen bg-pen'
  return seen === 'writing' ? 'border-mark bg-white' : 'border-pen bg-white'
}

type AlertSheetProps = { rows: Row[]; now: number; interval: number; selected: number; onSelect: (id: number) => void }

/** Every check of every student. Pink is what they did, bubbles are what the system made of it. */
export function AlertSheet({ rows, now, interval, selected, onSelect }: AlertSheetProps) {
  return (
    <div>
      <ul className="border-y border-rule">
        {rows
          .toSorted((a, b) => a.id - b.id)
          .map(({ id, periods, checks }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => onSelect(id)}
                aria-pressed={id === selected}
                aria-label={`Student ${id}`}
                className={`group flex h-8 w-full cursor-pointer items-center outline-offset-0 transition-colors duration-200 ${id === selected ? 'bg-blush' : 'hover:bg-blush/60'}`}
              >
                <span className={`w-9 shrink-0 pr-3 text-right tabular-nums ${id === selected ? 'font-bold' : 'text-soft'}`}>{id}</span>
                <span aria-hidden="true" className="relative h-full flex-1 overflow-hidden">
                  <span
                    className="absolute inset-0 transition-transform ease-linear"
                    style={{ transform: `translateX(-${percent(now - WINDOW)})`, transitionDuration: `${TICK}s` }}
                  >
                    {periods.map(({ start, end, behaviour }) => (
                      <span key={`${start}${behaviour}`} className="absolute inset-y-1 rounded-full bg-pink" style={{ left: percent(start), width: percent(Math.min(end, now + TICK) - start) }} />
                    ))}
                    {checks.map((check) => (
                      <span
                        key={check.time}
                        className={`absolute top-1/2 h-3 max-w-[1.375rem] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${fill(check)}`}
                        style={{ left: percent(check.time), width: percent(interval * 0.74) }}
                      />
                    ))}
                  </span>
                </span>
              </button>
            </li>
          ))}
      </ul>
      <div aria-hidden="true" className="mt-2 flex justify-between pl-9 text-sm text-soft">
        <span>{WINDOW} seconds ago</span>
        <span>Now</span>
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
        <li className="flex items-center gap-2.5">
          <span aria-hidden="true" className="h-5 w-9 rounded-full bg-pink" />
          Breaking a rule
        </li>
        <li className="flex items-center gap-2.5">
          <Bubble />
          Check, nothing seen
        </li>
        <li className="flex items-center gap-2.5">
          <Bubble className="border-pen!" />
          Seen, no new alert
        </li>
        <li className="flex items-center gap-2.5">
          <Bubble state="pen" />
          Alert
        </li>
      </ul>
      <p className="mt-4 max-w-[60ch] text-soft">A blue alert outside the pink is a false alarm. Pink with no blue alert was missed.</p>
    </div>
  )
}

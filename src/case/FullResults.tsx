import { Bubble } from '../components/Bubble'
import { SectionTitle } from '../components/SectionTitle'

/** From the report's frame-by-frame review of 61 alerts and 15 misses. */
const types = [
  { label: 'Phone', caught: 17, missed: 2, wrong: 0 },
  { label: 'Head turn', caught: 19, missed: 10, wrong: 5 },
  { label: 'Talking', caught: 13, missed: 3, wrong: 4 },
  { label: 'Eyes only', caught: 3, missed: 0, wrong: 0 },
]

const goals = [
  { label: 'of phone alerts were correct', result: '100%', goal: 'Goal was 85%', met: true },
  { label: 'of phones were caught', result: '89.5%', goal: 'Goal was 80%', met: true },
  { label: 'of behaviour alerts were correct', result: '79.5%', goal: 'Goal was 85%', met: false },
]

function Marks({ count, state }: { count: number; state: 'filled' | 'empty' | 'pen' }) {
  return Array.from({ length: count }, (_, index) => <Bubble key={index} state={state} />)
}

export function FullResults() {
  return (
    <section className="shell py-[clamp(4.5rem,9vw,8rem)]">
      <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
        <SectionTitle>Good with phones, not yet good enough with behaviour</SectionTitle>
        <div className="max-w-[56ch] space-y-5 text-lg">
          <p>
            Participants acted out 97 violations across eight classroom recordings. The system caught 74 of them (76.3%) and raised 24 false alarms, so 75.5% of its alerts were correct.
          </p>
          <p>To see where it went wrong, 61 alerts from a separate set of seven recordings were checked frame by frame. These are the results of that review.</p>
        </div>
      </div>

      <div className="mt-16 border-b border-rule">
        {types.map(({ label, caught, missed, wrong }) => (
          <div key={label} className="grid gap-x-10 gap-y-3 border-t border-rule py-6 lg:grid-cols-[8rem_1fr_17rem] lg:items-center">
            <h3 className="text-xl font-bold">{label}</h3>
            <div aria-hidden="true" className="flex flex-wrap gap-1.5">
              <Marks count={caught} state="filled" />
              <Marks count={missed} state="empty" />
              <Marks count={wrong} state="pen" />
            </div>
            <p className="tabular-nums">
              Caught {caught} of {caught + missed}, {wrong === 0 ? 'no' : wrong} false alarms
            </p>
          </div>
        ))}
      </div>
      <ul aria-label="Key" className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
        <li className="flex items-center gap-2.5">
          <Bubble state="filled" /> Caught
        </li>
        <li className="flex items-center gap-2.5">
          <Bubble /> Missed
        </li>
        <li className="flex items-center gap-2.5">
          <Bubble state="pen" /> False alarm
        </li>
      </ul>

      <ul className="mt-20 grid gap-x-12 gap-y-10 md:grid-cols-3">
        {goals.map(({ label, result, goal, met }) => (
          <li key={label} className="border-t-2 border-ink pt-4">
            <p className="text-lg font-medium">
              <span className="block text-hero font-bold tabular-nums">{result}</span> {label}
            </p>
            <p className={`mt-1 ${met ? 'text-soft' : 'font-medium text-pen'}`}>
              {goal}, {met ? 'met' : 'missed'}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-x-20 gap-y-5 text-lg lg:grid-cols-2">
        <p className="max-w-[56ch]">
          The false alarms were ordinary behaviour. Someone looking down at a book was read as turning, and a quiet student as talking. In this review, it never mistook one kind of violation for another.
        </p>
        <p className="max-w-[56ch]">
          These tests were small, staged and held in one classroom. Books and laptops were never tested, and real cheating may be harder to spot because people try to hide it.
        </p>
      </div>
    </section>
  )
}

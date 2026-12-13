import { SectionTitle } from '../components/SectionTitle'

const INTENDED = 2.5
const ACTUAL = 225

const screen = [
  { label: 'Camera status', value: 'Normal', hidden: false },
  { label: 'Phones found', value: '0', hidden: false },
  { label: 'AI model', value: 'Not loaded', hidden: true },
]

export function HiddenBugs() {
  return (
    <section className="bg-ink text-white">
      <div className="shell py-[clamp(4.5rem,9vw,8rem)]">
        <SectionTitle>Two bugs that looked like a quiet exam</SectionTitle>
        <p className="mt-6 max-w-[52ch] text-lead">When a monitor finds nothing, either nothing is happening or the monitor is broken. Both of these bugs looked like the first.</p>

        <div className="mt-16 grid gap-x-20 gap-y-16 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">It needed minutes to notice anything</h3>
            <p className="mt-3 max-w-[50ch] text-lg">An alert needed 75 samples, which is 2.5 seconds at normal video speed. But the system only looked once every two to three seconds.</p>
            <dl className="mt-8 space-y-5">
              <div>
                <dt>Intended wait</dt>
                <dd>
                  <span className="text-xl font-bold">2.5 seconds</span>
                  <span aria-hidden="true" className="mt-2 block h-5 bg-pink" style={{ width: `${(INTENDED / ACTUAL) * 100}%` }} />
                </dd>
              </div>
              <div>
                <dt>Actual wait</dt>
                <dd>
                  <span className="text-xl font-bold">Up to 225 seconds</span>
                  <span aria-hidden="true" className="mt-2 block h-5 bg-pink" />
                </dd>
              </div>
            </dl>
            <p className="mt-8 max-w-[50ch] text-lg">
              <strong className="text-pink">The fix:</strong> waits are now set in seconds, then converted using the system's real checking speed.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight">It kept running without its AI model</h3>
            <p className="mt-3 max-w-[50ch] text-lg">A wrong file name stopped the model from loading. The error went into a log, and the program carried on as if all was well.</p>
            <dl className="mt-8 border-b border-white/20 text-lg">
              {screen.map(({ label, value, hidden }) => (
                <div key={label} className="flex justify-between gap-6 border-t border-white/20 py-3.5">
                  <dt>{label}</dt>
                  <dd className={`text-right font-bold ${hidden ? 'text-pink' : ''}`}>
                    {value}
                    {hidden && <span className="block text-base font-normal">Not shown on screen</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 max-w-[50ch] text-lg">
              <strong className="text-pink">The fix:</strong> if the model can't load, that part shuts down and the health check reports it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

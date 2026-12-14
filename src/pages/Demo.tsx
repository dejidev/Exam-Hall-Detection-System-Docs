import { PageMeta } from '../components/PageMeta'
import { AlertSheet } from '../demo/AlertSheet'
import { SettingsPanel } from '../demo/SettingsPanel'
import { explainDemo } from '../demo/simulation'
import { useSimulation } from '../demo/useSimulation'
import { HallControls } from '../exam/HallControls'
import { HallFlat } from '../exam/HallFlat'

const button = 'min-h-11 rounded-full border-2 border-ink px-5 font-medium transition-colors duration-300 hover:border-pen hover:bg-pen hover:text-white'

export function Demo() {
  const { now, paused, settings, selected, result, select, togglePaused, adjust, behave, reset } = useSimulation()
  const { exam, rows, caught, total, falseAlarms } = result
  const candidate = exam.candidates.find(({ id }) => id === selected)
  const row = rows.find(({ id }) => id === selected)

  return (
    <>
      <PageMeta title="Demo" description="Control simulated students, change the alert settings, and see what gets caught, missed or wrongly flagged." />
      <div className="shell flex flex-wrap items-end justify-between gap-x-16 lg:flex-nowrap gap-y-4 py-[clamp(2rem,3.5vw,3rem)]">
        <h1 className="text-hero font-bold">Set the rules yourself</h1>
        <p className="max-w-[40ch] text-lead">Control the students, adjust the settings, and see what gets caught, missed or wrongly flagged.</p>
      </div>

      <div className="overflow-hidden bg-pink">
        <HallFlat exam={exam} selected={selected} onSelect={select} className="h-[40svh] max-h-[30rem] min-h-72 md:min-h-0 md:h-[min(44svh,40vw)]" />
      </div>
      {candidate && row && (
        <HallControls
          candidate={candidate}
          message={explainDemo(candidate, row, settings)}
          note="Simulated students. Nothing is being detected in your browser."
          onSelect={select}
          onBehave={behave}
        />
      )}

      <section className="shell grid gap-x-20 gap-y-12 pt-6 pb-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <h2 className="text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-tight font-bold tracking-tight">
              <span role="status">
                Caught {caught} of {total}, {falseAlarms === 0 ? 'no' : falseAlarms} false alarm{falseAlarms === 1 ? '' : 's'}
              </span>
            </h2>
            <button type="button" onClick={togglePaused} className={button}>
              {paused ? 'Resume' : 'Pause'}
            </button>
          </div>
          <AlertSheet rows={rows} now={now} interval={settings.interval} selected={selected} onSelect={select} />
        </div>
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-tight font-bold tracking-tight">Settings</h2>
            <button type="button" onClick={reset} className={button}>
              Reset
            </button>
          </div>
          <SettingsPanel settings={settings} onChange={adjust} />
          <p className="mt-5 text-soft">These start at the real system's values. Head angles stay within the ranges I measured with five participants.</p>
        </div>
      </section>
    </>
  )
}

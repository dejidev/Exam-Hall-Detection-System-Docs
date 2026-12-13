import { useId } from 'react'
import { agreement, type DemoSettings } from './simulation'

function headLimitAdvice(limit: number) {
  if (limit < 15) return 'Too strict. People facing forward already read between 11° and 15°.'
  if (limit < 24) return 'Between facing forward (up to 15°) and the smallest real turn (24°).'
  return 'Too loose. Real turns start at 24°, so some now go unnoticed.'
}

function intervalAdvice(settings: DemoSettings) {
  const { needed, size } = agreement(settings)
  const rule = size === needed ? `An alert needs ${needed} checks in a row.` : `An alert needs ${needed} of the last ${size} checks.`
  if (settings.interval < 2) return `Catches shorter glances, but gives the computer more work. ${rule}`
  if (settings.interval > 2) return `Less work for the computer, but more can happen between checks. ${rule}`
  return `Light enough for an ordinary computer, but a quick glance can slip through. ${rule}`
}

function cooldownAdvice(cooldown: number) {
  if (cooldown < 10) return 'The same behaviour is reported again and again.'
  if (cooldown > 10) return 'Fewer repeats, but a second offence soon after may not be reported.'
  return "One long look doesn't flood the evidence folder."
}

type SliderProps = { label: string; value: number; unit: string; min: number; max: number; step: number; advice: string; onChange: (value: number) => void }

function Slider({ label, value, unit, min, max, step, advice, onChange }: SliderProps) {
  const id = useId()
  return (
    <div className="border-t border-rule py-5">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-lg font-bold">
          {label}
        </label>
        <output htmlFor={id} className="text-2xl font-bold tabular-nums">
          {value}
          {unit}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="slider mt-1"
        {...{ min, max, step, value }}
        aria-valuetext={`${value}${unit === '°' ? ' degrees' : ' seconds'}`}
        aria-describedby={`${id}-advice`}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
      <p id={`${id}-advice`} className="mt-1 min-h-[3em] text-soft">
        {advice}
      </p>
    </div>
  )
}

export function SettingsPanel({ settings, onChange }: { settings: DemoSettings; onChange: (change: Partial<DemoSettings>) => void }) {
  return (
    <div className="border-b border-rule">
      <Slider
        label="Head-turn limit"
        value={settings.headLimit}
        unit="°"
        min={8}
        max={50}
        step={1}
        advice={headLimitAdvice(settings.headLimit)}
        onChange={(headLimit) => onChange({ headLimit })}
      />
      <Slider label="Time between checks" value={settings.interval} unit=" s" min={1} max={6} step={0.5} advice={intervalAdvice(settings)} onChange={(interval) => onChange({ interval })} />
      <Slider label="Quiet time after an alert" value={settings.cooldown} unit=" s" min={0} max={30} step={5} advice={cooldownAdvice(settings.cooldown)} onChange={(cooldown) => onChange({ cooldown })} />
    </div>
  )
}

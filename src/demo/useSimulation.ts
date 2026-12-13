import { useEffect, useMemo, useState } from 'react'
import { type Behaviour, defaultSettings } from '../exam/rules'
import { type Change, type DemoSettings, simulate } from './simulation'

export const realSettings: DemoSettings = { ...defaultSettings, headLimit: 22 }

/** Seconds per redraw. Every time on the clock is a multiple of this. */
export const TICK = 0.5
/** Opens part-way through, so the sheet is already full. */
const START = 93

export function useSimulation() {
  const [now, setNow] = useState(START)
  const [paused, setPaused] = useState(false)
  const [settings, setSettings] = useState(realSettings)
  const [changes, setChanges] = useState<Change[]>([])
  const [selected, setSelected] = useState(10)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      if (!document.hidden) setNow((time) => time + TICK)
    }, TICK * 1000)
    return () => clearInterval(timer)
  }, [paused])

  const result = useMemo(() => simulate(now, settings, changes), [now, settings, changes])

  return {
    now,
    paused,
    settings,
    selected,
    result,
    select: setSelected,
    togglePaused: () => setPaused((value) => !value),
    adjust: (change: Partial<DemoSettings>) => setSettings((current) => ({ ...current, ...change })),
    behave: (behaviour: Behaviour) => {
      // A second choice within the same tick replaces the first.
      setChanges((current) => [...current.filter(({ id, time }) => id !== selected || time !== now), { id: selected, time: now, behaviour }])
      setPaused(false)
    },
    reset: () => {
      setSettings(realSettings)
      setChanges([])
      setPaused(false)
    },
  }
}

/**
 * The alert rule from the Python project (detection/evaluation.py), as pure
 * functions. It decides when a behaviour becomes an alert. It detects nothing.
 */
export const behaviours = ['writing', 'left', 'right', 'talking', 'phone'] as const
export type Behaviour = (typeof behaviours)[number]

export const behaviourLabels: Record<Behaviour, string> = {
  writing: 'Writing',
  left: 'Looking left',
  right: 'Looking right',
  talking: 'Talking',
  phone: 'Using a phone',
}

export type Settings = {
  /** Seconds between checks. */
  interval: number
  /** Seconds of behaviour compared before an alert. */
  confirmation: number
  /** Seconds before the same alert can repeat. */
  cooldown: number
}

export const defaultSettings: Settings = { interval: 2, confirmation: 4, cooldown: 10 }

/** clear: nothing to report. waiting: seen, not confirmed. alert: flagged now. quiet: already reported. */
export type Status = 'clear' | 'waiting' | 'alert' | 'quiet'

export type Candidate = {
  id: number
  behaviour: Behaviour
  history: Behaviour[]
  lastAlert: Partial<Record<Behaviour, number>>
  status: Status
  /** Alerts raised by the latest check. */
  alerts: Behaviour[]
}

export type Exam = { time: number; candidates: Candidate[] }

export const SHARE_NEEDED = 0.6

export const samplesNeeded = ({ confirmation, interval }: Settings) => Math.max(2, Math.round(confirmation / interval))

/** One check. `seen` is what the system measured, which can differ from what the student is doing. */
export function checkCandidate(candidate: Candidate, time: number, settings: Settings, seen: Behaviour = candidate.behaviour): Candidate {
  const size = samplesNeeded(settings)
  const history = [...candidate.history, seen].slice(-size)
  const lastAlert = { ...candidate.lastAlert }
  const alerts: Behaviour[] = []

  const report = (type: Behaviour) => {
    const last = lastAlert[type]
    if (last !== undefined && time - last < settings.cooldown) return
    lastAlert[type] = time
    alerts.push(type)
  }

  if (history.length === size) {
    for (const type of new Set(history)) {
      const count = history.filter((each) => each === type).length
      if (type !== 'writing' && count >= size * SHARE_NEEDED) report(type)
    }
  }
  // Prohibited items skip the wait: a phone can be hidden again within seconds.
  if (seen === 'phone') report('phone')

  const last = lastAlert[seen]
  let status: Status = 'waiting'
  if (alerts.length > 0 || seen === 'phone') status = 'alert'
  else if (seen === 'writing') status = 'clear'
  else if (last !== undefined && time - last < settings.cooldown) status = 'quiet'

  return { ...candidate, history, lastAlert, status, alerts }
}

export function runCheck(exam: Exam, settings: Settings = defaultSettings): Exam {
  const time = exam.time + settings.interval
  return { time, candidates: exam.candidates.map((candidate) => checkCandidate(candidate, time, settings)) }
}

export function setBehaviour(exam: Exam, id: number, behaviour: Behaviour): Exam {
  return {
    ...exam,
    candidates: exam.candidates.map((candidate) => {
      if (candidate.id !== id || candidate.behaviour === behaviour) return candidate
      return { ...candidate, behaviour, status: behaviour === 'writing' ? 'clear' : 'waiting' }
    }),
  }
}

export const createCandidate = (id: number): Candidate => ({ id, behaviour: 'writing', history: [], lastAlert: {}, status: 'clear', alerts: [] })

export function createExam(ids: number[]): Exam {
  return {
    time: 0,
    candidates: ids.map(createCandidate),
  }
}

/**
 * Replays the last few minutes of the exam with any settings. Nothing is stored
 * between checks, so moving a slider re-marks everything that already happened.
 */
import { type Behaviour, type Candidate, checkCandidate, createCandidate, type Exam, SHARE_NEEDED, samplesNeeded, type Settings, type Status } from '../exam/rules'
import { students } from '../exam/students'

export type DemoSettings = Settings & {
  /** Degrees a head can turn before it counts. */
  headLimit: number
}

/** Seconds shown on the sheet, and the length of the students' script. */
export const WINDOW = 40

/** Head angles in degrees, inside the ranges measured during calibration: forward 11 to 15, right 24 to 68, left -26 to -44. */
const headAngles: Record<number, { forward: number; left: number; right: number }> = {
  1: { forward: 11, left: -30, right: 26 },
  2: { forward: 14, left: -38, right: 45 },
  3: { forward: 12, left: -28, right: 38 },
  4: { forward: 15, left: -41, right: 52 },
  5: { forward: 13, left: -33, right: 30 },
  6: { forward: 11, left: -44, right: 61 },
  7: { forward: 14, left: -36, right: 41 },
  8: { forward: 12, left: -29, right: 24 },
  9: { forward: 15, left: -40, right: 68 },
  10: { forward: 13, left: -34, right: 48 },
  11: { forward: 12, left: -26, right: 35 },
}

export function headAngle(id: number, behaviour: Behaviour) {
  const angles = headAngles[id] ?? { forward: 13, left: -35, right: 45 }
  return behaviour === 'left' || behaviour === 'right' ? angles[behaviour] : angles.forward
}

/** What the camera would report: phones and talking as they are, everything else from the head angle. */
function measure(id: number, behaviour: Behaviour, limit: number): Behaviour {
  if (behaviour === 'phone' || behaviour === 'talking') return behaviour
  const angle = headAngle(id, behaviour)
  if (angle > limit) return 'right'
  if (angle < -limit) return 'left'
  return 'writing'
}

export type Period = { start: number; end: number; behaviour: Behaviour }
export type Change = { id: number; time: number; behaviour: Behaviour }

/** What each student does during every 40 seconds, until the visitor takes over. */
const script: Record<number, Period[]> = {
  1: [{ start: 32.5, end: 39, behaviour: 'right' }],
  3: [{ start: 26.5, end: 29.5, behaviour: 'left' }],
  5: [{ start: 9, end: 18, behaviour: 'talking' }],
  7: [{ start: 19, end: 27, behaviour: 'right' }],
  8: [{ start: 5, end: 15, behaviour: 'phone' }],
  10: [{ start: 3.5, end: 20, behaviour: 'left' }],
  11: [{ start: 24.5, end: 28, behaviour: 'phone' }],
}

/** Everything a student did other than writing. A choice the visitor has not changed yet ends at Infinity. */
function periodsOf(id: number, from: number, now: number, changes: Change[]): Period[] {
  const own = changes.filter((change) => change.id === id)
  const takeover = own[0]?.time ?? Infinity
  const periods: Period[] = []
  for (let offset = from; offset < Math.min(now, takeover); offset += WINDOW) {
    for (const { start, end, behaviour } of script[id] ?? []) {
      if (offset + start < Math.min(now, takeover)) periods.push({ start: offset + start, end: Math.min(offset + end, takeover), behaviour })
    }
  }
  own.forEach(({ time, behaviour }, index) => {
    if (behaviour !== 'writing') periods.push({ start: time, end: own[index + 1]?.time ?? Infinity, behaviour })
  })
  return periods
}

export type Check = { time: number; status: Status; seen: Behaviour; alerts: Behaviour[]; falseAlarm: boolean }
export type Row = { id: number; periods: Period[]; checks: Check[]; headAngle: number; seen: Behaviour }
export type Result = { exam: Exam; rows: Row[]; caught: number; total: number; falseAlarms: number }

export function simulate(now: number, settings: DemoSettings, changes: Change[]): Result {
  const from = now - WINDOW
  // Whole script cycles, far enough back that the first checks are never on the sheet.
  const replayFrom = Math.max(0, Math.floor((now - 2.5 * WINDOW) / (3 * WINDOW)) * 3 * WINDOW)
  const size = samplesNeeded(settings)
  const candidates: Candidate[] = []
  const rows: Row[] = []
  let caught = 0
  let total = 0
  let falseAlarms = 0

  for (const { id } of students) {
    const periods = periodsOf(id, replayFrom, now, changes)
    const doingAt = (time: number) => periods.find(({ start, end }) => time >= start && time < end)?.behaviour ?? 'writing'
    const current = doingAt(now)

    let candidate = createCandidate(id)
    const checks: Check[] = []
    for (let count = Math.floor(replayFrom / settings.interval) + 1; count * settings.interval <= now; count++) {
      const time = count * settings.interval
      const behaviour = doingAt(time)
      const seen = measure(id, behaviour, settings.headLimit)
      candidate = checkCandidate({ ...candidate, behaviour }, time, settings, seen)
      const recent = Array.from({ length: size }, (_, back) => doingAt(time - back * settings.interval))
      checks.push({ time, status: candidate.status, seen, alerts: candidate.alerts, falseAlarm: candidate.alerts.some((type) => !recent.includes(type)) })
    }

    // The student may have changed since the last check. The system doesn't know yet.
    const last = checks.at(-1)
    const stale = candidate.behaviour !== current
    candidates.push({ ...candidate, behaviour: current, status: stale ? (current === 'writing' ? 'clear' : 'waiting') : candidate.status })

    for (const { start, end, behaviour } of periods) {
      // Scripted behaviour is counted once it ends, so the total holds still. The visitor's own counts straight away.
      const chosenNow = end === Infinity
      if (end <= from || (end > now && !chosenNow)) continue
      const found = checks.some(({ time, alerts }) => time >= start && time < end + settings.confirmation && alerts.includes(behaviour))
      if (chosenNow && !found && now - start < settings.confirmation + settings.interval) continue
      total++
      if (found) caught++
    }
    falseAlarms += checks.filter(({ time, falseAlarm }) => falseAlarm && time > from).length

    rows.push({
      id,
      periods: periods.filter(({ end }) => end > from),
      checks: checks.filter(({ time }) => time > from - settings.interval),
      headAngle: headAngle(id, current),
      seen: stale || !last ? current : last.seen,
    })
  }
  return { exam: { time: now, candidates }, rows, caught, total, falseAlarms }
}

/** How many of the last checks must agree before an alert. */
export function agreement(settings: Settings) {
  const size = samplesNeeded(settings)
  return { needed: Math.ceil(size * SHARE_NEEDED), size }
}

const direction = (angle: number) => `${Math.abs(angle)}° to the ${angle < 0 ? 'left' : 'right'}`

export function explainDemo(candidate: Candidate, row: Row, settings: DemoSettings) {
  const { behaviour, status } = candidate
  const turned = behaviour === 'left' || behaviour === 'right'
  const { needed, size } = agreement(settings)

  if (behaviour === 'phone') return status === 'alert' ? 'Phone seen. Phones are flagged on sight.' : 'The next check will look for this phone.'
  if (behaviour === 'writing' && row.seen !== 'writing')
    return `Wrongly seen as a turn. Facing forward reads ${direction(row.headAngle)}, past your ${settings.headLimit}° limit.`
  if (turned && row.seen === 'writing') return `Not noticed. This head reads ${direction(row.headAngle)}, within your ${settings.headLimit}° limit.`
  if (status === 'alert') return 'Alert raised and evidence saved.'
  if (status === 'quiet') return `Already reported. The same alert waits ${settings.cooldown} seconds before repeating.`
  if (status === 'waiting') return size === needed ? `Not confirmed yet. It must show up in ${needed} checks in a row.` : `Not confirmed yet. It must show up in ${needed} of ${size} checks.`
  return 'Nothing unusual.'
}

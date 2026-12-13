import { useEffect, useState } from 'react'
import { type Behaviour, createExam, defaultSettings, runCheck, setBehaviour } from './rules'
import { students } from './students'

/** Opens part-way through an exam, so the first view already shows alerts. */
function openingExam() {
  let exam = createExam(students.map((student) => student.id))
  exam = setBehaviour(exam, 8, 'phone')
  exam = setBehaviour(exam, 10, 'left')
  return runCheck(runCheck(exam))
}

export function useExam(running: boolean) {
  const [exam, setExam] = useState(openingExam)
  const [selected, setSelected] = useState(10)

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => {
      if (!document.hidden) setExam((current) => runCheck(current))
    }, defaultSettings.interval * 1000)
    return () => clearInterval(timer)
  }, [running])

  return {
    exam,
    selected,
    select: setSelected,
    behave: (behaviour: Behaviour) => setExam((current) => setBehaviour(current, selected, behaviour)),
  }
}

import { useEffect, useRef, useState } from 'react'
import { Bubble } from '../components/Bubble'
import { SectionTitle } from '../components/SectionTitle'
import { useMediaQuery } from '../useMediaQuery'
import { DetectionFrame } from './DetectionFrame'

const steps = [
  { title: 'Find everyone', text: 'YOLO12 spots people, phones and other listed items. ByteTrack gives each person a number, the only identity the system has.' },
  { title: 'Measure each face', text: 'MediaPipe turns one face at a time into numbers: head angle, eye position and lip gap.' },
  { title: 'Match phones to hands', text: 'A phone belongs to whoever has the closest wrist. In a packed row, people overlap but hands rarely do.' },
  { title: 'Look again', text: 'Turning or talking must show up in two checks, two seconds apart. Phones skip the wait.' },
  { title: 'Save the evidence', text: 'During an exam session, it keeps the frame with the student outlined, plus a short clip. A person decides what it means.' },
]

export function HowItWorks() {
  const list = useRef<HTMLOListElement>(null)
  const [step, setStep] = useState(0)
  const sideBySide = useMediaQuery('(min-width: 1024px), (min-width: 640px) and (max-height: 500px)')

  useEffect(() => {
    if (!list.current) return
    const items = [...list.current.children]
    // A step is current while it crosses this line. On phones the line sits below the pinned frame.
    const line = sideBySide ? 50 : 72
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setStep(items.indexOf(entry.target))
      },
      { rootMargin: `-${line}% 0px -${100 - line}% 0px` },
    )
    for (const item of items) observer.observe(item)
    return () => observer.disconnect()
  }, [sideBySide])

  return (
    <section className="border-t border-rule">
      <div className="shell pt-[clamp(4.5rem,9vw,8rem)]">
        <SectionTitle>What happens every two seconds</SectionTitle>
        <p className="mt-5 max-w-[46ch] text-lead text-soft">Follow one camera frame from the exam hall to the evidence folder.</p>
      </div>
      <div className="shell side:grid side:grid-cols-[1fr_1.45fr] side:gap-x-20">
        <div className="sticky top-[4.5rem] z-10 bg-white py-4 side:order-2 side:flex side:h-[calc(100svh-4.5rem)] side:items-center side:py-0">
          <div className="mx-auto aspect-[5/4] max-h-[42svh] overflow-hidden bg-blush side:max-h-[calc(100svh-6rem)] side:w-full">
            <DetectionFrame step={step} />
          </div>
        </div>
        <ol ref={list} className="side:order-1 side:pb-[8vh]">
          {steps.map(({ title, text }, index) => {
            const current = index === step
            return (
              <li key={title} className={`flex min-h-[44svh] gap-4 pt-8 transition-colors duration-500 side:min-h-[72vh] side:items-center side:pt-0 ${current ? 'text-ink' : 'text-soft'}`}>
                <Bubble state={current ? 'filled' : 'empty'} className="mt-2.5 side:mt-0" />
                <div>
                  <h3 className="text-2xl font-bold xl:text-3xl tracking-tight">{title}</h3>
                  <p className="mt-2 max-w-[38ch] text-lg">{text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

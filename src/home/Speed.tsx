import { useLayoutEffect, useRef } from 'react'
import { SectionTitle } from '../components/SectionTitle'
import { gsap, prefersReducedMotion } from '../motion'

const FRAMES = 20
const SECONDS = 2
const ANALYSIS_SECONDS = 0.441

/** Two real seconds of the system, played at real speed. */
export function Speed() {
  const chart = useRef<HTMLDivElement>(null)
  const timeline = useRef<gsap.core.Timeline>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const still = prefersReducedMotion()
      timeline.current = gsap
        .timeline({
          paused: still,
          defaults: { ease: 'none' },
          scrollTrigger: still ? undefined : { trigger: chart.current, start: 'top 70%', once: true },
        })
        .from('[data-frame]', { opacity: 0.25, duration: 0.05, stagger: SECONDS / FRAMES }, 0)
        .from('[data-work]', { scaleX: 0, duration: ANALYSIS_SECONDS }, 0)
        .from('[data-clock]', { scaleX: 0, duration: SECONDS }, 0)
      if (still) timeline.current.progress(1)
    }, chart)
    return () => context.revert()
  }, [])

  return (
    <section className="bg-pen text-white [&_:focus-visible]:outline-white">
      <div className="shell py-[clamp(4.5rem,9vw,8rem)]">
        <SectionTitle>Smooth video, slower thinking</SectionTitle>
        <p className="mt-5 max-w-[50ch] text-lead">
          Running the AI on every frame would swamp an ordinary processor. So the video keeps flowing, and the AI looks once every two seconds.
        </p>

        <div ref={chart} className="mt-14 lg:mt-20">
          <div className="grid gap-x-10 gap-y-3 lg:grid-cols-[13rem_1fr]">
            <p className="font-bold lg:self-center">
              Live video <span className="block font-normal">20 frames</span>
            </p>
            <div aria-hidden="true" className="flex h-16 justify-between">
              {Array.from({ length: FRAMES }, (_, index) => (
                <span key={index} data-frame className="w-[2.4%] bg-white" />
              ))}
            </div>
            <p className="mt-5 font-bold lg:mt-0 lg:self-center">
              AI analysis <span className="block font-normal">1 frame, 441 ms of work</span>
            </p>
            <div aria-hidden="true" className="h-16 bg-white/20">
              <div data-work className="h-full origin-left bg-pink" style={{ width: `${(ANALYSIS_SECONDS / SECONDS) * 100}%` }} />
            </div>
            <div aria-hidden="true" className="lg:col-start-2">
              <div data-clock className="h-1 origin-left bg-white" />
              <div className="mt-2 flex justify-between tabular-nums">
                <span>0 s</span>
                <span>1 s</span>
                <span>2 s</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <p className="max-w-[60ch]">Average measured on my own computer, without a graphics card and with one student in view. More students take longer.</p>
          <button
            type="button"
            onClick={() => timeline.current?.restart()}
            className="min-h-12 rounded-full border-2 border-white px-6 font-medium transition-colors duration-300 hover:bg-white hover:text-pen"
          >
            Play again
          </button>
        </div>
      </div>
    </section>
  )
}

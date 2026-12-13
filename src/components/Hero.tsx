import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { explain, HallControls } from '../exam/HallControls'
import { HallFlat } from '../exam/HallFlat'
import { useExam } from '../exam/useExam'
import { useMediaQuery } from '../useMediaQuery'
import { ErrorBoundary } from './ErrorBoundary'

const Hall3D = lazy(() => import('../exam/Hall3D'))

function supportsWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return context !== null
  } catch {
    return false
  }
}

export function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [webgl] = useState(supportsWebGL)
  const roomy = useMediaQuery('(min-width: 768px) and (prefers-reduced-motion: no-preference)')
  const { exam, selected, select, behave } = useExam(visible)
  const candidate = exam.candidates.find(({ id }) => id === selected)

  useEffect(() => {
    if (!stage.current) return
    const observer = new IntersectionObserver(([entry]) => entry && setVisible(entry.isIntersecting))
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  const flatHall = <HallFlat exam={exam} selected={selected} onSelect={select} />
  const in3D = roomy && webgl

  return (
    <>
      <div ref={stage} className={`relative overflow-hidden bg-pink ${in3D ? 'h-[clamp(37rem,calc(100svh-15.5rem),62rem)]' : ''}`}>
        <div ref={copy} className="pointer-events-none relative z-10">
          <div className="shell grid gap-x-16 gap-y-6 pt-[clamp(2rem,4vw,3.5rem)] pb-4 lg:grid-cols-[1.45fr_1fr] lg:items-end">
            <h1 className="text-hero font-bold">AI exam invigilation that runs on one ordinary computer</h1>
            <div>
              <p className="max-w-[46ch] text-lead">It flags phones, turned heads and talking, then saves evidence for a person to judge.</p>
              <div className="pointer-events-auto mt-5 flex w-fit flex-wrap gap-3">
                <Link to="/demo" className="flex min-h-12 items-center rounded-full bg-ink px-6 font-medium text-white transition-colors duration-300 hover:bg-pen">
                  Try the demo
                </Link>
                <Link
                  to="/docs"
                  className="flex min-h-12 items-center rounded-full border-2 border-ink px-6 font-medium transition-colors duration-300 hover:border-pen hover:bg-pen hover:text-white"
                >
                  Read the docs
                </Link>
              </div>
            </div>
          </div>
        </div>
        {in3D ? (
          <div className="absolute inset-0">
            <ErrorBoundary fallback={<div className="absolute inset-x-0 bottom-0">{flatHall}</div>}>
              <Suspense fallback={null}>
                <Hall3D exam={exam} selected={selected} onSelect={select} copy={copy} />
              </Suspense>
            </ErrorBoundary>
          </div>
        ) : (
          flatHall
        )}
      </div>
      {candidate && (
        <HallControls
          candidate={candidate}
          message={explain(candidate)}
          note="Illustrated simulation using the real system's alert timing."
          onSelect={select}
          onBehave={behave}
        />
      )}
    </>
  )
}

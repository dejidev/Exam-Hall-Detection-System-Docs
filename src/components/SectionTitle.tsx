import { type ReactNode, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../motion'

export function SectionTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  const title = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const context = gsap.context(() => {
      gsap.from(title.current, {
        y: 32,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: title.current, start: 'top 90%', once: true },
      })
    })
    return () => context.revert()
  }, [])

  return (
    <h2 ref={title} className={`text-title font-bold ${className}`}>
      {children}
    </h2>
  )
}

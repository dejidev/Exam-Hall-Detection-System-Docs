import { drawStudent } from '../exam/drawing'
import { students } from '../exam/students'

const portrait = students.find(({ id }) => id === 10)

export function Opening() {
  return (
    <section className="overflow-hidden bg-pink">
      <div className="shell grid gap-x-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div className="pt-[clamp(3rem,7vw,7rem)] pb-[clamp(2rem,6vw,6rem)]">
          <h1 className="text-display font-bold">Teaching an ordinary computer to watch an exam</h1>
          <p className="mt-7 max-w-[46ch] text-lead">How I designed it, the mistakes I found along the way, and how well it works.</p>
          <p className="mt-7 font-medium">Final year project, BSc Systems Engineering, University of Lagos</p>
        </div>
        {portrait && (
          <svg viewBox="-135 -175 270 235" aria-hidden="true" className="mx-auto block w-full max-w-[21rem] overflow-visible lg:max-w-none">
            <g dangerouslySetInnerHTML={{ __html: drawStudent(portrait, 'left') }} />
            <rect x="-1500" y="56" width="3000" height="10" fill="#a83f5f" />
            <path d="M-94-110V-158H-46M46-158H94V-110M94 0V46H46M-46 46H-94V0" fill="none" stroke="#1f3df2" strokeWidth="5" />
          </svg>
        )}
      </div>
    </section>
  )
}

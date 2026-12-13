import { useState } from 'react'
import { Bubble } from '../components/Bubble'
import { SectionTitle } from '../components/SectionTitle'
import { drawStudent } from '../exam/drawing'
import { students } from '../exam/students'

const PEN = '#1f3df2'
const subject = students.find(({ id }) => id === 8)

const methods = [
  { id: 'first', label: 'First method', text: 'Measures how far the nose sits from the middle of the shoulders.' },
  { id: 'final', label: 'Final method', text: 'Fits a 3D face model to six points on the face and reads the angle of the head.' },
] as const
type Method = (typeof methods)[number]['id']

type Point = readonly [number, number]
type Pose = {
  title: string
  turned: boolean
  /** Nose, chin, eye corners and mouth corners, in the drawing's units. */
  face: readonly [Point, ...Point[]]
}

const poses: Pose[] = [
  { title: 'Turning to look left', turned: true, face: [[-17, -78], [-8, -51], [-37, -88], [-1, -88], [-28, -64], [-10, -64]] },
  { title: 'Leaning over to write', turned: false, face: [[-19, -65], [-13, -43], [-39, -74], [-5, -79], [-25, -52], [-8, -55]] },
]

/** The first method sees any sideways shift of the nose as a turn. */
const verdict = (method: Method, turned: boolean) => (method === 'first' || turned ? 'turned' : 'facing forward')

function Overlay({ method, pose }: { method: Method; pose: Pose }) {
  const [[x, y]] = pose.face
  if (method === 'first') {
    return (
      <g stroke={PEN} strokeWidth="3.5" strokeLinecap="round" fill="#fff">
        <path d="M-56-20H56" />
        <path d={`M0-20V${y}`} strokeDasharray="5 6" />
        <path d={`M0 ${y}H${x}`} />
        <circle cx="-56" cy="-20" r="5" />
        <circle cx="56" cy="-20" r="5" />
        <circle cx={x} cy={y} r="5" />
      </g>
    )
  }
  return (
    <g stroke={PEN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="#fff">
      {pose.turned ? <path d={`M${x} ${y}h-58m0 0l11-9m-11 9l11 9`} strokeWidth="5" fill="none" /> : <circle cx={x} cy={y} r="10" fill="none" strokeWidth="4" />}
      {pose.face.map(([cx, cy]) => (
        <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r="3.6" />
      ))}
    </g>
  )
}

export function HeadMethod() {
  const [method, setMethod] = useState<Method>('first')

  return (
    <section className="bg-blush">
      <div className="shell py-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2 lg:items-end">
          <SectionTitle>My first method couldn't tell leaning from looking</SectionTitle>
          <p className="max-w-[54ch] text-lg">
            It was quick to run, and other projects had used it. But students lean and shift all through an exam, and to this method that looked just like a turned head. I replaced it with one that measures the head alone.
          </p>
        </div>

        <fieldset className="mt-12 flex flex-wrap gap-x-9 gap-y-1">
          <legend className="sr-only">Compare the two methods</legend>
          {methods.map(({ id, label }) => (
            <label
              key={id}
              className="group relative flex min-h-11 cursor-pointer items-center gap-2.5 rounded text-lg font-bold has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-pen"
            >
              <input type="radio" name="method" checked={method === id} onChange={() => setMethod(id)} className="sr-only" />
              <Bubble state={method === id ? 'filled' : 'empty'} className={method === id ? '' : 'group-hover:border-ink'} />
              {label}
            </label>
          ))}
        </fieldset>
        <p className="mt-2 min-h-[3em] max-w-[70ch] text-lg sm:min-h-[1.5em]">{methods.find(({ id }) => id === method)?.text}</p>

        <div role="status" className="mt-6 grid gap-8 md:grid-cols-2">
          {poses.map((pose) => {
            const answer = verdict(method, pose.turned)
            const wrong = !pose.turned && answer === 'turned'
            return (
              <figure key={pose.title}>
                <svg viewBox="-190 -176 380 248" aria-hidden="true" className="block w-full bg-pink">
                  {subject && <g dangerouslySetInnerHTML={{ __html: pose.turned ? drawStudent(subject, 'left') : drawStudent(subject, 'writing', false, -14) }} />}
                  <rect x="-190" y="56" width="380" height="16" fill="#a83f5f" />
                  <Overlay method={method} pose={pose} />
                </svg>
                <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-lg">
                  <span className="font-bold">{pose.title}</span>
                  <span className={`font-medium ${wrong ? 'text-pen' : ''}`}>
                    Read as {answer}
                    {wrong && ', wrongly'}
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}

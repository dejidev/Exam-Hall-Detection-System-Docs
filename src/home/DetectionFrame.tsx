import { memo, useEffect, useLayoutEffect, useRef } from 'react'
import { BOX, drawStudent } from '../exam/drawing'
import type { Behaviour } from '../exam/rules'
import { students } from '../exam/students'
import { gsap, prefersReducedMotion } from '../motion'

const WIDTH = 800
const HEIGHT = 640

const seats = [
  { id: 8, x: 400, y: 250, scale: 1.15, behaviour: 'phone' },
  { id: 10, x: 185, y: 455, scale: 1.35, behaviour: 'left' },
  { id: 11, x: 615, y: 455, scale: 1.35, behaviour: 'writing' },
] satisfies { id: number; x: number; y: number; scale: number; behaviour: Behaviour }[]

/** Centre the picture on a point in the hall. */
const lookAt = (x: number, y: number, scale: number) => ({ x: WIDTH / 2 - x * scale, y: HEIGHT / 2 - y * scale, scale })

function buildTimeline(root: SVGSVGElement) {
  const part = (name: string) => root.querySelectorAll(`[data-part="${name}"]`)
  const pen = '#1f3df2'
  const timeline = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: 'power2.inOut' } })

  gsap.set(part('world'), { svgOrigin: '0 0' })
  gsap.set(part('card'), { svgOrigin: `${WIDTH / 2} ${HEIGHT / 2}` })
  gsap.set(part('clip'), { svgOrigin: `${WIDTH / 2} ${HEIGHT / 2}`, scale: 0.6 })

  // 1. Find people and objects
  timeline
    .from(part('box'), { strokeDashoffset: 1, stagger: 0.08 }, 0)
    .from(part('number'), { opacity: 0, duration: 0.2, stagger: 0.08 }, 0.35)
    .from(part('phone'), { opacity: 0, duration: 0.2 }, 0.6)
    .addLabel('step0', 1)
  // 2. Measure one face
  timeline
    .to(part('world'), lookAt(178, 350, 2.1), 1)
    .from(part('landmark'), { opacity: 0, duration: 0.15, stagger: 0.02 }, 1.4)
    .from(part('angle'), { opacity: 0, x: 14, duration: 0.3 }, 1.65)
    .addLabel('step1', 2)
  // 3. Match the phone to a wrist
  timeline
    .to(part('face'), { opacity: 0, duration: 0.2 }, 2)
    .to(part('world'), lookAt(404, 255, 2.3), 2)
    .from(part('wrist'), { opacity: 0, duration: 0.2, stagger: 0.1 }, 2.4)
    .from(part('link'), { strokeDashoffset: 1, duration: 0.3 }, 2.55)
    .to(part('owner'), { stroke: pen, strokeWidth: 7, duration: 0.15 }, 2.8)
    .to(part('owner-tag'), { fill: pen, duration: 0.15 }, 2.8)
    .addLabel('step2', 3)
  // 4. Wait for a second check
  timeline
    .to(part('hands'), { opacity: 0, duration: 0.2 }, 3)
    .to(part('world'), { x: 0, y: 0, scale: 1 }, 3)
    .from(part('first'), { opacity: 0, y: 16, duration: 0.2 }, 3.35)
    .from(part('second'), { opacity: 0, y: 16, duration: 0.2 }, 3.7)
    .to(part('turned'), { stroke: pen, strokeWidth: 7, duration: 0.1 }, 3.85)
    .to(part('turned-tag'), { fill: pen, duration: 0.1 }, 3.85)
    .addLabel('step3', 4)
  // 5. Save the evidence
  timeline
    .to([part('checks'), part('others')], { opacity: 0, duration: 0.2 }, 4)
    .to(part('card'), { scale: 0.7, rotation: -4, x: -34, y: -24 }, 4.1)
    .to(part('clip'), { scale: 0.7, rotation: 6, x: 46, y: -6 }, 4.1)
    .addLabel('step4', 5)

  return timeline
}

function Landmarks() {
  // Student 10's face, in that student's own drawing units.
  const points = [[-41, -88], [-30, -92], [-22, -88], [-8, -88], [4, -92], [13, -88], [-19, -76], [-27, -64], [-19, -60], [-10, -64]]
  return points.map(([x, y]) => <circle key={`${x} ${y}`} data-part="landmark" cx={x} cy={y} r="2.6" fill="#fff" stroke="#1f3df2" strokeWidth="1.8" />)
}

/** One camera frame, carried through every detection step. */
export const DetectionFrame = memo(function DetectionFrame({ step }: { step: number }) {
  const svg = useRef<SVGSVGElement>(null)
  const timeline = useRef<gsap.core.Timeline>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (svg.current) timeline.current = buildTimeline(svg.current)
    })
    return () => context.revert()
  }, [])

  useEffect(() => {
    const current = timeline.current
    if (!current) return
    if (prefersReducedMotion()) {
      current.seek(`step${step}`)
      return
    }
    const distance = Math.abs(step + 1 - current.time())
    const tween = current.tweenTo(`step${step}`, { duration: Math.min(0.5 + distance * 0.9, 2), ease: 'none' })
    return () => void tween.kill()
  }, [step])

  return (
    <svg ref={svg} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" className="block size-full">
      <clipPath id="picture">
        <rect width={WIDTH} height={HEIGHT} />
      </clipPath>

      <g data-part="clip">
        <rect x="-16" y="-16" width={WIDTH + 32} height={HEIGHT + 32} fill="#261a26" />
        <path d="M724 250 796 296 724 342Z" fill="#fff" />
      </g>

      <g data-part="card">
        <rect x="-18" y="-18" width={WIDTH + 36} height={HEIGHT + 118} fill="#fff" />
        <text x="10" y={HEIGHT + 62} fontSize="40" fontWeight="650" fill="#261a26">
          Looking left, student 10
        </text>
        <g clipPath="url(#picture)">
          <g data-part="world">
            <rect x="-400" y="-400" width="1600" height="720" fill="#f7a9bb" />
            <rect x="-400" y="236" width="1600" height="10" fill="#e88ca5" />
            <rect x="-400" y="320" width="1600" height="800" fill="#e88ca5" />
            {seats.map(({ id, x, y, scale, behaviour }) => {
              const student = students.find((each) => each.id === id)
              if (!student) return null
              const desk = y + 56 * scale
              const boxPart = id === 8 ? 'owner' : id === 10 ? 'turned' : 'plain'
              return (
                <g key={id}>
                  <g transform={`translate(${x} ${y}) scale(${scale})`} dangerouslySetInnerHTML={{ __html: drawStudent(student, behaviour) }} />
                  <rect x={x - 165} y={desk} width="330" height="16" fill="#a83a5e" />
                  <rect x={x - 152} y={desk + 16} width="304" height={id === 8 ? 74 : 200} fill="#be5272" />
                  <g data-part={id === 10 ? undefined : 'others'}>
                    <g data-part={boxPart} fill="none" stroke="#fff" strokeWidth="4">
                      <rect
                        data-part="box"
                        pathLength="1"
                        strokeDasharray="1"
                        x={x + BOX.x * scale}
                        y={y + BOX.y * scale}
                        width={BOX.width * scale}
                        height={BOX.height * scale}
                      />
                    </g>
                    <g data-part="number" transform={`translate(${x + BOX.x * scale} ${y + BOX.y * scale})`}>
                      <rect data-part={`${boxPart}-tag`} x="-2" y="-2" width="46" height="36" fill="#261a26" />
                      <text x="21" y="24" textAnchor="middle" fontSize="23" fontWeight="700" fill="#fff">
                        {id}
                      </text>
                    </g>
                  </g>
                </g>
              )
            })}

            <g data-part="others">
              <g data-part="phone">
                <rect x="408" y="240" width="46" height="64" fill="none" stroke="#1f3df2" strokeWidth="4" />
                <rect x="334" y="238" width="74" height="28" fill="#1f3df2" />
                <text x="371" y="258" textAnchor="middle" fontSize="18" fontWeight="650" fill="#fff">
                  phone
                </text>
              </g>
              <g data-part="hands">
                <path data-part="link" pathLength="1" strokeDasharray="1" d="M442 301 431 273" stroke="#1f3df2" strokeWidth="4" />
                <circle data-part="wrist" cx="364" cy="306" r="7" fill="#fff" stroke="#261a26" strokeWidth="3.5" />
                <g data-part="wrist">
                  <circle cx="442" cy="301" r="7" fill="#fff" stroke="#1f3df2" strokeWidth="3.5" />
                  <rect x="456" y="290" width="54" height="24" fill="#1f3df2" />
                  <text x="483" y="307" textAnchor="middle" fontSize="16" fontWeight="650" fill="#fff">
                    wrist
                  </text>
                </g>
              </g>
            </g>

            <g data-part="face">
              <g transform="translate(185 455) scale(1.35)">
                <Landmarks />
              </g>
              <g data-part="angle">
                <path d="M152 350H88M88 350 102 339M88 350 102 361" stroke="#1f3df2" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="30" y="300" width="94" height="28" fill="#1f3df2" />
                <text x="77" y="320" textAnchor="middle" fontSize="17" fontWeight="650" fill="#fff">
                  turned left
                </text>
              </g>
            </g>
          </g>

          <g data-part="checks" fontSize="28" fontWeight="650">
            <g data-part="first">
              <rect x="166" y="560" width="200" height="56" fill="#261a26" />
              <text x="266" y="598" textAnchor="middle" fill="#fff">
                First check
              </text>
            </g>
            <g data-part="second">
              <rect x="374" y="560" width="260" height="56" fill="#1f3df2" />
              <text x="504" y="598" textAnchor="middle" fill="#fff">
                2 seconds later
              </text>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
})

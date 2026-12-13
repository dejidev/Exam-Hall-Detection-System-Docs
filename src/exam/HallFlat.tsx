import { useMediaQuery } from '../useMediaQuery'
import { BOX, drawStudent } from './drawing'
import type { Exam, Status } from './rules'
import { students } from './students'

const rows = [
  { y: 190, scale: 0.64, spread: 86 },
  { y: 325, scale: 0.9, spread: 106 },
  { y: 492, scale: 1.2, spread: 128 },
] as const

const strokes: Record<Status, { width: number; dash?: string }> = {
  clear: { width: 2 },
  waiting: { width: 2, dash: '7 5' },
  alert: { width: 4 },
  quiet: { width: 3, dash: '7 5' },
}

type HallFlatProps = { exam: Exam; selected: number; onSelect: (id: number) => void; className?: string }

const fullSize = 'h-[46svh] max-h-[30rem] min-h-80 md:aspect-[5/2] md:h-auto md:max-h-none'

/** The same hall without WebGL, for phones and reduced motion. The controls below it are the accessible version. */
export function HallFlat({ exam, selected, onSelect, className = fullSize }: HallFlatProps) {
  const narrow = useMediaQuery('(max-width: 767px)')
  // Only part of the hall fits on a phone, so slide it to the selected student.
  const focus = students.find((student) => student.id === selected)
  const pan = narrow && focus ? -focus.x * rows[focus.row].spread : 0

  return (
    <svg
      viewBox="-700 40 1400 560"
      preserveAspectRatio={className === fullSize || narrow ? 'xMidYMax slice' : 'xMidYMax meet'}
      aria-hidden="true"
      className={`block w-full ${className}`}
    >
      <rect x="-3000" y="128" width="6000" height="480" fill="#ee98ae" />
      <rect x="-3000" y="120" width="6000" height="13" fill="#dd7a95" />
      <rect x="-3000" y="232" width="6000" height="400" fill="#e88da5" />
      <g className="transition-transform duration-700 ease-calm" style={{ transform: `translateX(${pan}px)` }}>
        {students.map((student, index) => {
          const candidate = exam.candidates[index]
          if (!candidate) return null
          const row = rows[student.row]
          const { width, dash } = strokes[candidate.status]
          const flagged = candidate.status === 'alert' || candidate.status === 'quiet'
          const colour = flagged ? '#1f3df2' : '#ffffff'
          return (
            <g
              key={student.id}
              transform={`translate(${student.x * row.spread} ${row.y}) scale(${row.scale})`}
              onClick={() => onSelect(student.id)}
              className="cursor-pointer"
            >
              <ellipse cx="14" cy="178" rx="150" ry="22" fill="#c75f7e" opacity=".5" />
              <path d="M-112 42H112L128 72H-128Z" fill="#e58ba3" />
              <path d="M-128 72H128V84H-128Z" fill="#a83f5f" />
              <path d="M-116 84H116V178H-116Z" fill="#bf5574" />
              <path d="M-116 84H116V98H-116Z" fill="#93385a" />
              <path d="M-32 54H30L36 69H-40Z" fill="#fff" />
              <g dangerouslySetInnerHTML={{ __html: drawStudent(student, candidate.behaviour, candidate.behaviour === 'talking') }} />
              <rect {...BOX} fill="transparent" stroke={colour} strokeWidth={width} strokeDasharray={dash} vectorEffect="non-scaling-stroke" />
              <g transform={`translate(${BOX.x} ${BOX.y}) scale(${1 / row.scale})`}>
                <rect width={student.id > 9 ? 37 : 28} height="27" fill={colour} />
                <text x="8" y="20" fontSize="19" fontWeight="700" fill={flagged ? '#fff' : '#261a26'}>
                  {student.id}
                </text>
              </g>
              {student.id === selected && <path d="M-13-186H13L0-167Z" fill="#261a26" />}
            </g>
          )
        })}
      </g>
    </svg>
  )
}

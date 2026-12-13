import { Canvas, useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BoxGeometry, type CanvasTexture, CircleGeometry, MeshBasicMaterial, type PerspectiveCamera, PlaneGeometry } from 'three'
import { DESK_LINE, STUDENT_VIEW } from './drawing'
import type { Candidate, Exam } from './rules'
import { type Student, students } from './students'
import { BOX_VIEW, boxTexture, studentTexture } from './textures'

gsap.registerPlugin(ScrollTrigger)

/* World units are metres. 100 drawing units are 1 metre. */
const DESK_HEIGHT = 0.95
const ROW_Z = [0, 3, 5.6] as const
const CAMERA = { x: 0, y: 4.9, z: 12.6 }
/** The slice of the view, as slopes from the camera, that the students fill. */
const VIEW_TOP = -0.105
const VIEW_BOTTOM = -0.605

const flat = (color: string) => new MeshBasicMaterial({ color })
const centreOf = (view: { y: number; height: number }) => DESK_HEIGHT + (DESK_LINE - (view.y + view.height / 2)) / 100

const geometry = {
  student: new PlaneGeometry(STUDENT_VIEW.width / 100, STUDENT_VIEW.height / 100),
  box: new PlaneGeometry(BOX_VIEW.width / 100, BOX_VIEW.height / 100),
  top: new BoxGeometry(2.5, 0.09, 1.05),
  body: new BoxGeometry(2.3, DESK_HEIGHT - 0.09, 0.85),
  lip: new PlaneGeometry(2.3, 0.14),
  paper: new PlaneGeometry(0.62, 0.36),
  shadow: new CircleGeometry(1, 40),
  floor: new PlaneGeometry(80, 24),
  wall: new PlaneGeometry(80, 1),
}

const side = flat('#a83f5f')
const topMaterials = [side, side, flat('#e58ba3'), side, side, side]
const bodyMaterials = [side, side, side, side, flat('#bf5574'), side]
const material = {
  lip: flat('#93385a'),
  paper: flat('#ffffff'),
  floor: flat('#e88da5'),
  panel: flat('#ee98ae'),
  rail: flat('#dd7a95'),
  shadow: new MeshBasicMaterial({ color: '#c75f7e', transparent: true, opacity: 0.5, depthWrite: false }),
}

/** Keeps showing the old texture until the new one is ready. `key` covers everything `load` depends on. */
function useTexture(load: () => Promise<CanvasTexture>, key: string) {
  const [texture, setTexture] = useState<CanvasTexture | null>(null)
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => {
    let current = true
    load()
      .then((next) => {
        if (!current) return
        setTexture(next)
        invalidate()
      })
      .catch((error: unknown) => console.error('Could not draw part of the exam hall', error))
    return () => {
      current = false
    }
  }, [key, invalidate])
  return texture
}

function Desk() {
  return (
    <>
      <mesh geometry={geometry.shadow} material={material.shadow} position={[0.25, 0.01, 0.2]} rotation-x={-Math.PI / 2} scale={[1.7, 0.95, 1]} />
      <mesh geometry={geometry.body} material={bodyMaterials} position={[0, (DESK_HEIGHT - 0.09) / 2, 0]} />
      <mesh geometry={geometry.lip} material={material.lip} position={[0, DESK_HEIGHT - 0.16, 0.43]} />
      <mesh geometry={geometry.top} material={topMaterials} position={[0, DESK_HEIGHT - 0.045, 0]} />
      <mesh geometry={geometry.paper} material={material.paper} position={[0, DESK_HEIGHT + 0.006, 0.2]} rotation={[-Math.PI / 2, 0, 0.05]} />
    </>
  )
}

type SeatProps = { student: Student; candidate: Candidate; selected: boolean; mouthOpen: boolean; onSelect: (id: number) => void }

function Seat({ student, candidate, selected, mouthOpen, onSelect }: SeatProps) {
  const { behaviour, status } = candidate
  const open = behaviour === 'talking' && mouthOpen
  const z = ROW_Z[student.row]
  const size = (CAMERA.z - z) / (CAMERA.z - ROW_Z[2])
  const figure = useTexture(() => studentTexture(student, behaviour, open), `${student.id}-${behaviour}-${open}`)
  const box = useTexture(() => boxTexture(student.id, status, selected, size), `${student.id}-${status}-${selected}`)

  return (
    <group position={[student.x, 0, z]}>
      <Desk />
      {figure && (
        <mesh
          geometry={geometry.student}
          position={[0, centreOf(STUDENT_VIEW), -0.1]}
          renderOrder={student.row * 2 + 1}
          onClick={(event) => {
            event.stopPropagation()
            onSelect(student.id)
          }}
          onPointerOver={(event) => {
            event.stopPropagation()
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = ''
          }}
        >
          <meshBasicMaterial map={figure} transparent alphaTest={0.02} />
        </mesh>
      )}
      {box && (
        <mesh geometry={geometry.box} position={[0, centreOf(BOX_VIEW), -0.08]} renderOrder={student.row * 2 + 2}>
          <meshBasicMaterial map={box} transparent depthWrite={false} />
        </mesh>
      )}
    </group>
  )
}

/**
 * Fits the students into the space under the headline at any window size, then
 * drifts with the pointer and scroll. The camera never tilts: it shifts like an
 * architectural lens, so the flat drawings stay undistorted.
 */
function CameraRig({ copy }: { copy: RefObject<HTMLElement | null> }) {
  const camera = useThree((state) => state.camera) as PerspectiveCamera
  const size = useThree((state) => state.size)
  const gl = useThree((state) => state.gl)
  const invalidate = useThree((state) => state.invalidate)
  const drift = useRef({ x: 0, y: 0, intro: 1, scroll: 0 })

  useLayoutEffect(() => {
    const fit = () => {
      const textHeight = copy.current?.offsetHeight ?? 0
      const room = Math.max(220, size.height - textHeight)
      const slopePerPixel = (VIEW_TOP - VIEW_BOTTOM) / room
      const slopeAtTop = VIEW_TOP + (size.height - room) * slopePerPixel
      camera.fov = (2 * Math.atan((size.height * slopePerPixel) / 2) * 180) / Math.PI
      camera.setViewOffset(size.width, size.height, 0, size.height / 2 - slopeAtTop / slopePerPixel, size.width, size.height)
      invalidate()
    }
    fit()
    const observer = new ResizeObserver(fit)
    if (copy.current) observer.observe(copy.current)
    return () => observer.disconnect()
  }, [camera, size, copy, invalidate])

  useEffect(() => {
    const onUpdate = () => invalidate()
    const context = gsap.context(() => {
      gsap.to(drift.current, { intro: 0, duration: 1.8, ease: 'power3.out', onUpdate })
      gsap.to(drift.current, {
        scroll: 1,
        ease: 'none',
        onUpdate,
        scrollTrigger: { trigger: gl.domElement, start: 'top 80px', end: 'bottom top', scrub: 0.6 },
      })
    })
    const moveX = gsap.quickTo(drift.current, 'x', { duration: 1.2, ease: 'power3.out', onUpdate })
    const moveY = gsap.quickTo(drift.current, 'y', { duration: 1.2, ease: 'power3.out', onUpdate })
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || scrollY > innerHeight) return
      moveX(event.clientX / innerWidth - 0.5)
      moveY(event.clientY / innerHeight - 0.5)
    }
    addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      removeEventListener('pointermove', onPointer)
      moveX.tween.kill()
      moveY.tween.kill()
      context.revert()
      document.body.style.cursor = ''
    }
  }, [gl, invalidate])

  useFrame(() => {
    const { x, y, intro, scroll } = drift.current
    camera.position.set(CAMERA.x + x * 1.3, CAMERA.y - y * 0.35 + scroll * 0.5, CAMERA.z + intro * 1.5 - scroll * 1.1)
  })
  return null
}

type Hall3DProps = {
  exam: Exam
  selected: number
  onSelect: (id: number) => void
  /** The headline block that the students must stay clear of. */
  copy: RefObject<HTMLElement | null>
}

export default function Hall3D({ exam, selected, onSelect, copy }: Hall3DProps) {
  const [mouthOpen, setMouthOpen] = useState(true)
  const talking = exam.candidates.some((candidate) => candidate.behaviour === 'talking')

  useEffect(() => {
    if (!talking) return
    const timer = setInterval(() => setMouthOpen((open) => !open), 260)
    return () => clearInterval(timer)
  }, [talking])

  return (
    <Canvas
      flat
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ position: [CAMERA.x, CAMERA.y, CAMERA.z], rotation: [0, 0, 0], near: 0.5, far: 60 }}
      gl={{ antialias: true, alpha: true }}
      className="animate-[fade-in_.6s_ease-out]"
      aria-hidden="true"
    >
      <CameraRig copy={copy} />
      <mesh geometry={geometry.floor} material={material.floor} position={[0, 0, 10]} rotation-x={-Math.PI / 2} />
      <mesh geometry={geometry.wall} material={material.panel} position={[0, 0.8, -2]} scale-y={1.6} />
      <mesh geometry={geometry.wall} material={material.rail} position={[0, 1.65, -1.99]} scale-y={0.14} />
      {students.map((student, index) => {
        const candidate = exam.candidates[index]
        return candidate && <Seat key={student.id} student={student} candidate={candidate} selected={student.id === selected} mouthOpen={mouthOpen} onSelect={onSelect} />
      })}
    </Canvas>
  )
}

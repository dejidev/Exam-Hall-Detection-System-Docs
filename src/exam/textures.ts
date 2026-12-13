import { CanvasTexture, SRGBColorSpace } from 'three'
import { BOX, drawStudent, STUDENT_VIEW } from './drawing'
import type { Behaviour, Status } from './rules'
import type { Student } from './students'

const SCALE = 3.2
/** Leaves room above the box for the selection arrow. */
export const BOX_VIEW = { x: -115, y: -215, width: 230, height: 280 }

const cache = new Map<string, Promise<CanvasTexture>>()

function cached(key: string, create: () => Promise<CanvasTexture>) {
  let texture = cache.get(key)
  if (!texture) {
    texture = create()
    cache.set(key, texture)
  }
  return texture
}

function canvasFor(view: { width: number; height: number }) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(view.width * SCALE)
  canvas.height = Math.round(view.height * SCALE)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('2D canvas is not available')
  return { canvas, context }
}

function toTexture(canvas: HTMLCanvasElement) {
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

export function studentTexture(student: Student, behaviour: Behaviour, mouthOpen: boolean) {
  return cached(`student-${student.id}-${behaviour}-${mouthOpen}`, async () => {
    const { x, y, width, height } = STUDENT_VIEW
    const { canvas, context } = canvasFor(STUDENT_VIEW)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="${x} ${y} ${width} ${height}">${drawStudent(student, behaviour, mouthOpen)}</svg>`
    const image = new Image()
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    await image.decode()
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return toTexture(canvas)
  })
}

/** `size` grows lines and labels in the far rows so they stay readable. */
export function boxTexture(id: number, status: Status, selected: boolean, size: number) {
  return cached(`box-${id}-${status}-${selected}`, async () => {
    await document.fonts.load('700 20px "Archivo Variable"')
    const { canvas, context: c } = canvasFor(BOX_VIEW)
    c.scale(SCALE, SCALE)
    c.translate(-BOX_VIEW.x, -BOX_VIEW.y)

    const flagged = status === 'alert' || status === 'quiet'
    const colour = flagged ? '#1f3df2' : '#ffffff'
    c.strokeStyle = colour
    c.lineWidth = (status === 'alert' ? 4.5 : flagged ? 3.2 : 2.2) * size
    if (status === 'quiet' || status === 'waiting') c.setLineDash([9 * size, 6 * size])
    c.strokeRect(BOX.x, BOX.y, BOX.width, BOX.height)

    const label = String(id)
    c.font = `700 ${15 * size}px "Archivo Variable", Arial, sans-serif`
    const width = c.measureText(label).width + 13 * size
    c.fillStyle = colour
    c.fillRect(BOX.x, BOX.y, width, 22 * size)
    c.fillStyle = flagged ? '#ffffff' : '#261a26'
    c.textBaseline = 'middle'
    c.fillText(label, BOX.x + 6.5 * size, BOX.y + 11.8 * size)

    if (selected) {
      const tip = BOX.y - 8
      c.fillStyle = '#261a26'
      c.beginPath()
      c.moveTo(0, tip)
      c.lineTo(-10 * size, tip - 14 * size)
      c.lineTo(10 * size, tip - 14 * size)
      c.fill()
    }
    return toTexture(canvas)
  })
}

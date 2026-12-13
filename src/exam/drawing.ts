import type { Behaviour } from './rules'
import type { HairStyle, Student } from './students'

/**
 * Students are drawn once, as SVG markup, and used by both the 3D and flat
 * halls. Origin: middle of the collar. y = DESK_LINE rests on the desk.
 */
export const DESK_LINE = 56
export const STUDENT_VIEW = { x: -115, y: -170, width: 230, height: 230 }
export const BOX = { x: -94, y: -158, width: 188, height: 212 }

const LINE = '#241019'
const SHADE = '#5a1f3a'

type Pose = { headX: number; headY: number; faceX: number; faceY: number }

function pose(behaviour: Behaviour, style: HairStyle): Pose {
  const turn = style === 'scarf' ? 9 : 14
  switch (behaviour) {
    case 'left':
      return { headX: -5, headY: 0, faceX: -turn, faceY: 0 }
    case 'right':
      return { headX: 5, headY: 0, faceX: turn, faceY: 0 }
    case 'talking':
      return { headX: 0, headY: 0, faceX: 0, faceY: 0 }
    case 'phone':
      return { headX: 2, headY: 7, faceX: 4, faceY: 9 }
    case 'writing':
      return { headX: 0, headY: 7, faceX: -1, faceY: 10 }
  }
}

function hairBehind(style: HairStyle, colour: string) {
  if (style === 'afro') return `<path d="M-46-104C-52-168 52-168 46-104C46-82 34-72 22-72H-22C-34-72-46-82-46-104Z" fill="${colour}"/>`
  if (style === 'braids')
    return `<path d="M-37-98C-42-148 42-148 37-98C43-68 47-34 42-8C38-4 30-4 27-9C32-44 30-66 27-82H-27C-30-66-32-44-27-9C-30-4-38-4-42-8C-47-34-43-68-37-98Z" fill="${colour}"/>`
  if (style === 'scarf') return `<path d="M-42-94C-46-150 46-150 42-94C43-64 54-42 50-22C30-8-30-8-50-22C-54-42-43-64-42-94Z" fill="${colour}"/>`
  return ''
}

function hairInFront(style: HairStyle, colour: string) {
  if (style === 'short') return `<path d="M-34-90C-40-142 40-142 34-90C32-101 27-108 18-110C6-113-8-113-18-110C-27-108-32-101-34-90Z" fill="${colour}"/>`
  if (style === 'afro') return `<path d="M-35-90C-42-134 42-134 35-90C31-106 22-113 0-113S-31-106-35-90Z" fill="${colour}"/>`
  if (style === 'braids')
    return `<path d="M-34-88C-39-140 39-140 34-88C31-106 16-114 1-122C-14-114-31-106-34-88Z" fill="${colour}"/><path d="M0-128V-120M-14-126L-20-112M14-126L20-112" stroke="#fff" stroke-opacity=".16" stroke-width="2" stroke-linecap="round"/>`
  return `<path d="M-35-84C-42-142 42-142 35-84C34-110 18-118 0-118S-34-110-35-84Z" fill="${colour}"/><path d="M-35-86C-32-58-17-48 0-48S32-58 35-86C46-58 42-36 26-28C10-22-10-22-26-28C-42-36-46-58-35-86Z" fill="${colour}"/><path d="M-24-40C-8-28 14-30 30-46" stroke="${SHADE}" stroke-opacity=".28" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
}

function ears(behaviour: Behaviour, style: HairStyle, skin: string) {
  if (style === 'scarf') return ''
  const left = behaviour === 'left' ? '' : `<ellipse cx="${behaviour === 'right' ? -29 : -33}" cy="-86" rx="6" ry="9" fill="${skin}"/>`
  const right = behaviour === 'right' ? '' : `<ellipse cx="${behaviour === 'left' ? 29 : 33}" cy="-86" rx="6" ry="9" fill="${skin}"/>`
  return left + right
}

export function drawStudent({ skin, hair, shirt, style }: Student, behaviour: Behaviour, mouthOpen = false, lean = 0) {
  const p = pose(behaviour, style)
  const lowered = behaviour === 'writing' || behaviour === 'phone'
  const eyes = lowered
    ? `<path d="M-17-87Q-12-83-7-87M7-87Q12-83 17-87" stroke="#1a0a12" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="-12" cy="-88" rx="3.5" ry="4" fill="#1a0a12"/><ellipse cx="12" cy="-88" rx="3.5" ry="4" fill="#1a0a12"/>`
  const mouth = mouthOpen
    ? `<ellipse cx="0" cy="-64" rx="8" ry="6" fill="#1a0a12"/><path d="M-5-61Q0-57 5-61" fill="#c9496b"/>`
    : `<path d="M-8-65Q0-61 8-65" stroke="${LINE}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
  const rightHand =
    behaviour === 'phone'
      ? `<path d="M34 56L24 26L37 22L50 52Z" fill="${skin}"/><g transform="rotate(8 26 20)"><rect x="12" y="-4" width="28" height="47" rx="5" fill="#1a0a12"/><rect x="15" y="0" width="22" height="38" rx="2.5" fill="#dfe4ff"/><path d="M18 7H30M18 13H34M18 19H27" stroke="#1f3df2" stroke-width="2.4" stroke-linecap="round"/></g><path d="M12 24C20 20 34 22 38 27L36 42H19C13 38 9 28 12 24Z" fill="${skin}"/>`
      : `<ellipse cx="33" cy="51" rx="12" ry="7" fill="${skin}"/><path d="M21 55L41 25" stroke="#1f3df2" stroke-width="4" stroke-linecap="round"/><path d="M25 48Q33 42 41 47" stroke="${skin}" stroke-width="6" fill="none" stroke-linecap="round"/>`
  const collar =
    style === 'scarf'
      ? ''
      : `<path d="M-23-41L0-17L23-41L14-45L0-30L-14-45Z" fill="${shirt}"/><path d="M-23-41L0-17L23-41" stroke="${SHADE}" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linejoin="round"/>`

  return `
    <path d="M-80 56C-84-10-58-32-22-42H22C58-32 84-10 80 56Z" fill="${shirt}"/>
    <path d="M36-37C62-28 83-6 80 56H50C58 22 52-12 36-37Z" fill="${SHADE}" opacity=".17"/>
    <path d="M-54 10C-56 24-54 36-50 44M54 10C56 24 54 36 50 44" stroke="${SHADE}" stroke-opacity=".28" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M-13-64H13V-42L0-26L-13-42Z" fill="${skin}"/><path d="M-13-58C-4-46 6-46 13-58V-45C5-38-5-38-13-45Z" fill="${LINE}" opacity=".32"/>
    ${collar}
    <g transform="translate(${p.headX + lean} ${p.headY}) rotate(${lean * 0.6} 0 -45)">
      ${hairBehind(style, hair)}
      ${style === 'scarf' ? '' : `<path d="M-13-64H13V-44C6-36-6-36-13-44Z" fill="${skin}"/><path d="M-13-56C-4-44 6-44 13-56V-44C6-36-6-36-13-44Z" fill="${LINE}" opacity=".3"/>`}
      ${ears(behaviour, style, skin)}
      <path d="M-33-94C-34-124 34-124 33-94C33-68 17-50 0-50S-33-68-33-94Z" fill="${skin}"/>
      <path d="M15-115C31-111 33-102 33-94C33-68 17-50 0-50C20-62 25-88 15-115Z" fill="${LINE}" opacity=".15"/>
      <g transform="translate(${p.faceX} ${p.faceY})">
        <path d="M-19-98Q-12-102-6-98M6-98Q12-102 19-98" stroke="${LINE}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        ${eyes}<path d="M1-86Q5-77-2-75" stroke="${LINE}" stroke-opacity=".6" stroke-width="2.2" fill="none" stroke-linecap="round"/>${mouth}
      </g>
      ${hairInFront(style, hair)}
    </g>
    <path d="M-80 26C-90 50-74 60-38 57L-35 46C-54 46-62 38-58 18Z" fill="${shirt}"/><path d="M-58 22C-61 38-54 46-37 47" stroke="${SHADE}" stroke-opacity=".3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="-31" cy="51" rx="12" ry="6.5" fill="${skin}"/>
    <path d="M80 26C90 50 74 60 42 56L40 45C56 45 62 38 58 18Z" fill="${shirt}"/><path d="M80 26C90 50 74 60 42 56L41 51C64 54 74 44 70 22Z" fill="${SHADE}" opacity=".17"/>
    ${rightHand}`
}

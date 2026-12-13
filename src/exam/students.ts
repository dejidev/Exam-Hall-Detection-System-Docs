export type HairStyle = 'short' | 'afro' | 'braids' | 'scarf'

export type Student = {
  id: number
  skin: string
  hair: string
  shirt: string
  style: HairStyle
  /** Seat in the 3D room, in metres. Row 0 is the back. */
  row: 0 | 1 | 2
  x: number
}

/** Ordered back row first, so nearer students are drawn over farther ones. */
export const students: Student[] = [
  { id: 1, row: 0, x: -7.4, skin: '#8a4753', hair: '#2d1724', shirt: '#fbd5de', style: 'short' },
  { id: 2, row: 0, x: -4.5, skin: '#6d3443', hair: '#241019', shirt: '#c9496b', style: 'afro' },
  { id: 3, row: 0, x: -1.6, skin: '#935060', hair: '#8f2f50', shirt: '#8f2f50', style: 'scarf' },
  { id: 4, row: 0, x: 1.6, skin: '#5f2c3a', hair: '#241019', shirt: '#ffffff', style: 'short' },
  { id: 5, row: 0, x: 4.5, skin: '#8a4753', hair: '#2d1724', shirt: '#b53a5e', style: 'braids' },
  { id: 6, row: 0, x: 7.4, skin: '#6d3443', hair: '#241019', shirt: '#fbd5de', style: 'short' },
  { id: 7, row: 1, x: -4.5, skin: '#7b3d4b', hair: '#241019', shirt: '#ffffff', style: 'braids' },
  { id: 8, row: 1, x: 0, skin: '#6d3443', hair: '#241019', shirt: '#a12f52', style: 'short' },
  { id: 9, row: 1, x: 4.5, skin: '#935060', hair: '#2d1724', shirt: '#fbd5de', style: 'afro' },
  { id: 10, row: 2, x: -1.68, skin: '#7b3d4b', hair: '#241019', shirt: '#fff3f6', style: 'afro' },
  { id: 11, row: 2, x: 1.68, skin: '#5f2c3a', hair: '#fbd5de', shirt: '#fbd5de', style: 'scarf' },
]

// Positions and velocity in simulation pixels per 1/60 s step.
export const levels = [
  { wells: [[450, 315, 47]], target: [825, 200] },
  { wells: [[370, 163, 65]], target: [820, 330] },
  {
    wells: [
      [355, 280, 56],
      [650, 130, 43],
    ],
    target: [856, 210],
  },
  {
    wells: [
      [318, 140, 56],
      [594, 314, 72],
    ],
    target: [845, 252],
  },
  {
    wells: [
      [282, 307, 51],
      [468, 146, 49],
      [670, 329, 62],
    ],
    target: [862, 250],
  },
]
export function probe(angle, speed) {
  const a = (angle * Math.PI) / 180
  return { x: 65, y: 240, vx: speed * Math.cos(a), vy: -speed * Math.sin(a) }
}
export function tick(p, { wells, target }) {
  for (const [x, y, r] of wells) {
    const dx = x - p.x,
      dy = y - p.y,
      d = Math.hypot(dx, dy)
    if (d < r + 4) return 'impact'
    const g = (r * 17) / d ** 3
    p.vx += dx * g
    p.vy += dy * g
  }
  p.x += p.vx
  p.y += p.vy
  if (Math.hypot(p.x - target[0], p.y - target[1]) < 27) return 'hit'
  if (p.x > 960 || p.y > 480 || p.x < 0 || p.y < 0) return 'miss'
}

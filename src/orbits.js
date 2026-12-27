import { mountCanvas, TAU, rng, dot, star } from './canvas'
import { probe, tick, levels } from './physics.mjs'
const palettes = [
  ['#6bfce5', '#8698ff', '#ec91ff', '#ff693e'],
  ['#ff5267', '#ffc578', '#ff7f24', '#fff8ab'],
  ['#4f7bff', '#9aecff', '#03ecab', '#e5ffff'],
]

export function launchScene(el, state, end) {
  let refresh,
    index = 0
  const sim = state.current
  const random = rng(1234)
  const sky = Array.from({ length: 250 }, () => [
    random() * 960,
    random() * 480,
    0.5 + random() ** 3 * 1.8,
    random() * 6,
  ])
  const art = document.createElement('canvas')
  art.width = 1920
  art.height = 960
  const ink = art.getContext('2d')
  ink.scale(2, 2)
  let particles = [],
    cloud = [],
    drag = -1,
    flight,
    trail = [],
    frame,
    clock = 0
  const well = () => [190 + random() * 580, 115 + random() * 250]
  function reset() {
    cloud = [[480, 240]]
    particles = Array.from(
      { length: document.documentElement.hasAttribute('data-lite') ? 320 : 630 },
      (_, i) => {
        const a = i * (TAU / 7) + random() * 0.13,
          r = 24 + random() ** 1.5 * 253
        const v = Math.sqrt(870 / r) * (0.68 + random() * 0.56)
        return [480 + Math.cos(a) * r, 240 + Math.sin(a) * r, Math.sin(a) * v, -Math.cos(a) * v]
      },
    )
    ink.clearRect(0, 0, 960, 480)
    for (let n = 0; n < 40; n++) paint(0.95)
  }
  function paint(dt) {
    ink.globalCompositeOperation = 'destination-out'
    ink.fillStyle = 'rgba(0,0,0,' + 0.023 * dt + ')'
    ink.fillRect(0, 0, 960, 480)
    ink.globalCompositeOperation = 'lighter'
    ink.lineWidth = 1.08
    for (let i = 0; i < 4; i++) {
      ink.strokeStyle = palettes[sim.palette][i] + '91'
      ink.beginPath()
      for (let j = i; j < particles.length; j += 4) {
        const p = particles[j]
        for (const [x, y] of cloud) {
          const dx = x - p[0],
            dy = y - p[1],
            f = ((sim.repel ? -410 : 910) * dt) / (dx * dx + dy * dy + 375) ** 1.5
          p[2] += dx * f
          p[3] += dy * f
        }
        ink.moveTo(p[0], p[1])
        p[0] += p[2] * dt
        p[1] += p[3] * dt
        ink.lineTo(p[0], p[1])
        if (p[0] < 0 || p[0] > 960 || p[1] < 0 || p[1] > 480) {
          const [cx, cy] = cloud[j % cloud.length],
            a = random() * TAU,
            r = sim.repel ? 15 + 30 * random() : 70 + random() * 125
          p[0] = cx + r * Math.sin(a)
          p[1] = cy + r * Math.cos(a)
          p[2] = -Math.cos(a) * 2.5
          p[3] = Math.sin(a) * 2.5
        }
      }
      ink.stroke()
    }
  }
  function pointer(e) {
    if (sim.game || (e.type === 'pointermove' && drag === -1)) return
    const b = el.getBoundingClientRect(),
      x = ((e.clientX - b.left) * 960) / b.width,
      y = ((e.clientY - b.top) * 480) / b.height
    if (e.type === 'pointerdown') {
      drag = cloud.findIndex(([a, b]) => Math.hypot(a - x, b - y) < 39)
      if (drag < 0) drag = cloud.length < 5 ? cloud.length : index++ % 5
      el.setPointerCapture(e.pointerId)
    }
    cloud[drag] = [x, y]
    if (document.documentElement.dataset.calm) paint(1)
    refresh()
  }
  const up = () => {
    drag = -1
  }
  el.addEventListener('pointerdown', pointer)
  el.addEventListener('pointermove', pointer)
  el.addEventListener('lostpointercapture', up)
  reset()
  const dispose = mountCanvas(
    el,
    (_, c, redraw) => {
      refresh = redraw
      function circle(x, y, r, color, lw = 2) {
        c.beginPath()
        c.arc(x, y, r, 0, TAU)
        c.lineWidth = lw
        c.strokeStyle = color
        c.stroke()
      }
      function game(t, dt) {
        const level = levels[sim.level]
        const [x, y] = level.target
        level.wells.forEach(([a, b, r], i) => {
          c.setLineDash([2, 6])
          c.lineDashOffset = -t * 13
          circle(a, b, r + 16, '#a3abfa88')
          c.setLineDash([])
          const grad = c.createRadialGradient(a - r * 0.4, b - r * 0.52, 1, a, b, r)
          grad.addColorStop(0, i % 2 ? '#86ffdf' : '#ffe8ac')
          grad.addColorStop(0.47, i % 2 ? '#16c8a1' : '#ff5725')
          grad.addColorStop(1, '#391453')
          dot(c, a, b, r, grad)
        })
        circle(x, y, 27, '#7bffdb', 4)
        circle(x, y, 27 + ((t * 23) % 17), '#7bffdb69')
        star(c, x, y, 17, '#fff6d2')
        if (flight) {
          clock += dt * 60
          while (clock >= 1 && flight) {
            clock--
            trail.push([flight.x, flight.y])
            const outcome = tick(flight, level) || (++frame > 420 ? 'miss' : null)
            if (outcome) {
              flight = null
              end(outcome)
            }
          }
        }
        if (trail.length) {
          c.beginPath()
          trail.forEach(([a, b]) => c.lineTo(a, b))
          c.lineWidth = 3
          c.strokeStyle = '#ff955e'
          c.stroke()
          star(c, ...trail.at(-1), flight ? 12 : 18, '#fff9e4')
        }
        if (!flight) {
          const ghost = probe(sim.angle, sim.speed)
          for (let j = 0; j < 52; j++) {
            if (tick(ghost, level)) break
            if (j % 3 === 0) dot(c, ghost.x, ghost.y, 3.4, '#fff6d2')
          }
        }
        c.save()
        c.translate(65, 240)
        c.rotate((-sim.angle * Math.PI) / 180)
        c.beginPath()
        c.moveTo(23, 0)
        c.lineTo(-17, -14)
        c.lineTo(-9, 0)
        c.lineTo(-17, 14)
        c.closePath()
        c.fillStyle = '#fff1d2'
        c.fill()
        dot(c, -18, 0, 4, '#ff6e30')
        c.restore()
      }
      return {
        manual: () => !!flight,
        draw({ width, height, t, dt, dark }) {
          c.scale(width / 960, height / 480)
          c.fillStyle = dark ? '#07081b' : '#101535'
          c.fillRect(0, 0, 960, 480)
          for (const [x, y, r, p] of sky) {
            c.globalAlpha = 0.56 + 0.31 * Math.sin(p + t)
            if (r > 2.1) star(c, x, y, 6, '#fffacf')
            else dot(c, x, y, r, '#ced5ff')
          }
          c.globalAlpha = 1
          if (sim.game) game(t, dt)
          else {
            if (dt) paint(Math.min(2, dt * 60))
            c.drawImage(art, 0, 0, 960, 480)
            cloud.forEach(([x, y], i) => {
              const col = palettes[sim.palette][i % 4]
              circle(x, y, 18 + Math.sin(t * 3) * 3, col)
              dot(c, x, y, 11, '#090721')
              star(c, x, y, 10, '#fffdec')
            })
          }
        },
      }
    },
    60,
  )
  function command(action) {
    if (action === 'reset') reset()
    if (action === 'add') {
      if (cloud.length === 5) cloud.shift()
      cloud.push(well())
    }
    if (action === 'cancel') {
      flight = null
      trail = []
    }
    if (action === 'fire') {
      flight = probe(sim.angle, sim.speed)
      trail = []
      clock = frame = 0
    }

    if (!sim.game && document.documentElement.dataset.calm && action !== 'save')
      for (let i = 0; i < 9; i++) paint(1)
    refresh()
  }
  return {
    command,
    dispose() {
      dispose()
      el.removeEventListener('pointerdown', pointer)
      el.removeEventListener('pointermove', pointer)
      el.removeEventListener('lostpointercapture', up)
    },
  }
}

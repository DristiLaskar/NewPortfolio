import { mountCanvas, TAU, rng, dot, star } from './canvas'
const { sin, cos, sqrt, PI } = Math

// A screen-printed gas giant. Project the visible half of each latitude,
// advect the wind bands in longitude, and composite two annulus halves.
export function startPlanet(el, activate) {
  return mountCanvas(
    el,
    (el, c, refresh) => {
      const random = rng(532),
        lite = document.documentElement.hasAttribute('data-lite')
      let phase = 0,
        tilt = -0.39,
        bank = 0.27,
        drift = 0,
        spin = 0,
        press,
        flare = 0,
        mx = 0,
        my = 0,
        scroll = 0
      const dust = Array.from({ length: lite ? 480 : 1350 }, () => [
        random() * TAU,
        240 + random() * 105,
        random() ** 3 * 1.8 + 0.25,
        random() > 0.67,
      ])
      const stars = Array.from({ length: 155 }, () => [
        random() * 780 - 390,
        random() * 680 - 340,
        random() ** 2 * 1.6 + 0.18,
        random() * TAU,
      ])
      const sparks = [
        [-268, -173, 23],
        [252, -204, 31],
        [245, 134, 16],
        [-218, 231, 15],
        [-303, -52, 10],
        [135, -259, 10],
        [-106, -244, 7],
        [309, 62, 7],
      ]
      const ink = document.createElement('canvas')
      ink.width = ink.height = 600
      const ic = ink.getContext('2d')
      for (let i = 0; i < 37000; i++) {
        ic.fillStyle = i % 3 ? '#49061738' : '#fff3af62'
        ic.fillRect(random() * 600, random() * 600, random() * 2 + 0.3, random() * 1.65 + 0.25)
      }
      // The dot screen follows the spherical terminator on the unlit limb.
      for (let i = -195; i <= 195; i += 4.6)
        for (let j = -195; j <= 195; j += 4.6) {
          const z = sqrt(Math.max(0, 195 * 195 - i * i - j * j))
          const size = Math.max(0, Math.min(1, (55 + i * 0.6 + j * 0.82 - z * 0.52) / 165))
          if (size) dot(ic, 300 + i * 1.5, 300 + j * 1.5, 3.6 * size, '#28153894')
        }
      function pointer(e) {
        const r = el.getBoundingClientRect()
        mx = (e.clientX - r.left) / r.width - 0.5
        my = (e.clientY - r.top) / r.height - 0.5
        if (press) {
          const dx = e.clientX - press.x,
            dy = e.clientY - press.y
          phase = press.p + dx * 0.016
          drift = press.a + dx * 0.004 + dy * 0.003
          bank = Math.max(0.08, Math.min(0.64, press.b + dy * 0.002))
          spin = (e.clientX - press.prev) * 0.12
          press.prev = e.clientX
          if (Math.hypot(dx, dy) > 5) press.moved = true
        }
        refresh()
      }
      function down(e) {
        el.setPointerCapture(e.pointerId)
        press = { x: e.clientX, y: e.clientY, p: phase, a: drift, b: bank, prev: e.clientX }
      }
      function burst() {
        flare = 1
        spin = 3
        phase += 0.24
        activate()
        refresh()
      }
      function up() {
        if (press && !press.moved) burst()
        press = null
      }
      function key(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          burst()
        }
        if (e.key.startsWith('Arrow')) {
          e.preventDefault()
          drift += ['ArrowLeft', 'ArrowDown'].includes(e.key) ? -0.2 : 0.2
          phase += 0.55
          refresh()
        }
      }
      const listeners = {
        pointerdown: down,
        pointermove: pointer,
        pointerup: up,
        lostpointercapture: () => (press = null),
        pointerleave: () => {
          mx = 0
          my = 0
        },
        keydown: key,
      }
      for (const [k, f] of Object.entries(listeners)) el.addEventListener(k, f)
      function ring(front, t, inkColor, orange, paper) {
        const start = front ? 0 : PI,
          end = start + PI
        function arc(r, w, color, from = start, to = end) {
          c.strokeStyle = color
          c.lineWidth = w
          c.beginPath()
          c.ellipse(0, 0, r, r * bank, 0, from, to)
          c.stroke()
        }
        const radius = 248 + flare * 14
        arc(radius, 2, inkColor)
        arc(radius + 8, 1, inkColor)
        for (let i = 0; i < 33; i++) {
          const r = radius + 14 + i * 1.42
          c.globalAlpha = i % 6 === 0 ? 0.45 : 1
          arc(
            r,
            1.08,
            i < 9 ? orange : i < 11 ? paper : i < 22 ? inkColor : i < 25 ? paper : inkColor,
          )
        }
        c.globalAlpha = 1
        arc(325 + flare * 18, 1, inkColor)
        c.setLineDash([2, 6])
        c.lineDashOffset = -t * 22
        arc(351, 1.35, inkColor)
        c.setLineDash([])
        for (const [a, r, s, warm] of dust) {
          const lon = a + (t * 0.23 + phase) * Math.pow(283 / r, 1.5)
          const y = sin(lon)
          if (y > 0 !== front) continue
          const d = r + flare * (r - 200) * 0.4
          dot(
            c,
            d * cos(lon),
            d * bank * y,
            s * (1 + 0.3 * y),
            warm ? orange : s > 1.5 ? paper : inkColor,
          )
        }
        for (let i = 0; i < 3; i++) {
          const lon = t * (0.47 + i * 0.11) + i * 2.32 + phase,
            r = i === 0 ? 325 + flare * 18 : i === 1 ? 351 : radius
          if (sin(lon) > 0 !== front) continue
          const x = r * cos(lon),
            y = r * bank * sin(lon)
          dot(c, x, y, 8 + i * 2, inkColor)
          dot(c, x - 2, y - 2, 6 + i * 1.5, i === 1 ? paper : orange)
        }
      }
      function sphere(t, dark) {
        c.save()
        const R = 196
        c.beginPath()
        c.arc(0, 0, R, 0, TAU)
        c.clip()
        const grad = c.createRadialGradient(-88, -110, 1, 0, 0, 219)
        const colors = dark
          ? ['#ffeac5', '#fda959', '#ff551f', '#c8285a', '#251248']
          : ['#ffcd65', '#ff8928', '#ff4815', '#ee3214', '#902043']
        colors.forEach((col, i) => grad.addColorStop([0, 0.29, 0.62, 0.84, 1][i], col))
        c.fillStyle = grad
        c.fillRect(-R, -R, 2 * R, 2 * R)
        for (let j = -47; j < 48; j += lite ? 2 : 1) {
          const lat = ((j / 48) * PI) / 2
          const wave = sin(j * 0.36 + t * 0.33)
          c.beginPath()
          for (let k = -70; k <= 70; k += lite ? 2 : 1) {
            const lon = (k * PI) / 140
            const u = lon + phase + t * 0.32 + 0.28 * sin(lat * 7 + t * 0.34)
            const a =
              lat +
              cos(lat) *
                (0.039 * sin(4 * u + lat * 5) +
                  0.018 * sin(u * 8 - lat * 7 + t * 0.4) +
                  0.018 * cos(3 * u + lat * 13))
            const z = cos(a) * cos(lon)
            c.lineTo(R * cos(a) * sin(lon), R * (sin(a) * sqrt(1 - bank * bank) + bank * z))
          }
          c.lineWidth = j % 13 === 0 ? 6.5 : 1.2 + 1 * wave
          c.strokeStyle =
            j % 13 === 0
              ? '#ffca6a80'
              : wave > 0.32
                ? '#ffe393b0'
                : j > 4
                  ? '#44123680'
                  : '#ab221651'
          c.stroke()
        }
        c.drawImage(ink, -200, -200, 400, 400)
        c.restore()
      }
      return {
        draw({ width: w, height: h, t, dt, dark, calm }) {
          if (!press && dt) {
            phase += spin * dt
            spin *= Math.exp(-dt * 3)
          }
          if (dt) flare *= Math.exp(-dt * 2.45)
          const inkColor = dark ? '#fceadb' : '#131935',
            orange = dark ? '#ff8355' : '#ff501c',
            paper = dark ? '#172038' : '#fff6e5'
          scroll = calm ? 0 : Math.min(1, window.scrollY / innerHeight)
          tilt = -0.385 + sin(t * 0.6) * 0.068 + drift + (calm ? 0 : mx * 0.24) + scroll * 0.72
          const size = Math.min(w / 780, h / 665)
          c.translate(w * 0.5, h * 0.5)
          c.scale(size, size)
          for (const [x, y, r, p] of stars) {
            c.globalAlpha = 0.4 + 0.35 * sin(t * 1.9 + p)
            dot(c, x + 12 * mx * r, y + 11 * my * r + sin(t + p) * 7, r, p < 2 ? orange : inkColor)
          }
          c.globalAlpha = 1
          sparks.forEach(([x, y, r], i) =>
            star(
              c,
              x + mx * 18,
              y + my * 12 + sin(t * 1.5 + i) * 6,
              r * (1 + 0.26 * sin(t * 2 + i)),
              i % 3 ? inkColor : orange,
            ),
          )
          c.save()
          c.translate(0, calm ? 0 : sin(t * 1.3) * 9 + my * 16)
          c.rotate(tilt)
          const zoom = 1 + flare * 0.09 + 0.18 * scroll
          c.scale(zoom, zoom)
          ring(false, t, inkColor, orange, paper)
          sphere(t, dark)
          ring(true, t, inkColor, orange, paper)
          c.restore()
          // Small satellite on a second, steeper orbital plane.
          const a = t * 0.36 + 1.9 + phase * 0.35
          c.rotate(-0.93 + tilt * 0.16)
          c.beginPath()
          c.ellipse(0, 0, 318, 225, 0, 0, TAU)
          c.strokeStyle = dark ? '#ffeacf60' : '#251a394f'
          c.lineWidth = 1.15
          c.stroke()
          const x = 318 * cos(a),
            y = 225 * sin(a)
          dot(c, x, y, 22, inkColor)
          dot(c, x - 6, y - 6, 15, orange)
          dot(c, x - 11, y - 10, 5, paper)
        },
        destroy() {
          for (const [k, f] of Object.entries(listeners)) el.removeEventListener(k, f)
        },
      }
    },
    40,
  )
}

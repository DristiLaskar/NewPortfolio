// One frame loop per visible scene. A paused scene still redraws for direct input.
export function mountCanvas(el, create, fps = 40) {
  const ctx = el.getContext('2d')
  if (!ctx) return () => {}
  let raf = 0,
    t = 0,
    last = 0,
    visible = false,
    width = 0,
    height = 0,
    disposed = false
  const scene = create(el, ctx, refresh)
  const root = document.documentElement
  if (root.hasAttribute('data-lite')) fps = Math.min(fps, 24)
  const motion = () => !root.hasAttribute('data-calm') || scene.manual?.()
  function draw(dt) {
    if (!width || !height) return
    ctx.save()
    ctx.setTransform(el.width / width, 0, 0, el.height / height, 0, 0)
    ctx.clearRect(0, 0, width, height)
    scene.draw({ width, height, dt, t, dark: root.dataset.theme === 'dark', calm: !motion() })
    ctx.restore()
    el.dataset.ready = 'true'
  }
  function loop(now) {
    raf = 0
    if (!visible || document.hidden || disposed || !motion()) return
    if (now - last >= 1000 / fps - 1) {
      const dt = last ? Math.min(scene.manual?.() ? 0.5 : 0.085, (now - last) * 0.001) : 0
      last = now
      t += dt
      draw(dt)
    }
    raf = requestAnimationFrame(loop)
  }
  function refresh() {
    if (!visible || disposed || document.hidden) return
    if (!motion() || !raf) draw(0)
    if (!raf && motion()) {
      last = 0
      raf = requestAnimationFrame(loop)
    }
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  })
  const ro = new ResizeObserver(([entry]) => {
    const { width: w, height: h } = entry.contentRect
    width = w
    height = h
    const ratio = Math.min(
      devicePixelRatio,
      root.hasAttribute('data-lite') ? 1 : 1.8,
      1650 / Math.max(w, h),
    )
    el.width = Math.max(1, Math.floor(w * ratio))
    el.height = Math.max(1, Math.floor(h * ratio))
    refresh()
  })
  const mo = new MutationObserver(refresh)
  mo.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-calm'] })
  io.observe(el)
  ro.observe(el)
  document.addEventListener('visibilitychange', refresh)
  return () => {
    disposed = true
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    mo.disconnect()
    scene.destroy?.()
    document.removeEventListener('visibilitychange', refresh)
  }
}
export function rng(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}
export const TAU = 2 * Math.PI
export function dot(c, x, y, r, color) {
  c.fillStyle = color
  c.beginPath()
  c.arc(x, y, r, 0, TAU)
  c.fill()
}
export function star(c, x, y, r, color) {
  c.fillStyle = color
  c.beginPath()
  c.moveTo(x, y - r)
  c.quadraticCurveTo(x + 0.07 * r, y - 0.09 * r, x + r * 0.76, y)
  c.quadraticCurveTo(x + 0.07 * r, y + 0.09 * r, x, y + r)
  c.quadraticCurveTo(x - 0.07 * r, y + 0.09 * r, x - r * 0.76, y)
  c.quadraticCurveTo(x - 0.07 * r, y - 0.09 * r, x, y - r)
  c.fill()
}

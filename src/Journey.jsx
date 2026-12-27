import { useEffect, useRef } from 'react'
const clamp = (x) => Math.max(0, Math.min(1, x))

// The path is measured from the flow of the document, including open disclosures.
// Each crossover happens in the space where two consecutive sections meet.
export default function Journey() {
  const map = useRef()
  useEffect(() => {
    const el = map.current,
      main = document.querySelector('main'),
      root = document.documentElement
    const sections = Array.from(main.children).filter((s) => s.id)
    const track = el.querySelector('path'),
      trail = el.querySelector('.trail'),
      ship = el.querySelector('.ship')
    const markers = el.querySelector('.markers')
    const pieces = Array.from(
      document.querySelectorAll(
        '.reveal,.awards,.history article,.rotor,.resume,.portraitLarge,.toolkit,.contactArt,.awards>div',
      ),
    )
    const ruler = document.querySelector('.reading')
    let rows = [],
      height,
      width,
      request = 0,
      resize = true,
      position = null,
      total = 0
    function update() {
      request = 0
      if (resize) {
        resize = false
        height = main.offsetHeight
        width = main.clientWidth
        const edge = Math.max(width * 0.029, (width - 1500) * 0.5),
          pad = width < 760 ? 44 : 65
        const ys = sections.map((s) => s.offsetTop)
        const start = ys[1] - 30
        let d = 'M ' + edge + ' ' + start
        let x = edge
        let stops = ''
        for (const y of ys.slice(2)) {
          const next = width - x
          d +=
            ' V ' +
            (y - pad) +
            ' C ' +
            x +
            ' ' +
            (y + pad * 0.25) +
            ' ' +
            next +
            ' ' +
            (y - pad * 0.25) +
            ' ' +
            next +
            ' ' +
            (y + pad)
          x = next
        }
        d += ' V ' + (height - 22)
        el.setAttribute('height', height)
        track.setAttribute('d', d)
        trail.setAttribute('d', d)
        rows = pieces
          .filter((p) => p.isConnected)
          .map((p) => {
            let y = 0
            for (let n = p; n; n = n.offsetParent) y += n.offsetTop
            return [p, y, p.offsetHeight]
          })
        ys.slice(1).forEach((y, j) => {
          stops +=
            '<circle cx="' + (j % 2 ? width - edge : edge) + '" cy="' + (y + pad + 14) + '" r="4"/>'
        })
        markers.innerHTML = stops
        total = track.getTotalLength()
      }
      const sy = scrollY,
        vh = innerHeight,
        calm = root.hasAttribute('data-calm')
      const frac = clamp(sy / Math.max(1, document.documentElement.scrollHeight - vh))
      ruler.style.transform = 'scaleX(' + frac + ')'
      main.style.setProperty('--exit', calm ? 0 : clamp(sy / (sections[0].offsetHeight * 0.9)))
      for (const [part, y, h] of rows) {
        const enter = clamp((sy + vh - y) / Math.min(h * 0.72 + 110, vh * 0.61))
        const pass = clamp((sy + vh - y) / (vh + h))
        part.style.setProperty('--enter', calm ? 1 : enter.toFixed(4))
        part.style.setProperty('--pass', calm ? 0.5 : pass.toFixed(4))
        part.classList.toggle('in-frame', pass > 0 && pass < 1)
      }
      if (calm) {
        position = null
        return
      }
      const aim = sy + vh * (0.55 + 0.39 * frac ** 9)

      let l = 0,
        r = total
      for (let i = 0; i < 17; i++) {
        const mid = (l + r) * 0.5
        if (track.getPointAtLength(mid).y < aim) l = mid
        else r = mid
      }
      // Follow the bends at a readable speed even on a fast wheel.
      if (position == null || Math.abs(l - position) < 0.5) position = l
      else {
        position += (l - position) * 0.16
        queue()
      }
      l = position
      const a = track.getPointAtLength(l),
        b = track.getPointAtLength(l + 2)
      trail.setAttribute('stroke-dasharray', l + ' ' + total)
      ship.setAttribute(
        'transform',
        'translate(' +
          a.x +
          ' ' +
          a.y +
          ') rotate(' +
          ((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90) +
          ') scale(' +
          (width < 760 ? 0.62 : 1) +
          ')',
      )
    }
    function queue() {
      if (!request) request = requestAnimationFrame(update)
    }
    function measure() {
      resize = true
      queue()
    }
    const ro = new ResizeObserver(measure)
    sections.forEach((s) => ro.observe(s))
    const mo = new MutationObserver(queue)
    mo.observe(root, { attributes: true, attributeFilter: ['data-calm'] })
    update()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      mo.disconnect()
      cancelAnimationFrame(request)
      removeEventListener('scroll', queue)
      removeEventListener('resize', measure)
    }
  }, [])
  return (
    <>
      <div className="reading" aria-hidden="true" />
      <svg className="journey" ref={map} aria-hidden="true" width="100%" height="0">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="4 6"
          opacity=".58"
        />
        <path className="trail" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <g className="markers" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
        <g className="ship" stroke="#14213b" strokeWidth="1.3" strokeLinejoin="round">
          <path className="engine" d="M-4 -9L0 -23L4 -9Z" fill="#ff902e" />
          <path d="M-5 -8L-12 -13L-9 -2L0 5L9 -2L12 -13L5 -8" fill="#ff5220" />
          <path d="M0 17Q-10 5 -5 -9H5Q10 5 0 17" fill="#fff4d8" />
          <circle r="3" cy="1" fill="#fa541e" />
        </g>
      </svg>
    </>
  )
}

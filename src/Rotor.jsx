import { useRef, useEffect, useState } from 'react'
import { Rotate3D } from 'lucide-react'

export default function Rotor() {
  const [count, change] = useState(2)
  const [ready, setReady] = useState(false)
  const [angle, turn] = useState(0)
  const model = useRef(),
    root = useRef(),
    drag = useRef()
  useEffect(() => {
    let active = true
    const load = () =>
      import('./rotorScene.js')
        .then(({ createRotor }) => {
          if (!active) return
          model.current = createRotor()
          setReady(true)
        })
        .catch(() => {})
    if (!window.IntersectionObserver) load()
    else {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            io.disconnect()
            load()
          }
        },
        { rootMargin: '300px' },
      )
      io.observe(root.current)
      return () => {
        active = false
        io.disconnect()
      }
    }
    return () => {
      active = false
    }
  }, [])
  // Stop automatic rotation once the visitor starts inspecting a fault.
  const controlled = useRef(false)
  useEffect(() => {
    if (!ready) return
    let pending = 0
    function follow() {
      pending = 0
      if (controlled.current || document.documentElement.dataset.calm) return
      const { top, height } = root.current.getBoundingClientRect()
      if (top < innerHeight && top > -height)
        turn(((innerHeight - top) / (innerHeight + height)) * Math.PI * 1.65)
    }
    function queue() {
      if (!pending) pending = requestAnimationFrame(follow)
    }
    addEventListener('scroll', queue, { passive: true })
    follow()
    return () => {
      removeEventListener('scroll', queue)
      cancelAnimationFrame(pending)
    }
  }, [ready])
  const name = count ? count + ' broken bar' + (count === 1 ? '' : 's') : 'Healthy'
  return (
    <div className="rotor" ref={root}>
      <div className="rotorHeader">
        <small>Rotor model</small>
        <output>{name}</output>
      </div>
      <div
        className="specimen"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          controlled.current = true
          drag.current = { x: e.clientX, a: angle }
        }}
        onPointerMove={(e) => {
          if (drag.current) turn(drag.current.a + (e.clientX - drag.current.x) * 0.013)
        }}
        onLostPointerCapture={() => (drag.current = null)}
      >
        {ready ? (
          <svg viewBox="0 0 460 218" role="img" aria-label={'Illustrated cage rotor · ' + name}>
            {model.current(angle, count).map(({ path, fill }, i) => (
              <path
                key={i}
                d={path}
                fill={fill}
                stroke="#0c1930"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
            ))}
          </svg>
        ) : (
          <div className="rotorText">
            The five classes range from a healthy rotor to four broken bars.
          </div>
        )}
      </div>
      <div className="choices">
        {[0, 1, 2, 3, 4].map((i) => (
          <button
            key={i}
            aria-pressed={count === i}
            onClick={() => {
              controlled.current = true
              change(i)
              turn(0)
            }}
          >
            {i === 0 ? 'Healthy' : i}
          </button>
        ))}
        {ready && (
          <button
            className="spinRotor"
            onClick={() => {
              controlled.current = true
              turn(angle + 0.4)
            }}
            aria-label="Rotate rotor"
          >
            <Rotate3D size={19} />
          </button>
        )}
      </div>
      <p className="note">
        {ready
          ? 'Select the number of broken bars. Drag to rotate this schematic.'
          : 'The schematic is optional. The study results are available below.'}
      </p>
    </div>
  )
}

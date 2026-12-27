import { useRef, useEffect, useState } from 'react'
import { Plus, RotateCcw, Download, Rocket, Orbit, Palette } from 'lucide-react'

export default function OrbitLab() {
  const preview = useRef()
  const [png, save] = useState('')
  function exportFrame() {
    canvas.current.toBlob((blob) => {
      if (!preview.current || preview.current.open) return
      save(blob ? URL.createObjectURL(blob) : canvas.current.toDataURL('image/png'))
      preview.current.showModal()
    }, 'image/png')
  }
  useEffect(
    () => () => {
      if (png.startsWith('blob:')) URL.revokeObjectURL(png)
    },
    [png],
  )
  const canvas = useRef(),
    api = useRef(),
    model = useRef({
      game: false,
      angle: 0,
      speed: 8,
      repel: false,
      level: 0,
      palette: 0,
      tries: 0,
      status: '',
    })
  const [ready, load] = useState('loading'),
    [ui, render] = useState({ ...model.current })
  function change(props, action) {
    Object.assign(model.current, props)
    render({ ...model.current })
    api.current?.command(action)
  }
  useEffect(() => {
    let active = true
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        import('./orbits')
          .then(({ launchScene }) => {
            if (!active) return
            if (!canvas.current.getContext('2d')) throw Error()
            api.current = launchScene(canvas.current, model, (status) => {
              render({ ...Object.assign(model.current, { status }) })
            })
            load('ready')
          })
          .catch(() => {
            if (active) load('error')
          })
      },
      { rootMargin: '400px' },
    )
    io.observe(canvas.current)
    const timer = setTimeout(() => {
      if (active) load((prev) => (prev === 'loading' ? 'slow' : prev))
    }, 12000)
    return () => {
      active = false
      clearTimeout(timer)
      io.disconnect()
      api.current?.dispose()
    }
  }, [])
  const { game, angle, speed, repel, level, status, tries, palette } = ui
  const flying = status === 'flying',
    hit = status === 'hit'
  return (
    <section className="band" id="lab">
      <div className="wrap section">
        <div className="labTop reveal">
          <div>
            <small>Interactive playground</small>
            <h2>Orbit Lab</h2>
          </div>
          <div className="labSwitch js-only">
            {['Gravity paint', 'Missions'].map((name, i) => (
              <button
                key={name}
                aria-pressed={game === !!i}
                onClick={() => {
                  if (game !== !!i) change({ game: !!i, status: '' }, 'cancel')
                }}
              >
                {i ? <Rocket /> : <Orbit />}
                {name}
              </button>
            ))}
          </div>
        </div>
        <p>
          {game
            ? 'Adjust the angle and power to reach the green star. Planets bend your flight path.'
            : 'Tap to add gravity wells. Drag them through the particle stream to paint with gravity, then save your creation.'}
        </p>
        <div className="labPanel reveal js-only">
          <div className="screen">
            <canvas
              className={game ? 'playing' : ''}
              ref={canvas}
              role="img"
              aria-label={
                game
                  ? 'Launch course with gravity and a green target star'
                  : 'Orbital particle painting. Tap or drag a gravity well, or use the controls below.'
              }
            />
            {ready !== 'ready' && (
              <span role="status">
                {ready === 'error'
                  ? 'Orbit Lab needs canvas support. Try reloading this page.'
                  : ready === 'slow'
                    ? 'Waiting for the simulation. You can continue exploring.'
                    : 'Preparing the star field…'}
              </span>
            )}
            {game && (
              <span className="mission">
                Mission {level + 1}/5 · Launches {tries}
              </span>
            )}
          </div>
          {ready === 'ready' &&
            (game ? (
              <>
                <div className="labControls">
                  {['angle', 'speed'].map((prop, i) => (
                    <label key={prop}>
                      {i ? 'Power ' + speed : 'Angle ' + angle + '°'}
                      <input
                        type="range"
                        min={i ? 5 : -45}
                        max={i ? 10 : 45}
                        value={ui[prop]}
                        disabled={flying || hit}
                        onChange={(e) => change({ [prop]: +e.target.value, status: '' }, 'cancel')}
                      />
                    </label>
                  ))}
                  <button
                    className="btn solid"
                    disabled={flying}
                    onClick={() =>
                      hit
                        ? change(
                            {
                              status: '',
                              level: (level + 1) % 5,
                              tries: level === 4 ? 0 : tries,
                              angle: 0,
                              speed: 8,
                            },
                            'cancel',
                          )
                        : change({ status: 'flying', tries: tries + 1 }, 'fire')
                    }
                  >
                    <Rocket />
                    {hit
                      ? level === 4
                        ? 'Play again'
                        : 'Next mission'
                      : flying
                        ? 'In flight'
                        : 'Launch'}
                  </button>
                  <button
                    className="icon"
                    aria-label="Reset mission"
                    onClick={() => change({ status: '', angle: 0, speed: 8 }, 'cancel')}
                  >
                    <RotateCcw />
                  </button>
                </div>
                <p role="status">
                  {{
                    hit:
                      level === 4
                        ? 'All five missions complete in ' + tries + ' launches!'
                        : 'Target reached. Ready for the next orbit?',
                    miss: 'Off course. Adjust the angle or power and try again.',
                    impact: 'Planet collision. Aim farther away or increase the power.',
                    flying: 'Tracking your probe…',
                  }[status] || 'The dotted line predicts the first part of your flight.'}
                </p>
              </>
            ) : (
              <div className="labControls">
                <button onClick={() => change({}, 'add')}>
                  <Plus />
                  Add well
                </button>
                <button aria-pressed={repel} onClick={() => change({ repel: !repel })}>
                  <Orbit />
                  {repel ? 'Repelling' : 'Attracting'}
                </button>
                <button onClick={() => change({ palette: (palette + 1) % 3 })}>
                  <Palette />
                  {['Aurora', 'Sunset', 'Lagoon'][palette]}
                </button>
                <button onClick={() => change({ repel: false }, 'reset')}>
                  <RotateCcw />
                  Reset
                </button>
                <button className="btn solid" onClick={exportFrame}>
                  <Download />
                  Save PNG
                </button>
              </div>
            ))}
        </div>
      </div>
      <dialog
        ref={preview}
        className="export"
        aria-label="Gravity painting"
        onClose={() => save('')}
      >
        <article>
          <h3>Your gravity painting</h3>
          <p>You can also save the image directly by right-clicking or holding it.</p>
          {png && <img src={png} alt="Your captured particle trails" />}
          <div className="buttons">
            <a href={png || undefined} download="orbit-paint.png" className="btn solid">
              <Download />
              Download PNG
            </a>
            <button className="btn outline" onClick={() => preview.current.close()}>
              Close
            </button>
          </div>
        </article>
      </dialog>
    </section>
  )
}

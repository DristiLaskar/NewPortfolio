import { useState, useEffect, useRef } from 'react'
import { Radio, X, Pause, Play, Layers, Orbit, Mouse, Hand } from 'lucide-react'

const stations = [
  ['88.4', 'Projects', 'Try a revenue model, explore a codebase or compare processor tests.'],
  ['92.6', 'Research', 'Explore the five motor conditions from my IIT Guwahati study.'],
  ['95.0', 'Lab', 'Draw with gravity or guide a probe through five launch challenges.'],
  ['97.5', 'About', 'Get to know my journey from Duliajan to NIT Silchar.'],
  ['102.8', 'Skills', 'Filter my technical skills by where I used them.'],
  ['107.4', 'Contact', 'Send a collaboration idea or an engineering question.'],
]
function Tuner({ channel, setChannel, close }) {
  const [frequency, title, text] = stations[channel]
  const input = useRef()
  useEffect(() => {
    input.current.focus({ preventScroll: true })
  }, [])
  return (
    <section
      className="receiver"
      aria-label="Portfolio tuner"
      onKeyDown={(e) => {
        if (e.key === 'Escape') close()
      }}
    >
      <div className="radioHead">
        <small>
          <Radio size={16} /> Portfolio radio
        </small>
        <button className="icon" aria-label="Close tuner" onClick={close}>
          <X size={20} />
        </button>
      </div>
      <div className="station" aria-live="polite">
        <b>{title}</b>
        <span>{frequency} MHz</span>
      </div>
      <div className="dial">
        <input
          ref={input}
          aria-label="Select section frequency"
          aria-valuetext={title}
          type="range"
          min="0"
          max={stations.length - 1}
          value={channel}
          onChange={(e) => setChannel(+e.target.value)}
        />
      </div>
      <div className="presets">
        {stations.map(([freq, label], i) => (
          <button
            key={label}
            onClick={() => setChannel(i)}
            aria-label={'Tune to ' + label}
            aria-pressed={i === channel}
          >
            {freq}
          </button>
        ))}
      </div>
      <p>{text}</p>
      <a className="btn solid" href={'#' + title.toLowerCase()} onClick={close}>
        Open {title.toLowerCase()}
      </a>
    </section>
  )
}
export function Portrait({ large = false }) {
  const [failed, fail] = useState(false)
  return (
    <span className={'portrait' + (large ? ' portraitLarge' : '')}>
      {failed ? (
        'DL'
      ) : (
        <img
          alt="Dristi Laskar"
          loading={large ? 'lazy' : 'eager'}
          width="1086"
          height="1448"
          src="./dristi.webp"
          onError={() => fail(true)}
        />
      )}
    </span>
  )
}

export default function Observatory({ paused, pause, children }) {
  const [channel, setChannel] = useState(1)
  const [open, show] = useState(false)
  const [signal, ping] = useState(0)
  const [secret, reveal] = useState(false)
  const tuner = useRef(),
    planet = useRef()
  function close() {
    show(false)
    tuner.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    let active = true,
      stop
    import('./planet')
      .then(({ startPlanet }) => {
        if (active) stop = startPlanet(planet.current, () => ping((n) => n + 1))
      })
      .catch(() => {})
    return () => {
      active = false
      stop?.()
    }
  }, [])
  useEffect(() => {
    if (signal && signal % 3 === 0) reveal(true)
  }, [signal])
  useEffect(() => {
    if (!secret) return
    const t = setTimeout(() => reveal(false), 4200)
    return () => clearTimeout(t)
  }, [secret])
  useEffect(() => {
    if (!open) return
    const dismiss = (e) => {
      if (!e.target.closest('.receiver,.tune,.dish')) show(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])
  return (
    <section className="hero" id="home">
      <div className="spaceDust" aria-hidden="true">
        {Array.from({ length: 17 }, (_, i) => (
          <i
            key={i}
            style={{
              top: 8 + ((i * 23) % 84) + '%',
              left: ((i * 43) % 99) + '%',
              animationDelay: -i * 1.37 + 's',
            }}
          />
        ))}
      </div>
      <div className="wrap intro">
        <div className="headline">
          <a className="identity" href="#about">
            <Portrait />
            <small>
              ECE student <i /> NIT Silchar
            </small>
          </a>
          <h1>Dristi Laskar</h1>
          <p>
            I’m an aspiring <strong>AI/ML engineer</strong> and <strong>researcher</strong>. I build
            tools that detect motor faults and help developers understand code.
          </p>
          <div className="buttons">
            <a className="btn solid" href="#projects">
              <Layers />
              View projects
            </a>
            <a className="btn outline" href="#lab">
              <Orbit />
              Orbit Lab
            </a>
          </div>
        </div>
        <div className="planetWrap">
          <div className="planetBody">
            <canvas
              ref={planet}
              className="dish"
              role="button"
              tabIndex={0}
              aria-label="Spin the planet. Drag or use arrow keys. Press Enter to send a pulse."
            />
            <div className="planetBackup" aria-hidden="true" />
          </div>
          <span className="dragHelp">
            <Hand size={16} /> Drag to spin
          </span>
          {secret && <output className="secret">DL · –·· &nbsp; ·–··</output>}
        </div>
      </div>
      <div className="wrap base">
        {children}
        <a href="#projects" className="scroll">
          <Mouse size={18} />
          Scroll to explore
        </a>
        <div className="radioControls js-only">
          <button ref={tuner} className="tune" aria-expanded={open} onClick={() => show(!open)}>
            <span className="equalizer">
              {[6, 12, 18, 10, 24, 15, 8, 17, 12, 6].map((h, i) => (
                <i key={i} style={{ height: h, animationDelay: -i * 0.16 + 's' }} />
              ))}
            </span>{' '}
            Tune in
          </button>
          <button
            className="icon play"
            onClick={pause}
            aria-label={paused ? 'Play animations' : 'Pause animations'}
          >
            {paused ? (
              <>
                <Play />
                <span>Animate</span>
              </>
            ) : (
              <Pause />
            )}
          </button>
        </div>
        {open && <Tuner channel={channel} setChannel={setChannel} close={close} />}
      </div>
    </section>
  )
}

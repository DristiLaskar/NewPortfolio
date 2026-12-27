import Art from './Art'
import { useRef, useState, useEffect, lazy, Suspense, Component } from 'react'
import { Github, Plus, X } from 'lucide-react'
import { projects } from './model.mjs'
const Demo = lazy(() => import('./Demos'))
class DemoBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <p>Interactive example unavailable. The project details are still available above.</p>
    ) : (
      this.props.children
    )
  }
}
function Loading() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setSlow(true), 3500)
    return () => clearTimeout(id)
  }, [])
  return (
    <div role="status" className={slow ? '' : 'placeholder'}>
      {slow
        ? 'The example is taking longer to load. You can still read the case study.'
        : 'Loading interactive example…'}
    </div>
  )
}
function Case({ id, close }) {
  const dialog = useRef(),
    p = projects[id]
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      aria-labelledby="case-name"
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <article>
        <button
          className="dismiss icon"
          onClick={() => dialog.current.close()}
          aria-label="Close case study"
        >
          <X />
        </button>
        <small>{p.type}</small>
        <h2 id="case-name">{p.name}</h2>
        <p>{p.detail}</p>
        <p>{p.result}</p>
        <DemoBoundary>
          <Suspense fallback={<Loading />}>
            <Demo id={id} />
          </Suspense>
        </DemoBoundary>
        <TagList tags={p.tools} />
        {p.repo && (
          <a className="btn outline" href={p.repo} target="_blank" rel="noreferrer">
            <Github />
            View repository
          </a>
        )}
      </article>
    </dialog>
  )
}
export function TagList({ tags }) {
  return (
    <ul className="tags">
      {tags.map((t, i) => (
        <li key={t} style={{ '--n': i }}>
          {t}
        </li>
      ))}
    </ul>
  )
}
export default function Projects() {
  const [selected, set] = useState(null)
  return (
    <section id="projects" className="wrap section">
      <div className="reveal">
        <small>Engineering &amp; AI</small>
        <h2>Selected projects</h2>
      </div>
      <div className="cards">
        {projects.map((p, i) => (
          <article
            className="card reveal"
            key={p.name}
            style={{ '--side': i - 1 }}
            onPointerMove={tilt}
            onPointerLeave={resetTilt}
          >
            <Art id={i} name={p.name}>
              <DemoBoundary>
                <Suspense fallback={<Loading />}>
                  <Demo id={i} />
                </Suspense>
              </DemoBoundary>
            </Art>
            <div className="cardCopy">
              <small>{p.type}</small>
              <h3>{p.name}</h3>
              <p>{p.intro}</p>
              <TagList tags={p.tools.slice(0, 3)} />
              <button
                className="read js-only"
                aria-label={'Explore ' + p.name}
                onClick={() => set(i)}
              >
                Case study
                <Plus size={19} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {selected !== null && <Case id={selected} close={() => set(null)} />}
    </section>
  )
}

function tilt(e) {
  if (e.pointerType === 'touch' || document.documentElement.dataset.calm) return
  const el = e.currentTarget,
    box = el.getBoundingClientRect()
  el.style.setProperty('--mx', (e.clientX - box.left) / box.width - 0.5)
  el.style.setProperty('--my', (e.clientY - box.top) / box.height - 0.5)
}
function resetTilt(e) {
  for (const k of ['--mx', '--my']) e.currentTarget.style.removeProperty(k)
}

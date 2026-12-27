import { useState } from 'react'
import { coverage, atRisk } from './model.mjs'
function Risk() {
  const [value, set] = useState(8400)
  return (
    <>
      <b>Revenue at risk</b>
      <p>
        Illustrative client with a $1,000 monthly run rate. Adjust the predicted retained value to
        see the annual shortfall.
      </p>
      <label>
        Predicted 12-month value · ${value.toLocaleString('en-US')} USD
        <input
          type="range"
          min="0"
          max="12000"
          step="100"
          value={value}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <output>${atRisk(1000, value).toLocaleString('en-US')} USD at risk</output>
    </>
  )
}
function Atlas() {
  const [step, set] = useState(0)
  const steps = [
    [
      'Search',
      'rag_engine.py · lines 213–239',
      'The query expands into search phrases. Each phrase goes to both the vector index and the BM25 keyword index.',
    ],
    [
      'Merge',
      'rag_engine.py · lines 194–211',
      'A document earns 1 / (60 + rank) from each list, starting at rank zero. A match in both can outrank a document found only once.',
    ],
    [
      'Stream',
      'rag_engine.py · line 347',
      'The asynchronous streaming method delivers the answer incrementally to the chat interface.',
    ],
  ]
  return (
    <>
      <b>How does CodeAtlas find relevant code?</b>
      <div className="choices">
        {steps.map(([name], i) => (
          <button key={name} aria-pressed={i === step} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <output>{steps[step][1]}</output>
      <p>{steps[step][2]}</p>
    </>
  )
}
function Core() {
  const [index, set] = useState(4)
  const [, base, guided] = coverage[index]
  return (
    <>
      <b>Median cycles to reach coverage</b>
      <div className="choices">
        {coverage.map(([n], i) => (
          <button key={n} onClick={() => set(i)} aria-pressed={index === i}>
            {n}%
          </button>
        ))}
      </div>
      <p>Random · {base.toLocaleString('en-US')}</p>
      <div className="bar" />
      <p>ML-guided · {guided.toLocaleString('en-US')}</p>
      <div className="bar guided" style={{ width: (100 * guided) / base + '%' }} />
      <output>{(base / guided).toFixed(2)}× median speedup</output>
    </>
  )
}
export default function Demo({ id }) {
  return <div className="demo">{id === 0 ? <Risk /> : id === 1 ? <Atlas /> : <Core />}</div>
}

import { useState } from 'react'
import { Rotate3D } from 'lucide-react'
const range = (n) => Array.from({ length: n }, (_, i) => i)
function Risk() {
  return (
    <g stroke="#10192c" strokeWidth="2.7">
      {[68, 139, 110, 181].map((h, i) => (
        <g key={i} transform={'translate(' + (80 + i * 79) + ' 265)'}>
          <ellipse fill="#141938" cx="15" cy="4" rx="37" ry="14" />
          <g className="column" style={{ animationDelay: -i * 0.61 + 's' }}>
            <path
              d={'M-33 0V-' + h + 'h66V0a33 14 0 1 1-66 0'}
              fill={i === 3 ? '#14213d' : '#fff0ca'}
            />
            {range(8).map((n) => (
              <path
                key={n}
                d={'M-33 -' + (h * n) / 8 + 'a33 14 0 1 0 66 0'}
                fill="none"
                stroke={i === 3 ? '#ff7440' : '#14213d'}
                strokeWidth="1.6"
              />
            ))}
            <ellipse cy={-h} rx="33" ry="14" fill={i === 3 ? '#ffcf52' : '#ff9962'} />
          </g>
        </g>
      ))}
      <path
        d="M29 159L149 53L234 111L355 36"
        fill="none"
        strokeWidth="6"
        strokeLinejoin="round"
        className="route"
      />
      <path d="M318 32L363 28L352 74Z" fill="#fff6d2" />
    </g>
  )
}
function Atlas() {
  return (
    <g transform="translate(200 160)" stroke="#131935" strokeWidth="2.5">
      {range(3).map((i) => (
        <g key={i} transform={'rotate(' + i * 60 + ')'}>
          <ellipse rx="163" ry="66" fill="none" />
          <ellipse
            rx="163"
            ry="66"
            fill="none"
            stroke="#fff1c8"
            strokeWidth="6"
            className="route"
            style={{ animationDelay: -i * 0.6 + 's' }}
          />
          {[-1, 1].map((x) => (
            <g key={x} transform={'translate(' + x * 156 + ' 18)'}>
              <circle r="16" fill="#131935" />
              <circle cx="-3" cy="-4" r="14" fill={x > 0 ? '#ff692e' : '#fff2d6'} />
            </g>
          ))}
        </g>
      ))}
      <circle r="64" fill="#151731" />
      <circle r="63" cy="-6" fill="#ffefc3" />
      <path
        d="M-24 -22L-42 -6L-24 10M24 -22L42 -6L24 10M8 -34L-8 23"
        strokeWidth="9"
        fill="none"
        strokeLinejoin="round"
      />
    </g>
  )
}
function Chip() {
  return (
    <g stroke="#121836" strokeWidth="2.4" strokeLinejoin="round">
      {range(9).map((i) => (
        <g key={i} transform={'translate(' + (i * 17 - 68) + ' 0)'}>
          <path d="M200 140V255l54 34h120M200 175V75L140 37H12" fill="none" strokeWidth="1.3" />
          <path
            d="M200 140V255l54 34h120M200 175V75L140 37H12"
            fill="none"
            className="route"
            stroke="#fffbd8"
            style={{ animationDelay: -i * 0.58 + 's' }}
          />
        </g>
      ))}
      {['#101936', '#ff692e', '#fff2d2', '#122044'].map((fill, i) => (
        <g key={i} transform={'translate(200 ' + (212 - i * 38) + ')'}>
          <g className="layer" style={{ '--dist': (1.5 - i) * 12 + 'px' }}>
            <path d="M-115 0v13L0 73l115 -60V0" fill="#4c70de" />
            <path d="M-115 0L0 -60L115 0L0 60Z" fill={fill} />
            {i === 3 &&
              range(5).map((j) => (
                <path
                  key={j}
                  d="M-84 0L0 -43L84 0L0 43Z"
                  transform={'scale(' + (1 - j * 0.19) + ')'}
                  stroke="#85f1c7"
                  fill="none"
                />
              ))}
          </g>
        </g>
      ))}
    </g>
  )
}
export default function Art({ id, name, children }) {
  const [flip, toggle] = useState(false)
  return (
    <div className={'art ' + (flip ? 'flipped' : '')}>
      <button
        className="flip js-only"
        aria-expanded={flip}
        aria-label={(flip ? 'Close demo for ' : 'Try demo for ') + name}
        onClick={() => toggle(!flip)}
      >
        <Rotate3D size={16} />
        {flip ? 'Back' : 'Try demo'}
      </button>
      <div className="cover" aria-hidden="true">
        <svg viewBox="0 0 400 320" fill="none">
          {[<Risk key={0} />, <Atlas key={1} />, <Chip key={2} />][id]}
        </svg>
      </div>
      {flip && <div className="live">{children}</div>}
    </div>
  )
}

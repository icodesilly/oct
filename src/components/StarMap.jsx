import { useMemo, useState } from 'react'

function Star({ x, y, label, onSelect, active }) {
  return (
    <g className={`star ${active ? 'active' : ''}`} transform={`translate(${x}, ${y})`}>
      <circle r="1.2" fill="#ff6f9f" />
      <circle r="2.4" fill="#ff6f9f" opacity="0.25" />
      <circle r="3.6" fill="#ff6f9f" opacity="0.12" />
      <circle r="0.8" fill="#fff" />
      <rect x="2.2" y="-3.6" rx="1.6" ry="1.6" width="28" height="7.2" className="star-pop" onClick={onSelect} />
      <text x="3.4" y="1.4" className="star-label" onClick={onSelect}>{label}</text>
    </g>
  )
}

function StarMap({ notes = [] }) {
  const [activeIdx, setActiveIdx] = useState(-1)
  const points = useMemo(() => {
    const base = [
      { x: 12, y: 24 }, { x: 24, y: 18 }, { x: 38, y: 28 }, { x: 52, y: 20 }, { x: 66, y: 30 }, { x: 80, y: 18 },
      { x: 18, y: 46 }, { x: 32, y: 40 }, { x: 48, y: 48 }, { x: 62, y: 40 }, { x: 76, y: 46 },
    ]
    return base.slice(0, Math.max(base.length, notes.length))
  }, [notes.length])

  return (
    <div className="starmap-wrap">
      <svg className="starmap" viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="sky" cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#0a0a0a" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>
        </defs>
        <rect width="100" height="60" fill="url(#sky)" />
        <polyline points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#d1003f" strokeWidth="0.4" opacity="0.7" />
        {points.map((p, i) => (
          <Star key={i} x={p.x} y={p.y} label={notes[i] || `Star ${i + 1}`} active={activeIdx === i} onSelect={() => setActiveIdx(i)} />
        ))}
      </svg>
      {activeIdx >= 0 && (
        <div className="star-note">
          {notes[activeIdx] || `A little star named #${activeIdx + 1}`}
        </div>
      )}
    </div>
  )
}

export default StarMap



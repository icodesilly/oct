import { useEffect, useMemo, useRef, useState } from 'react'

function createGrid(cols, rows) {
  const cells = []
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      cells.push({ x, y })
    }
  }
  return cells
}

function isInHeart(x, y, cols, rows) {
  // Normalize to -1..1 with aspect compensation so the heart looks correct
  const nx = (x / (cols - 1)) * 2 - 1
  const ny = (y / (rows - 1)) * 2 - 1
  // Compensate vertical stretch (grid often wider than tall)
  const sx = nx * 1.05
  const sy = ny * 1.35
  // Classic heart implicit function
  const a = sx * sx + sy * sy - 1
  return a * a * a - sx * sx * sy * sy * sy <= 0
}

function HeartMosaicReveal({ cols = 24, rows = 18, onDone, message = 'You have my whole heart.' }) {
  const [stage, setStage] = useState(0) // 0 drift, 1 assemble, 2 morph, 3 done
  const prefersReduced = useMemo(() => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  useEffect(() => {
    if (prefersReduced) {
      setStage(3)
      const t = setTimeout(() => onDone?.(), 200)
      return () => clearTimeout(t)
    }
    const t1 = setTimeout(() => setStage(1), 600)
    const t2 = setTimeout(() => setStage(2), 1200)
    const t3 = setTimeout(() => setStage(3), 1800)
    const t4 = setTimeout(() => onDone?.(), 2200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [prefersReduced, onDone])

  const cells = useMemo(() => createGrid(cols, rows), [cols, rows])
  const heartSet = useMemo(() => new Set(cells.filter(c => isInHeart(c.x, c.y, cols, rows)).map(c => `${c.x},${c.y}`)), [cells, cols, rows])

  return (
    <div className={`mosaic-wrap stage-${stage}`} role="img" aria-label="Heart reveal animation">
      <div className="mosaic-bg" />
      <div className="mosaic" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
        {cells.map((c, i) => {
          const key = `${c.x},${c.y}`
          const inHeart = heartSet.has(key)
          const seed = (c.x * 131 + c.y * 97) % 100
          const delay = (seed % 12) * 0.03
          const driftX = ((seed % 20) - 10) * 1.2
          const driftY = ((seed % 18) - 9) * 1.2
          return (
            <span
              key={i}
              className={`tile ${inHeart ? 'heart' : 'bg'}`}
              style={{
                '--d': `${delay}s`,
                '--dx': `${driftX}px`,
                '--dy': `${driftY}px`,
              }}
            />
          )
        })}
      </div>
      {stage >= 2 && (
        <div className="mosaic-message">
          <div className="msg-decor">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className={`spark s${i}`} />
            ))}
            <span className="mini-heart h1" />
            <span className="mini-heart h2" />
          </div>
          <span className="tw l1">Happy Birthday, Kamya.</span>
          <br />
          <span className="tw l2">You have my whole heart.</span>
          <button className="scroll-down" onClick={() => {
            const el = document.getElementById('next-section')
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }} aria-label="Scroll to next section">↓</button>
        </div>
      )}
      <button className="mosaic-skip" onClick={() => { setStage(3); onDone?.() }} aria-label="Skip animation">Skip</button>
    </div>
  )
}

export default HeartMosaicReveal



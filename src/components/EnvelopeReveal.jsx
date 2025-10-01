import { useEffect, useMemo, useState } from 'react'

function EnvelopeReveal({ onOpened, message = "Happy Birthday, my favorite human." }) {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    if (opened) {
      const t = setTimeout(() => onOpened?.(), 800)
      return () => clearTimeout(t)
    }
  }, [opened, onOpened])

  const particles = useMemo(() => (
    Array.from({ length: 14 }).map((_, i) => ({
      left: Math.round((i * 73) % 100),
      delay: (i % 7) * 0.4,
      duration: 6 + (i % 5) * 0.7,
      scale: 0.6 + (i % 4) * 0.18,
    }))
  ), [])

  return (
    <div className="env-wrap">
      <div className="env-bg" />
      <div className="env-floater">
        <button className={`envelope ${opened ? 'open' : ''}`} onClick={() => setOpened(true)} aria-label={opened ? 'Letter opened' : 'Open letter'}>
          <div className="env-shadow" />
          <div className="env-back" />
          <div className="env-front" />
          <div className="env-flap" />
          <div className="env-stamp">
            <div className="heart" />
          </div>
          <div className="letter">
            <div className="letter-lines">
              <span className="t1">{message}</span>
            </div>
          </div>
        </button>
        <div className={`env-hint ${opened ? 'hide' : ''}`}>Tap to open</div>
      </div>
      <div className="env-particles">
        {particles.map((p, idx) => (
          <span
            key={idx}
            className="heart-float"
            style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`, transform: `scale(${p.scale})` }}
          />
        ))}
      </div>
    </div>
  )
}

export default EnvelopeReveal



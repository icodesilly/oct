import { useEffect, useRef, useState } from 'react'

function clamp(n, min, max) { return Math.max(min, Math.min(max, n)) }

function LoadingOverlay({ onComplete, durationMs = 3000, allowReduceMotion = true }) {
  const [progress, setProgress] = useState(0)
  const rafRef = useRef(0)
  const startRef = useRef(0)

  useEffect(() => {
    const prefersReduced = allowReduceMotion && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setProgress(100)
      const t = setTimeout(() => onComplete?.(), 200)
      return () => clearTimeout(t)
    }

    const step = (ts) => {
      if (!startRef.current) startRef.current = ts
      const elapsed = ts - startRef.current
      const pct = clamp((elapsed / durationMs) * 100, 0, 100)
      setProgress(pct)
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        onComplete?.()
      }
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [durationMs, allowReduceMotion, onComplete])

  const ufoX = progress // 0..100 (percent of viewBox width)
  const ufoY = 38 + Math.sin((progress / 100) * Math.PI) * 2 // gentle bob
  const beamWidth = progress // left-to-right crimson sweep

  return (
    <div className="ufo-overlay" role="status" aria-live="polite" aria-label={`Loading ${Math.round(progress)} percent`}>
      <button className="ufo-skip" aria-label="Skip animation" onClick={onComplete}>Skip</button>
      <svg className="ufo-scene" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="bg" cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#0a0a0a" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>
          <radialGradient id="plutoFill" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#2b0b12" />
            <stop offset="100%" stopColor="#1a0206" />
          </radialGradient>
          <linearGradient id="crimsonSweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d1003f" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#d1003f" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#d1003f" stopOpacity="0" />
          </linearGradient>
          <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" />
          </filter>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="100" height="100" fill="url(#bg)" />

        {/* Left-to-right crimson sweep representing progress */}
        <rect x="0" y="0" width={beamWidth} height="100" fill="url(#crimsonSweep)" />

        {/* Stars (twinkling) */}
        <g className="stars">
          {Array.from({ length: 50 }).map((_, i) => {
            const x = (i * 7) % 100
            const y = ((i * 13) % 90) + 5
            const size = ((i % 3) + 1) * 0.22
            return (
              <g key={i} className="twinkle" style={{ opacity: 0.75 + ((i % 5) - 2) * 0.05 }}>
                <line x1={x - size} y1={y} x2={x + size} y2={y} stroke="#ff6f9f" strokeWidth={0.2} />
                <line x1={x} y1={y - size} x2={x} y2={y + size} stroke="#ff6f9f" strokeWidth={0.2} />
              </g>
            )
          })}
        </g>

        {/* Cute Pluto with face near the right side */}
        <g transform="translate(80,78)">
          <circle r="12" fill="url(#plutoFill)" stroke="#53141f" strokeWidth="0.6" />
          <circle r="9" cx="-3" cy="-2.5" fill="#260811" opacity="0.35" />
          <circle r="1.2" cx="4.2" cy="-1.2" fill="#3b0f19" />
          <circle r="0.9" cx="-6.5" cy="1.6" fill="#3b0f19" />
          {/* face */}
          <circle r="0.8" cx="-3.8" cy="0.2" fill="#ffffff" />
          <circle r="0.8" cx="-0.2" cy="0.2" fill="#ffffff" />
          <circle r="0.4" cx="-4.0" cy="0.2" fill="#2b0b12" />
          <circle r="0.4" cx="0.0" cy="0.2" fill="#2b0b12" />
          <path d="M -3.6 2.2 Q -2 3.2 -0.4 2.2" fill="none" stroke="#ff6f9f" strokeWidth="0.5" strokeLinecap="round" />
          <circle r="0.9" cx="-5.5" cy="2.0" fill="#ff6f9f" opacity="0.6" />
          <circle r="0.9" cx="1.5" cy="2.0" fill="#ff6f9f" opacity="0.6" />
          <ellipse rx="8" ry="0.9" cy="12.5" fill="#000" opacity="0.5" filter="url(#softBlur)" />
        </g>

        {/* UFO flying left to right with cute lights and heart trail */}
        <g transform={`translate(${ufoX}, ${ufoY})`}>
          <g transform="translate(0,0)">
            <ellipse rx="7.5" ry="1.2" cy="10" fill="#000" opacity="0.55" filter="url(#softBlur)" />
            <ellipse rx="6" ry="1.5" fill="#2a2a2a" stroke="#5a5a5a" strokeWidth="0.4" />
            <ellipse rx="9" ry="2.5" fill="#111" stroke="#d1003f" strokeWidth="0.6" />
            <g>
              {[-4.8, -1.2, 1.2, 4.8].map((x, idx) => (
                <circle key={idx} cx={x} cy="-0.4" r="0.6" fill="#d1003f" filter="url(#glow)">
                  <animate attributeName="r" values="0.6;0.8;0.6" dur="1s" repeatCount="indefinite" />
                </circle>
              ))}
            </g>
            <ellipse ry="2.2" rx="3.6" cy="-1.8" fill="#1b1b1b" stroke="#3d0d18" strokeWidth="0.5" />
          </g>
          {/* heart trail */}
          {[-6, -10, -14].map((dx, i) => (
            <g key={i} transform={`translate(${dx}, ${-1 - i * 0.3})`} opacity={0.6 - i * 0.15}>
              <path d="M0 -1 C -1.2 -2.2, -3 0, 0 2 C 3 0, 1.2 -2.2, 0 -1 Z" fill="#ff6f9f" filter="url(#glow)">
                <animateTransform attributeName="transform" type="translate" values="0,0; 0,0.5; 0,0;" dur="1.5s" repeatCount="indefinite" />
              </path>
            </g>
          ))}
        </g>

        {/* Bottom progress pill */}
        <g transform="translate(50,92)">
          <rect x="-22" y="-4.5" rx="6" ry="6" width="44" height="9" fill="#0c0c0c" stroke="#d1003f" strokeWidth="0.6" />
          <text x="0" y="2" textAnchor="middle" fill="#ffffff" fontSize="4" fontFamily="system-ui, Avenir, Helvetica, Arial" opacity="0.95">
            {Math.round(progress)}%
          </text>
          <path d="M-16 -0.8 C -17.6 -2.2, -20 -0.2, -16 2 C -12 -0.2, -14.4 -2.2, -16 -0.8 Z" fill="#ff6f9f" opacity="0.9" />
        </g>
      </svg>
    </div>
  )
}

export default LoadingOverlay



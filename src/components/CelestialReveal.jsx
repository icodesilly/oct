import { useEffect, useMemo, useRef, useState } from 'react'

function CelestialLine({ index, progress, text }) {
  const delta = index - progress
  const active = Math.abs(delta) < 0.5
  return (
    <div className="cel-line" style={{ '--delta': delta }} aria-hidden={!active}>
      <h2 className={`cel-text ${active ? 'reveal' : ''}`}>{text}</h2>
    </div>
  )
}

function CelestialReveal() {
  const lines = useMemo(() => [
    'My love, on the day the world was lucky enough to meet you,',
    'the stars leaned closer to witness a new wonder.',
    'You have walked through storms no one should face,',
    'yet you remain gentle, radiant—breathtaking. Love defines beauty.',
    'Your laugh is sunlight through a window I never want to close.',
    'Every glance feels like home—warm, safe, endlessly right.',
    'Today I celebrate you: scars into strength, love made simple.',
    'You are my favorite person, my quiet miracle, my always.',
    'Happy Birthday, my love. Always yours.'
  ], [])

  const wrapRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = window.innerHeight * lines.length
      const scrolled = Math.min(Math.max(window.innerHeight - rect.top, 0), total)
      const gp = scrolled / total * (lines.length - 1)
      setProgress(gp)
      el.style.setProperty('--gp', String(gp))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [lines.length])

  return (
    <div ref={wrapRef} className="cel-wrap" style={{ '--lines': lines.length }}>
      <div className="cel-sticky">
        <div className="cel-sky">
          <div className="layer nebula" />
          <div className="layer stars" />
          <div className="layer drift" />
        </div>
        <div className="cel-lines">
          {lines.map((t, i) => (
            <CelestialLine key={i} index={i} progress={progress} text={t} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default CelestialReveal



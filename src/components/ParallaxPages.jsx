import { useEffect, useMemo, useRef, useState } from 'react'
import './ParallaxPages.css'

function Page({ index, gp, text, accent }) {
  const pageRef = useRef(null);
  const delta = index - gp;
  const isActive = Math.abs(delta) < 0.5;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!pageRef.current) return;
      const rect = pageRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width * 2 - 1;
      const y = (e.clientY - rect.top) / rect.height * 2 - 1;
      setMousePos({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const parallaxOffset = useMemo(() => {
    return {
      x: mousePos.x * 20,
      y: mousePos.y * 10
    };
  }, [mousePos]);

  return (
    <div 
      ref={pageRef}
      className="ll-page" 
      style={{ 
        '--delta': delta, 
        '--accent': accent,
        '--mouse-x': mousePos.x,
        '--mouse-y': mousePos.y
      }} 
      aria-hidden={!isActive}
    >
      <div className="ll-parallax">
        <div 
          className="ll-layer back" 
          style={{
            transform: `translate3d(${parallaxOffset.x * 0.2}px, ${parallaxOffset.y * 0.2}px, 0)`
          }}
        />
        <div 
          className="ll-layer hearts" 
          style={{
            transform: `translate3d(${parallaxOffset.x * 0.4}px, ${parallaxOffset.y * 0.4}px, 0)`
          }}
        />
        <div 
          className="ll-layer glow" 
          style={{
            transform: `translate3d(${parallaxOffset.x * 0.6}px, ${parallaxOffset.y * 0.6}px, 0)`
          }}
        />
        <div className="ll-layer particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <span 
              key={i} 
              className="floating-particle"
              style={{
                '--delay': `${i * 0.3}s`,
                '--x': `${(i * 37) % 100}%`,
                '--y': `${(i * 23) % 100}%`
              }}
            />
          ))}
        </div>
        <div className="ll-layer light-rays" />
      </div>
      <div className="ll-full">
        <h2 className={`ll-line ${isActive ? 'tw-run' : ''}`}>
          <span className="text-glow">{text}</span>
        </h2>
      </div>
    </div>
  )
}

function ParallaxPages() {
  const pages = useMemo(() => [
    { accent: '#3d0d18', text: 'My love, on the day the world was lucky enough to meet you, the stars must have leaned a little closer, just to see what kind of wonder they were giving us.' },
    { accent: '#2b0b12', text: 'You\u2019ve walked through storms that no one should have to face, yet here you are gentle, radiant, breathtaking. You are proof that the past doesn\u2019t define beauty; love does.' },
    { accent: '#3d0d18', text: 'Every laugh of yours feels like sunlight spilling through a window I never want to close.' },
    { accent: '#2b0b12', text: 'Every glance from you feels like home warm, safe, endlessly right. I fall for you in all the little ways: the way you dream, the way you care, the way you simply are.' },
    { accent: '#3d0d18', text: 'Today, I don\u2019t just celebrate your birthday I celebrate you: the girl who turned scars into strength, who makes love feel like the most natural thing in the universe.' },
    { accent: '#2b0b12', text: 'You are my favorite person, my quiet miracle, my always. With me, you\u2019ll never have to doubt how cherished, adored, and chosen you are. Happy Birthday, my love. Always yours.' },
  ], [])

  const wrapRef = useRef(null)
  const [gp, setGp] = useState(0)
  const pagesCount = pages.length

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = window.innerHeight * pagesCount
      const scrolled = Math.min(Math.max(window.innerHeight - rect.top, 0), total)
      const progress = scrolled / total // 0..1
      setGp(progress * (pagesCount - 1))
      el.style.setProperty('--scroll', String(window.scrollY))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [pagesCount])

  return (
    <div ref={wrapRef} className="ll-wrap" style={{ '--pages': pagesCount }}>
      <div className="ll-sticky">
        {pages.map((p, i) => (
          <Page key={i} index={i} gp={gp} text={p.text} accent={p.accent} />
        ))}
      </div>
    </div>
  )
}

export default ParallaxPages



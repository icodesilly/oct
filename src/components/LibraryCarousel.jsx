import { useMemo, useRef, useState, useEffect } from 'react'
import './LibraryCarousel.romantic.css'

function Spine({ idx, title, icon, color, onOpen, isActive }) {
  const spineRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // Convert hex color to RGB
  const getRgbFromHex = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
      `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
      '144, 71, 86';
  };

  useEffect(() => {
    if (!spineRef.current || !isHovered) return;
    
    const handleMouseMove = (e) => {
      if (!spineRef.current) return;
      const rect = spineRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      
      // Calculate smoother 3D rotation based on mouse position
      const rotateY = -15 + (x - 0.5) * 10;
      const rotateX = (y - 0.5) * 5;
      const translateZ = 20 + (1 - Math.abs(x - 0.5)) * 10;
      
      spineRef.current.style.transform = `
        perspective(1000px) 
        rotateY(${rotateY}deg) 
        rotateX(${rotateX}deg) 
        translateZ(${translateZ}px)
      `;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHovered]);

  return (
    <button 
      ref={spineRef}
      className={`lib-spine ${isActive ? 'active' : ''} ${isHovered ? 'hovered' : ''}`}
      style={{ 
        '--color': color,
        '--color-rgb': getRgbFromHex(color),
        '--depth': Math.sin(idx * 0.5) * 0.5 + 0.5,
        '--glow': isActive ? 1 : 0,
        animationDelay: `${idx * 0.1}s`
      }} 
      onClick={onOpen}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        if (spineRef.current) {
          spineRef.current.style.transform = 'perspective(1000px) rotateY(0deg) translateZ(0px)';
        }
      }}
      aria-label={`Open ${title}`}
    >
      <span className="lib-band" style={{ backgroundColor: color }} />
      <span className="lib-ribbon" aria-hidden="true" style={{ backgroundColor: color }} />
      <span className="lib-title">
        <span className="lib-icon">{icon}</span>
        <span className="lib-text">{title}</span>
      </span>
      <span className="lib-shine" aria-hidden="true" />
      <span 
        className="lib-glow" 
        aria-hidden="true" 
        style={{ 
          background: `
            radial-gradient(circle at center, 
              rgba(${getRgbFromHex(color)}, 0.3) 0%, 
              transparent 70%
            )
          ` 
        }} 
      />
    </button>
  )
}

function OpenBook({ text, onClose }) {
  const [bookState, setBookState] = useState('closed');
  const bookRef = useRef(null);
  
  useEffect(() => {
    // Sequence the animations
    const timer1 = setTimeout(() => setBookState('opening'), 100);
    const timer2 = setTimeout(() => setBookState('opened'), 1200);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!bookRef.current) return;
      const rect = bookRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const angleX = (e.clientY - centerY) / 30;
      const angleY = -(e.clientX - centerX) / 50;
      
      bookRef.current.style.transform = `perspective(2000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const lines = useMemo(() => {
    // Split into short lines for stacked layout
    const maxLen = 70
    const words = text.split(' ')
    const parts = []
    let cur = ''
    for (const w of words) {
      if ((cur + ' ' + w).trim().length > maxLen) {
        parts.push(cur.trim())
        cur = w
      } else {
        cur += ' ' + w
      }
    }
    if (cur.trim()) parts.push(cur.trim())
    return parts
  }, [text])

  return (
    <div className="lib-overlay" role="dialog" aria-label="Open book">
      <div ref={bookRef} className={`lib-book ${bookState}`}>
        <div className="lib-page left">
          <div className="page-inner">
            <div className="illuminated-border">
              <p className="ornate-cap">{text.charAt(0)}</p>
              <div className="ink-pool">
                {lines.map((ln, i) => (
                  <p key={i} className="handwritten ink-flow" style={{ '--i': i }}>
                    {ln}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="lib-page right">
          <div className="page-inner">
            <div className="signature-block">
              <p className="signature" style={{ '--i': 0 }}>Happy Birthday, my love.</p>
              <p className="signature" style={{ '--i': 1 }}>Always yours.</p>
            </div>
          </div>
        </div>
        <button className="lib-close" onClick={onClose} aria-label="Close">×</button>
      </div>
    </div>
  )
}

function LibraryCarousel() {
  const spines = useMemo(() => [
    { t: 'The Promise', icon: '✨', color: '#ff6f9f' },
    { t: 'The Song', icon: '🎵', color: '#ff4d88' },
    { t: 'The Romance', icon: '💫', color: '#ff3377' },
    { t: 'The Meeting', icon: '💝', color: '#ff1a66' },
  ], [])

  const paragraphs = useMemo(() => [
    `If I could carve a truth into the sky, it would say this: I love you. I will always love you.

Not in the fragile, passing way that fades when days get heavy, but in the kind of way that clings, that survives storms, that becomes stronger because of them. You are the piece of my heart that beats even when the world feels too loud, too cruel, too uncertain.

I want you to know that no matter what comes, every scar from the past, every shadow of doubt, I'll be there. To hold your hand through the silence, to laugh with you when your cheeks hurt, to steady the ground when it feels like it's falling apart. You don't ever have to face this life alone, because my love for you isn't a line in sand, it's carved into stone. Unshakable. Permanent. Yours.`,

    `Book Two: The Song, The Ride, The Rhythm of Us

I think of you when I hear the songs you love, when "I Wanna Be Yours" drifts into the air, I picture you, headphones in, eyes closed, letting the world disappear because the music understands something words can't. And when "I Think They Call This Love" plays, it feels like the universe is humming back the melody of us.

I imagine us on our bikes, racing down a quiet street at dusk. The sky painted with streaks of pink and gold, the kind of colors that almost hurt to look at because they're too beautiful to belong to just one moment. The wind in our hair, laughter spilling out of us like it belongs to the night. My hand brushing yours at every turn, our wheels spinning in perfect rhythm, like the music only we can hear.

If love had a sound, it would be your laugh, tangled in those songs.
If love had a feeling, it would be the ache in my chest when I realize just how much I want every bike ride, every sunset, every song with you.`,

    `Book Three: The Romance We Are Writing

Sometimes I wonder how to explain you to the world. But then I realize, you aren't something to explain. You're something to experience.

When I think of love, I don't think of flowers or candlelight, though I'd give you both. I think of how you've turned my life into something that feels alive, like I've stepped into the pages of a book I never want to end. The kind of story where every chapter pulls me deeper, where every sentence is etched with warmth, where the main character isn't just beautiful but brave, soft, strong, and unforgettable.

You are not a fleeting romance or a borrowed daydream. You are the epic. The once-in-a-lifetime kind of love that people write novels about but never quite capture. And I get to be the one living it. I get to be the one falling in love with you, over and over, until even forever feels too short.`,

    `Book Four: The Meeting I Dream Of

I close my eyes, and I see it, the day we meet.

The air is different. Charged, heavy, sweet, like it's holding its breath. My heart is louder than it's ever been, every beat screaming that I'm about to step into a moment I'll never forget. And then, there you are. Not a picture. Not a dream. You. Real, alive, standing right in front of me.

I imagine the way your smile will steal every word I've ever rehearsed. The way I'll reach for your hand and realize I've been reaching for it my whole life. Maybe we'll laugh first, maybe we'll cry, maybe the world will fall away in that instant, but I know this: it won't feel like a beginning. It'll feel like coming home.

That first hug, that first look, will be the kind of moment I'll replay in my head forever, not because it's the start of something, but because it's the proof of everything we've already built.

And when that day comes, I'll finally be able to whisper, not through screens or words on a page, but right against your skin: I love you. Always. And I'm so, so glad you're mine.`,
  ], [])

  const wrapRef = useRef(null)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewH = window.innerHeight
      const start = rect.top - viewH
      const end = rect.bottom
      const raw = 1 - (end / (viewH + rect.height))
      const p = Math.min(1, Math.max(0, raw))
      el.style.setProperty('--p', String(p))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={wrapRef} className="lib-wrap" style={{
      '--mouse-x': mousePos.x,
      '--mouse-y': mousePos.y
    }}>
      <div className="lib-vignette" />
      <div className="lib-atmosphere">
        <div className="lib-light-rays" aria-hidden="true" />
        <div className="lib-fog-layer" aria-hidden="true" />
      </div>
      <div className="lib-particles" aria-hidden="true">
        {Array.from({ length: 48 }).map((_, i) => (
          <span 
            key={i} 
            className="dust" 
            style={{ 
              '--x': (i * 37) % 100 + '%', 
              '--y': (i * 23) % 100 + '%',
              '--d': (i % 12) + 's', 
              '--s': (0.4 + (i % 7) * 0.1),
              '--drift': (i % 2 ? 1 : -1) * (1 + (i % 3)) + 'px'
            }} 
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <span 
            key={'b' + i} 
            className="bokeh" 
            style={{ 
              '--x': (i * 53) % 100 + '%', 
              '--y': (i * 19) % 100 + '%', 
              '--sz': (60 + (i % 6) * 40) + 'px', 
              '--o': 0.08 + (i % 4) * 0.04,
              '--hue': (i * 30) % 360
            }} 
          />
        ))}
      </div>
      <div className="lib-shelves">
        <div className="lib-spotlight" aria-hidden="true" />
        <div className="shelf back" />
        <div className="shelf mid" />
        <div className="shelf front" style={{ display: 'flex', justifyContent: 'center', padding: '0 20vw' }}>
          <div style={{ display: 'flex', gap: '18px', justifyContent: 'center', width: '100%', maxWidth: '1200px' }}>
            {spines.map((s, i) => (
              <Spine key={i} idx={i} title={s.t} icon={s.icon} color={s.color} onOpen={() => setActive(i)} isActive={i === active} />
            ))}
          </div>
        </div>
      </div>
      {active >= 0 && (
        <OpenBook text={paragraphs[active]} onClose={() => setActive(-1)} />
      )}
    </div>
  )
}

export default LibraryCarousel
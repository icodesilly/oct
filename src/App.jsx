import { useState } from 'react'
import './App.css'
import LoadingOverlay from './components/LoadingOverlay.jsx'
import HeartMosaicReveal from './components/HeartMosaicReveal.jsx'
import ParallaxPages from './components/ParallaxPages.jsx'
import LibraryCarousel from './components/LibraryCarousel.jsx'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  if (isLoading) {
    return (
      <>
        <LoadingOverlay onComplete={() => setIsLoading(false)} />
      </>
    )
  }

  return (
    <div className="reveal-screen">
      <HeartMosaicReveal message="You have my whole heart." />
      <section id="next-section">
        <LibraryCarousel />
      </section>
    </div>
  )
}

export default App

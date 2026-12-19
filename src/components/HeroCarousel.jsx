import { useEffect, useState } from 'react'
import './HeroCarousel.css'

// Background art for the hero, in order. kind sets how it sits in the space:
//   wide: fills the whole hero
//   scene: tall art or photo on the right, fading into the page
//   cutout: transparent character standing on the right
const slides = [
  { file: 'dragon', kind: 'wide', position: '78% 50%' },
  { file: 'fairy', kind: 'scene', position: '50% 30%' },
  { file: 'dove', kind: 'cutout' },
  { file: 'koi', kind: 'cutout' },
  { file: 'pin', kind: 'scene', position: '50% 45%' },
  { file: 'wedding', kind: 'cutout' },
  { file: 'bag', kind: 'scene', position: '50% 50%' },
  { file: 'sailor-moon', kind: 'scene', position: '50% 28%' },
]

const SLIDE_MS = 6000

export default function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [loadedTo, setLoadedTo] = useState(0)
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  // Load one slide ahead, so the first image isn't competing with the rest
  useEffect(() => {
    const timer = setTimeout(() => setLoadedTo(to => Math.max(to, index + 1)), 1500)
    return () => clearTimeout(timer)
  }, [index])

  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => setIndex(i => (i + 1) % slides.length), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [paused, index])

  return (
    <>
      <div className="hero-art" aria-hidden="true">
        {slides.map(({ file, kind, position }, i) =>
          i <= loadedTo ? (
            <img
              key={file}
              src={`images/hero/${file}.webp`}
              alt=""
              style={{ objectPosition: position }}
              className={`hero-art__image hero-art__image--${kind} ${i === index ? 'hero-art__image--active' : ''}`}
            />
          ) : null,
        )}
        <div className="hero-art__shade" />
      </div>
      <button
        type="button"
        className="hero-art__pause"
        onClick={() => setPaused(p => !p)}
        aria-label={paused ? 'Play background slideshow' : 'Pause background slideshow'}
      >
        {paused ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
        )}
      </button>
    </>
  )
}

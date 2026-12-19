import HeroCarousel from './HeroCarousel'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <HeroCarousel />
      <div className="hero__content">
        <p className="hero__eyebrow">Senior Graphic Designer | Illustrator</p>
        <h1 className="hero__name">Eliana<br />Malmin</h1>
        <p className="hero__sub">
          Cycling &amp; Athletic Apparel — Jakroo
        </p>
      </div>
      <div className="hero__scroll-hint">
        <span />
      </div>
    </section>
  )
}

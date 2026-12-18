import { useEffect, useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <span className="navbar__logo">EM</span>
      <ul className="navbar__links">
        <li><a href="#apparel">Apparel</a></li>
        <li><a href="#anime" className="navbar__link--coming">Anime</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

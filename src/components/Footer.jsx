import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner">
        <div className="footer__left">
          <span className="footer__logo">EM</span>
          <p className="footer__name">Eliana Malmin</p>
          <p className="footer__tagline">Apparel Designer</p>
        </div>
        <div className="footer__right">
          <p className="footer__links">
            <a href="mailto:elianamalmin@gmail.com">elianamalmin@gmail.com</a>
            <a href="https://instagram.com/3liemarie" target="_blank" rel="noreferrer">Instagram @3liemarie</a>
          </p>
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Eliana Malmin. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

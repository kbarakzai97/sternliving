import { withBase } from '../url'
import logo from '../assets/logo.webp'
import logoSmall from '../assets/logo-176.webp'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <a href={withBase('/')} className="navbar__logo">
        <img
          src={logoSmall}
          srcSet={`${logoSmall} 2x, ${logo} 3x`}
          width="88"
          height="88"
          alt="Stern Life Assisted Living"
        />
      </a>
      <nav className="navbar__links">
        <div className="navbar__dropdown">
          <a href={withBase('/#about')}>About</a>
          <div className="navbar__menu">
            <div className="navbar__menu-list">
              <a href={withBase('/our-team/')}>Our Team</a>
              <a href={withBase('/faq/')}>FAQ</a>
            </div>
          </div>
        </div>
        <a href={withBase('/services/')}>Services</a>
        <a href={withBase('/contact/')}>Contact Us</a>
      </nav>
    </header>
  )
}

export default Navbar

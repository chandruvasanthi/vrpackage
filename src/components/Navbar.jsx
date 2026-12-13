import './Navbar.css'
import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { HashLink } from 'react-router-hash-link'
import { Link } from 'react-router-dom'
import { FaChevronDown } from 'react-icons/fa'
import { HiOutlineChevronDown } from "react-icons/hi2";
import { IoArrowForward } from "react-icons/io5";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <HashLink smooth to="/#home" className="logo" onClick={closeMenu}>
        <div className="logo-icon">
          <img
            src="/images/logo/your-logo.webp"
            alt="VR Logo"
            className="logo-image"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* <h2>
          <span className="vr-text">VR</span>{' '}
          <span className="package-text">PACKAGE</span>
        </h2> */}
     </HashLink>

      <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
        <li>
          <HashLink smooth to="/#home" onClick={closeMenu}>
            Home
          </HashLink>
        </li>

        <li>
          <HashLink smooth to="/#about" onClick={closeMenu}>
            About
          </HashLink>
        </li>

        <li className="nav-dropdown">
  <HashLink smooth to="/products" onClick={closeMenu}>
    Products<span className="dropdown-arrow"> <HiOutlineChevronDown className="dropdown-arrow" /></span>
  </HashLink>

  <ul className="dropdown-menu">
    <li>
      <Link to="/product/corrugated-boxes" onClick={closeMenu}>
        Corrugated Boxes
      </Link>
    </li>

    <li>
      <Link to="/product/Printed Packaging Boxes" onClick={closeMenu}>
       Printed Packaging Boxes
      </Link>
    </li>

    <li>
      <Link to="/product/Custom Carton Boxes" onClick={closeMenu}>
      Custom Carton Boxes
      </Link>
    </li>

    <li>
      <Link to="/product/Corrugated Rolls" onClick={closeMenu}>
      Corrugated Rolls
      </Link>
    </li>

    <li>
      <Link to="/product/Corrugated Sheets and Pads" onClick={closeMenu}>
      Corrugated Sheets
      </Link>
    </li>

    <li>
      <Link to="/products" onClick={closeMenu}>
       More Products  <IoArrowForward className="menu-link-icon" />
      </Link>
    </li>
  </ul>
</li>


         <li>
          <HashLink smooth to="/blog" onClick={closeMenu}>
            Blog
          </HashLink>
        </li>
        <li>
          <HashLink smooth to="/#contact" onClick={closeMenu}>
            Contact
          </HashLink>
        </li>

        <li className="mobile-quote-item">
          <HashLink
            smooth
            to="/get-quote"
            className="mobile-quote-link"
            onClick={closeMenu}
          >
            Get Quote <span>↗</span>
          </HashLink>
        </li>
      </ul>

      <HashLink smooth to="/get-quote" className="nav-quote-link">
        <button className="nav-btn" onClick={closeMenu}>
          Get Quote
          <span className="nav-btn-arrow">↗</span>
        </button>
      </HashLink>

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? 'menu-open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {menuOpen && (
        <button
          type="button"
          className="nav-overlay"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}
    </nav>
  )
}

export default Navbar

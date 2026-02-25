import React, { useState, useEffect } from 'react';
import { Linkedin, Facebook } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className={`dynamic-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-logo-wrapper">
          <div className="navbar-logo">
            <img src="/logo.webp" alt="Whales Advisory" className="logo-img" />
          </div>
        </div>

        <div className="navbar-links-wrapper">
          <ul className="navbar-links">
            <li className="active">
              Home <small>▼</small>
            </li>
            <li>
              Company <small>▼</small>
            </li>
            <li>
              Services <small>▼</small>
            </li>
            <li>
              Projects <small>▼</small>
            </li>
            <li>
              Blog <small>▼</small>
            </li>
            <li>Contacts</li>
          </ul>
        </div>

        {/* Mobile hamburger (only visible on small screens via CSS) */}
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      {/* Mobile full-screen drawer */}
      <div className={`mobile-menu-drawer ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          <header className="mobile-menu-header">
            <img src="/logo.webp" alt="Whales Advisory" className="mobile-menu-logo" />
            <button
              type="button"
              className="mobile-menu-close"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              <span />
              <span />
            </button>
          </header>

          <nav className="mobile-menu-nav">
            <ul className="mobile-menu-links">
              <li onClick={closeMenu}>Home Page</li>
              <li onClick={closeMenu}>Our Firm</li>
              <li onClick={closeMenu}>Our Expertise</li>
              <li onClick={closeMenu}>Publications</li>
              <li onClick={closeMenu}>News</li>
              <li onClick={closeMenu}>Contact Us</li>
            </ul>
          </nav>

          <div className="mobile-menu-footer">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="mobile-social-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="mobile-social-link"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;

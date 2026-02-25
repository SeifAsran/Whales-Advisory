import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Services from './components/Services';
import SectorsSlider from './components/SectorsSlider';
import NewsSection from './components/NewsSection';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import AboutUsPage from './components/AboutUsPage';
import ServicesPage from './pages/Services/ServicesPage';
import ContactPage from './pages/Contact/ContactPage';
import PublicationsPage from './pages/Publications/PublicationsPage';
import NewsPage from './pages/News/NewsPage';
import ScrollToTop from './components/ScrollToTop';
import './components/Navbar.css';
import logoImage from './Assets/Image/Logo.png';

function NavbarContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const handlePillarClick = (pillarId) => {
    navigate('/services');
    setDropdownOpen(false);
    // Scroll to pillar section after navigation
    setTimeout(() => {
      const element = document.getElementById(`pillar-${pillarId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleHomeClick = () => {
    navigate('/');
    // ScrollToTop component handles scroll restoration
  };

  const handleAboutClick = () => {
    navigate('/about');
  };

  const handleContactClick = () => {
    navigate('/contact');
  };

  const handlePublicationsClick = () => {
    navigate('/publications');
  };

  const handleNewsClick = () => {
    navigate('/news');
  };

  return (
    <>
      <nav className={`dynamic-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-logo-wrapper">
          <div className="navbar-logo">
            <img src={logoImage} alt="Whales Advisory" className="logo-img" />
          </div>
        </div>

        <div className="navbar-links-wrapper">
          <ul className="navbar-links">
            <li 
              className={location.pathname === '/' ? 'active' : ''}
              onClick={handleHomeClick}
            >
              Home
            </li>
            <li 
              className={`dropdown-trigger ${location.pathname === '/services' ? 'active' : ''}`}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
              onClick={() => navigate('/services')}
            >
              Our Practices
              {dropdownOpen && (
                <ul className="dropdown-menu" onClick={(e) => e.stopPropagation()}>
                  <li onClick={() => handlePillarClick('corporate')}>
                    Corporate Advisory
                  </li>
                  <li onClick={() => handlePillarClick('digital')}>
                    Digital Platform
                  </li>
                  <li onClick={() => handlePillarClick('international')}>
                    International and Regional Firms
                  </li>
                </ul>
              )}
            </li>
            <li 
              className={location.pathname === '/about' ? 'active' : ''}
              onClick={handleAboutClick}
            >
              About Us
            </li>
            <li 
              className={location.pathname === '/publications' ? 'active' : ''}
              onClick={handlePublicationsClick}
            >
              Publications
            </li>
            <li 
              className={location.pathname === '/news' ? 'active' : ''}
              onClick={handleNewsClick}
            >
              News
            </li>
            <li onClick={handleContactClick}>Contact Us</li>
          </ul>
        </div>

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

      <div className={`mobile-menu-drawer ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          <header className="mobile-menu-header">
            <img src={logoImage} alt="Whales Advisory" className="mobile-menu-logo" />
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
              <li
                className={location.pathname === '/' ? 'active' : ''}
                onClick={() => { closeMenu(); handleHomeClick(); }}
              >
                Home
              </li>
              <li
                className={location.pathname === '/services' ? 'active' : ''}
                onClick={() => { closeMenu(); navigate('/services'); }}
              >
                Our Practices
              </li>
              <li
                className={location.pathname === '/about' ? 'active' : ''}
                onClick={() => { closeMenu(); handleAboutClick(); }}
              >
                About Us
              </li>
              <li
                className={location.pathname === '/publications' ? 'active' : ''}
                onClick={() => { closeMenu(); handlePublicationsClick(); }}
              >
                Publications
              </li>
              <li
                className={location.pathname === '/news' ? 'active' : ''}
                onClick={() => { closeMenu(); handleNewsClick(); }}
              >
                News
              </li>
              <li onClick={() => { closeMenu(); handleContactClick(); }}>Contact Us</li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <div className="landing-page">
      {/* Custom Scroll Restoration */}
      <ScrollToTop />
      
      {/* Global Navbar: shown on every route */}
      <NavbarContent />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Features />
              <SectorsSlider />
              <Services />
              <NewsSection />
              <Testimonials />
              <CTABanner />
            </>
          }
        />

        <Route
          path="/services"
          element={<ServicesPage />}
        />

        <Route
          path="/about"
          element={<AboutUsPage />}
        />

        <Route
          path="/contact"
          element={<ContactPage />}
        />

        <Route
          path="/publications"
          element={<PublicationsPage />}
        />

        <Route
          path="/news"
          element={<NewsPage />}
        />
      </Routes>

      {/* Footer is global: shown on every route */}
      <Footer />
    </div>
  );
}

export default App;

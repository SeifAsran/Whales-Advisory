import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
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
    </nav>
  );
};

export default Navbar;

import React from 'react';
import './Footer.css';
import { MapPin, Phone, Mail, Linkedin, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          {/* 3-Column Layout */}
          <div className="footer-columns">
            {/* Column 1: The Firm */}
            <div className="footer-col footer-firm">
              <div className="footer-logo">
                <span className="brand">Whales Advisory</span>
              </div>
              <p className="firm-description">
                Delivering refined, solution-driven legal support to start-ups, SMEs, and large corporates in the Egyptian market.
              </p>
            </div>

            {/* Column 2: Our Focus */}
            <div className="footer-col footer-focus">
              <h3 className="footer-heading">Our Focus</h3>
              <ul className="footer-pillars">
                <li>Corporate Advisory</li>
                <li>Digital Platform Services</li>
                <li>International & Regional Firms</li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="footer-col footer-contact">
              <h3 className="footer-heading">Contact</h3>
              <div className="contact-item">
                <MapPin size={18} className="contact-icon" />
                <span>Sheikh Zaid, Giza, Egypt</span>
              </div>
              <div className="contact-item">
                <Phone size={18} className="contact-icon" />
                <span>01000355950</span>
              </div>
              <div className="contact-item">
                <Mail size={18} className="contact-icon" />
                <span>Info@WhalesAdvisory.com</span>
              </div>
            </div>
          </div>

          {/* Footer Bottom Bar */}
          <div className="footer-bottom">
            <p className="footer-copyright">Copyright © 2026 Whales Advisory. All Rights Reserved.</p>
            <div className="social-icons">
              <a href="#" aria-label="LinkedIn" className="social-link">
                <Linkedin size={20} />
              </a>
              <a href="#" aria-label="Facebook" className="social-link">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

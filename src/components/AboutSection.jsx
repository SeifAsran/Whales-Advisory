import React from 'react';
import './AboutSection.css';
import { motion } from 'framer-motion';
import aboutImg from '../Assets/Image/aboutus.webp';

const AboutSection = () => {
  return (
    <motion.section
      className="about-section-wrapper"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="about-section-card">
        {/* Left: Content */}
        <div className="about-left">
          <p className="about-eyebrow">ABOUT US</p>
          <h2 className="about-heading">About Us</h2>
          <p className="about-body">
            Whales Advisory is a distinguished professional services firm delivering refined,
            solution-driven legal support across the Egyptian market. We specialize in simplifying
            complex regulatory frameworks for start-ups, SMEs, and large corporates. By leveraging
            strong relationships with governmental authorities and deep local expertise, we enable
            local and international businesses to operate and expand with absolute confidence.
          </p>

          <button
            className="about-cta-btn"
            onClick={() => (window.location.href = '/about')}
          >
            LEARN MORE <span className="about-cta-arrow">→</span>
          </button>

          <p className="about-subtitle">
            We deliver end‑to‑end solutions from idea to production.
          </p>
        </div>

        {/* Right: Image */}
        <div className="about-right">
          <img
            src={aboutImg}
            alt="About our law firm"
            className="about-image corporate-img-filter"
          />
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;

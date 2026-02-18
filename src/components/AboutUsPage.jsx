import React from 'react';
import { motion } from 'framer-motion';
import PageHero from './PageHero';
import './AboutUsPage.css';
import aboutHeroImg from '../Assets/Image/aboutus.webp';
import { ShieldCheck, Compass } from 'lucide-react';

const AboutUsPage = () => {
  return (
    <div className="about-page-wrapper">
      <PageHero title="About Us" imagePath={aboutHeroImg} />

      {/* Main Content Section */}
      <motion.section
        className="about-main-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container">
          <div className="about-content-wrapper">
            {/* About Us Text */}
            <div className="about-text-section">
              <p className="section-tag">ABOUT WHALES ADVISORY</p>
              <h2 className="section-title">Dedicated Legal Support<br />Across Egypt and the GCC</h2>
              <p className="section-description">
                Whales Advisory is dedicated to guiding businesses through the intricate challenges
                of the Egyptian and GCC markets. We act as a bridge between commercial ambition
                and regulatory compliance, providing the commercial insight and responsive execution
                necessary for success in a rapidly evolving legal landscape.
              </p>
              <p className="section-highlight">
                Beyond direct client support, we serve as a trusted outsourcing partner for leading
                international and regional law firms. By providing seamless on-the-ground support
                and jurisdiction-specific expertise, we act as a reliable extension of our partners'
                teams. Every engagement is approached with uncompromising dedication, ensuring our
                clients' interests are protected with absolute loyalty and the highest standards of
                professional care.
              </p>
            </div>

            {/* Mission & Vision Section */}
            <div className="mission-vision-grid">
              <div className="mission-vision-card mission-card">
                <div className="mission-vision-icon">
                  <ShieldCheck size={48} strokeWidth={1.5} />
                </div>
                <h3 className="mission-vision-title">Our Mission</h3>
                <p className="mission-vision-text">
                  To deliver premium, accessible, and solution-driven legal support that simplifies
                  the complexities of the Egyptian regulatory environment. We are committed to acting
                  with absolute loyalty to our clients' interests, providing the expertise and
                  governmental navigation required to turn legal challenges into operational efficiencies.
                </p>
              </div>

              <div className="mission-vision-card vision-card">
                <div className="mission-vision-icon">
                  <Compass size={48} strokeWidth={1.5} />
                </div>
                <h3 className="mission-vision-title">Our Vision</h3>
                <p className="mission-vision-text">
                  To be the premier regional gateway for local and international businesses, recognized
                  for setting the standard of excellence in jurisdiction-specific advisory across Egypt
                  and the GCC. We strive to be the most trusted extension for global firms, fostering
                  a transparent and efficient business environment through uncompromising dedication and
                  expert execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default AboutUsPage;

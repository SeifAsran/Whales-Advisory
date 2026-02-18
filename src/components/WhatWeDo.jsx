import React, { useState } from 'react';
import './WhatWeDo.css';

const WhatWeDo = () => {
  const [activeTab, setActiveTab] = useState('PHP');

  const techFeatures = [
    { id: 'PHP', title: 'PHP Website Development Services', icon: '📄' },
    { id: 'React', title: 'React Frontend Solutions', icon: '⚛️' },
    { id: 'JS', title: 'JavaScript Custom Logic', icon: '📜' },
    { id: 'CSS', title: 'Modern UI/UX Styling', icon: '🎨' }
  ];

  return (
    <section className="what-we-do">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Side: Image with Decorative Gradient Box */}
          <div className="col-lg-6 position-relative mb-5 mb-lg-0">
            <div className="decorative-gradient-box"></div>
            <div className="main-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1521790797524-b2497295b8a0?q=80&w=1200&auto=format&fit=crop"
                alt="Lawyers reviewing documents in a conference room"
                className="img-fluid main-work-img corporate-img-filter"
              />
            </div>
          </div>

          {/* Right Side: Content and Tabs */}
          <div className="col-lg-6 ps-lg-5">
            <p className="experience-tag">EXPERIENCE. EXECUTION. EXCELLENCE.</p>
            <h2 className="main-heading">What We Actually Do</h2>

            {/* Icon Selectors */}
            <div className="tech-selector-grid">
              {techFeatures.map((tech) => (
                <div
                  key={tech.id}
                  className={`tech-icon-box ${activeTab === tech.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tech.id)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveTab(tech.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={activeTab === tech.id}
                  aria-label={`Select ${tech.title}`}
                >
                  <span className="tech-icon-small">{tech.icon}</span>
                </div>
              ))}
            </div>

            {/* Dynamic Content based on State */}
            <div className="tech-content-area">
              <h3 className="tech-title">
                {techFeatures.find(t => t.id === activeTab).title}
              </h3>
              <p className="tech-description">
                Engitech is the partner of choice for many of the world's leading
                enterprises, SMEs and technology challengers. We help businesses
                elevate their value through custom software development, product
                design, QA and consultancy services.
              </p>

              <a href="/services" className="learn-more-btn">
                <span className="arrow-icon">→</span> LEARN MORE
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Background Decorative Particle/Dot Pattern */}
      <div className="particle-pattern-left" aria-hidden="true"></div>
      <div className="particle-pattern-right" aria-hidden="true"></div>
    </section>
  );
};

export default WhatWeDo;

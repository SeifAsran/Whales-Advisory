import React from 'react';
import './CTABanner.css';
import { useNavigate } from 'react-router-dom';
import ctaBgImage from '../Assets/Image/CTA section.webp';

const CTABanner = () => {
  const navigate = useNavigate();

  const handleGetInTouch = () => {
    navigate('/contact');
  };

  console.log('CTA Background Image:', ctaBgImage);

  return (
    <section className="cta-wrapper">
      <div className="container">
        <div className="cta-glass-pill" style={{ backgroundImage: `url("${ctaBgImage}")` }}>
          <div className="cta-content">
            <h2 className="cta-heading">We Carry More Than Just Legal Expertise</h2>
            <p className="cta-subheading">We provide uncompromising dedication and absolute loyalty to your business interests.</p>
            <button className="cta-button" onClick={handleGetInTouch}>
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;

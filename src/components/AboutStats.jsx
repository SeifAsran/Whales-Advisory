import React, { useEffect, useRef, useState } from 'react';
import './AboutStats.css';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';

const Counter = ({ to, duration = 2 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = rounded.on('change', (v) => setDisplay(v));
    return () => unsubscribe();
  }, [rounded]);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration, ease: 'easeOut' });
      return () => controls.stop();
    }
  }, [isInView, count, to, duration]);

  return (
    <span ref={ref}>{display}</span>
  );
};

const AboutStats = () => {
  const stats = [
    { value: 329, suffix: '+', label: 'ACTIVE CLIENTS' },
    { value: 849, suffix: '+', label: 'PROJECTS DONE' },
    { value: 24, suffix: '+', label: 'TEAM ADVISORS' },
    { value: 9,  suffix: '+', label: 'GLORIOUS YEARS' }
  ];

  return (
    <section className="about-stats-container">
      {/* Top Gradient Banner */}
      <div className="stats-gradient-banner">
        <div className="container d-flex justify-content-around align-items-center h-100 flex-wrap">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item text-center">
              <h2 className="stat-value">
                <Counter to={stat.value} /> {stat.suffix}
              </h2>
              <p className="stat-label">
                <span className="dot"></span> {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Overlapping Advisory/Digital cards */}
      <div className="stats-cards-wrapper">
        <div className="container">
          <div className="stats-cards-row">
            <div className="stats-card stats-card-digital">
              <h3 className="stats-card-title">Digital Platform Services</h3>
              <p className="stats-card-text">
                Building scalable, high-performance digital ecosystems and B2B solutions.
              </p>
            </div>

            <div className="stats-card stats-card-advisory">
              <h3 className="stats-card-title">Corporate Advisory</h3>
              <p className="stats-card-text">
                Strategic legal and business guidance for market leaders and emerging startups.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStats;

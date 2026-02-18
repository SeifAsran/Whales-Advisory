import React from 'react';
import './FeaturesSection.css';
import { Scale, Briefcase, Handshake, ShieldCheck } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      id: '01',
      title: 'Regulatory Strategy',
      icon: Scale,
      desc: 'We align your litigation posture with broader business objectives to minimise risk and disruption.',
    },
    {
      id: '02',
      title: 'Corporate Advisory',
      icon: Briefcase,
      desc: 'Partnering with in‑house teams on incorporations, restructurings, and cross‑border transactions.',
    },
    {
      id: '03',
      title: 'Deal Execution',
      icon: Handshake,
      desc: 'From term sheets to closing, we manage the legal workstream on complex M&A and financing deals.',
    },
    {
      id: '04',
      title: 'Compliance & IP',
      icon: ShieldCheck,
      desc: 'Designing compliance programs and protecting your trademarks, copyrights and trade secrets.',
    },
  ];

  return (
    <section className="features-wrapper">
      <div className="container">
        <div className="text-center mb-5">
          <p className="features-subtitle">WHY CHOOSE US</p>
          <h2 className="features-title">Design the Concept<br />of Your Business Idea Now</h2>
        </div>

        <div className="row g-4">
          {features.map((item) => (
            <div key={item.id} className="col-md-3">
              <div className="feature-card">
                <item.icon
                  size={32}
                  strokeWidth={1.5}
                  color="#6EACDA"
                  className="card-icon-legal"
                />
                <h4 className="card-title">{item.title}</h4>
                <p className="card-text">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats / Why choose us cards */}
        <div className="features-stats-row">
          <div className="features-stat-col">
            <div className="stat-box box-left">
              <div className="stat-content">
                <h5 className="stat-label">Digital Platform Services</h5>
                <p className="stat-desc">
                  Building scalable, high-performance digital ecosystems and B2B solutions.
                </p>
              </div>
              <div className="stat-overlay-blue"></div>
            </div>
          </div>
          <div className="features-stat-col">
            <div className="stat-box box-right">
              <div className="stat-content">
                <h5 className="stat-label">Corporate Advisory</h5>
                <p className="stat-desc">
                  Strategic legal and business guidance for market leaders and emerging startups.
                </p>
              </div>
              <div className="stat-overlay-purple"></div>
            </div>
          </div>

          <div className="features-stat-col">
            <div className="stat-box box-right">
              <div className="stat-content">
                <h5 className="stat-label">International &amp; Regional Firms</h5>
                <p className="stat-desc">
                  Acting as local counsel and strategic partners to leading firms across key jurisdictions.
                </p>
              </div>
              <div className="stat-overlay-purple"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

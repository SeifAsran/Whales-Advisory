import React from 'react';
import { motion } from 'framer-motion';
import './ServicesSection.css';
import { Scale, Briefcase, Handshake, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const services = [
  {
    id: 'company-formation',
    title: 'Company Formation and Licensing',
    summary: 'Guiding you through GAFI, entity selection, and all licensing formalities.',
    icon: Briefcase,
  },
  {
    id: 'mergers-acquisitions',
    title: 'Mergers and Acquisitions (M&A)',
    summary: 'Structuring, drafting and closing complex M&A transactions and joint ventures.',
    icon: Handshake,
  },
  {
    id: 'capital-markets-finance',
    title: 'Capital Markets and Finance',
    summary: 'Advising on IPOs, financings and venture capital structures tailored to your growth.',
    icon: Scale,
  },
  {
    id: 'operational-commercial',
    title: 'Operational & Commercial Support',
    summary: 'Providing long‑term support on contracts, employment and intellectual property matters.',
    icon: Briefcase,
  },
  {
    id: 'dispute-resolution',
    title: 'Dispute Resolution',
    summary: 'Representing you in litigation and arbitration to safeguard your commercial interests.',
    icon: ShieldCheck,
  },
  {
    id: 'esop-governance',
    title: 'ESOP & Employee Governance',
    summary: 'Designing ESOPs and governance frameworks that align talent with shareholder value.',
    icon: Handshake,
  },
];

const ServicesSection = () => {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/services#${id}`);
  };

  return (
    <motion.section
      className="services-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="container">
        <div className="services-header d-flex justify-content-between align-items-end mb-5">
          <div className="header-text">
            <p className="services-tag">OUR SERVICE</p>
            <h2 className="services-main-title">Strategic Services for Modern Businesses</h2>
          </div>
          <button className="btn-all-services" onClick={() => navigate('/services')}>
            ALL SERVICES
          </button>
        </div>

        <div className="row g-5">
          {services.map((service, index) => (
            <div key={index} className="col-md-4">
              <button
                type="button"
                className="service-card"
                onClick={() => handleClick(service.id)}
              >
                <div className="service-icon-wrapper">
                  <service.icon size={40} strokeWidth={1.5} className="service-card-icon" />
                </div>
                <h3 className="service-item-title">{service.title}</h3>
                <p className="service-item-desc">{service.summary}</p>
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ServicesSection;

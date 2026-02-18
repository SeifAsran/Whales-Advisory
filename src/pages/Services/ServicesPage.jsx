import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ServicesPage.css';
// Import pillar images
import CorporateAdvisoryImg from '../../Assets/Image/Corporate Advisory_0.webp';
import DigitalPlatformImg from '../../Assets/Image/Digital Platform.webp';
import InternationalFirmsImg from '../../Assets/Image/International and Regional Firms.webp';
// Import sub-service images
import CompaniesEstablishmentImg from '../../Assets/Image/Companies establishment_0.webp';
import CorporateRestructuringImg from '../../Assets/Image/Corporate change and Ownership structure_2.webp';
import ComplianceRegulatoryImg from '../../Assets/Image/Compliance and Regulatory_1.webp';
import EmploymentImg from '../../Assets/Image/Employment_6.webp';
import RealEstateImg from '../../Assets/Image/Real Estate_12.webp';
import PlatformsLicensingImg from '../../Assets/Image/Platforms Licensing and Compliance_11.webp';
import DataPrivacyImg from '../../Assets/Image/Data Protection & Privacy_3.webp';
import FintechImg from '../../Assets/Image/Fintech_7.webp';
import IntellectualPropertyImg from '../../Assets/Image/Intellectual Property _10.webp';
import DraftingReviewImg from '../../Assets/Image/Drafting & Review_4.webp';
import DueDiligenceImg from '../../Assets/Image/Due Diligence_5.webp';
import TranslationImg from '../../Assets/Image/Translation_13.webp';

// Map pillar names to images
const pillarImageMap = {
  'Corporate Advisory': CorporateAdvisoryImg,
  'Digital Platform': DigitalPlatformImg,
  'International and Regional Firms': InternationalFirmsImg,
};

// Map sub-service labels to images
const subserviceImageMap = {
  'Companies Establishment': CompaniesEstablishmentImg,
  'Corporate Restructuring': CorporateRestructuringImg,
  'Compliance and Regulatory': ComplianceRegulatoryImg,
  'Employment': EmploymentImg,
  'Real Estate': RealEstateImg,
  'Platforms Licensing and Compliance': PlatformsLicensingImg,
  'Data Protection & Privacy': DataPrivacyImg,
  'Fintech': FintechImg,
  'Intellectual Property (IP)': IntellectualPropertyImg,
  'Drafting & Review': DraftingReviewImg,
  'Due Diligence': DueDiligenceImg,
  'Translation': TranslationImg,
};

const pillars = [
  {
    id: 'corporate',
    name: 'Corporate Advisory',
    subservices: [
      {
        id: 'companies-establishment',
        label: 'Companies Establishment',
        description:
          'We support businesses in establishing a solid legal and operational foundation in Egypt. We manage incorporation of limited liability and joint-stock companies, handle documentation and approvals, and represent clients before governmental authorities. We also provide ongoing corporate advisory for day-to-day matters, restructuring, commercial contracts, and strategic transactions.',
      },
      {
        id: 'corporate-restructuring',
        label: 'Corporate Restructuring',
        description:
          'We assist businesses through key corporate changes: legal form changes, share capital adjustments, and ownership restructuring. We support share transfers, entry and exit of shareholders, and amendments to shareholder arrangements. We handle documentation, approvals, and regulatory filings so changes are properly structured and legally effective.',
      },
      {
        id: 'compliance-regulatory',
        label: 'Compliance and Regulatory',
        description:
          'We advise on compliance and regulatory matters and design tailored compliance programs covering anti-money laundering, anti-bribery, environmental and health and safety regulations. We support early risk mitigation, corporate governance, and representation before governmental authorities. We also provide regulatory updates so clients stay current as requirements evolve.',
      },
      {
        id: 'employment',
        label: 'Employment',
        description:
          'We advise on employment and labor law: employment contracts (definite and indefinite term), internal and disciplinary policies, social insurance, pensions, termination, and work permits for foreign employees. We help clients stay compliant with employment legislation and build positive, well-structured workplace environments.',
      },
      {
        id: 'real-estate',
        label: 'Real Estate',
        description:
          'We advise on real estate transactions with a flexible approach throughout the development lifecycle. Our services include land acquisition strategies, construction and development agreements, and structuring property sales. We deliver clear, commercially driven advice for local and international developers.',
      },
    ],
  },
  {
    id: 'digital',
    name: 'Digital Platform',
    subservices: [
      {
        id: 'platforms-licensing',
        label: 'Platforms Licensing and Compliance',
        description:
          'We support media platforms, websites, and digital applications with licensing and regulatory compliance in Egypt. We assist through the licensing process and provide ongoing advisory on digital content and media compliance, helping clients reduce regulatory risk and grow sustainably.',
      },
      {
        id: 'data-privacy',
        label: 'Data Protection & Privacy',
        description:
          'We combine legal expertise with practical understanding of technology to help clients navigate data protection and privacy requirements. We support implementation of data protection frameworks that align with operations while managing regulatory and commercial risks and building trust with stakeholders.',
      },
      {
        id: 'fintech',
        label: 'Fintech',
        description:
          'We advise start-ups, financial institutions, technology providers, and investors in the Fintech sector. We help clients address regulatory challenges, structure operations, and seize opportunities in this rapidly evolving sector.',
      },
      {
        id: 'intellectual-property',
        label: 'Intellectual Property (IP)',
        description:
          'We provide IP services to protect and maximize the value of intangible assets. Our services include trademark searches and registration, copyright protection and licensing, trade secret and confidentiality strategies, and drafting licensing and technology transfer agreements.',
      },
    ],
  },
  {
    id: 'international',
    name: 'International and Regional Firms',
    subservices: [
      {
        id: 'drafting-review',
        label: 'Drafting & Review',
        description:
          'We draft, review, and localize contracts and legal documents for compliance with local laws and alignment with commercial objectives. Our focus is clarity, risk mitigation, and practical enforceability.',
      },
      {
        id: 'due-diligence',
        label: 'Due Diligence',
        description:
          'We support international and regional firms with comprehensive due diligence: tailored scope, early identification of legal and regulatory risks, and practical solutions. We manage processes with regular updates and timely delivery to support informed decision-making.',
      },
      {
        id: 'translation',
        label: 'Translation',
        description:
          'We provide precise legal translation between Arabic and English for contracts, agreements, reports, and other legal documents. We also support international and regional firms with additional legal or corporate tasks as a trusted extension of their teams.',
      },
    ],
  },
];

const ServicesPage = () => {
  const [activePillar, setActivePillar] = useState(pillars[0]);
  const [activeSubservice, setActiveSubservice] = useState(pillars[0].subservices[0]);

  // Get hero background image based on active pillar
  const heroBackgroundImage = useMemo(() => {
    const img = pillarImageMap[activePillar.name];
    if (img) {
      console.log('Hero background image:', img, 'for pillar:', activePillar.name);
    }
    return img || null;
  }, [activePillar.name]);

  // Get sub-service image based on active sub-service
  const subserviceImage = useMemo(
    () => subserviceImageMap[activeSubservice.label] || null,
    [activeSubservice.label]
  );

  const handlePillarChange = (pillar) => {
    setActivePillar(pillar);
    setActiveSubservice(pillar.subservices[0]);
  };

  const handleSubserviceClick = (subservice) => {
    setActiveSubservice(subservice);
  };

  return (
    <div className="services-page">
      {/* Hero with dynamic full-bleed background */}
      <section className="services-hero">
        <AnimatePresence mode="wait">
          {heroBackgroundImage && (
            <motion.div
              key={activePillar.id}
              className="services-hero-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                backgroundImage: `url("${heroBackgroundImage}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            />
          )}
        </AnimatePresence>
        <div className="container">
          <motion.div
            className="services-hero-inner"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h1 className="services-hero-title">Our Practice Areas</h1>
            <p className="services-hero-subtitle">
              A curated suite of corporate and commercial services designed for ambitious businesses,
              investors and founders operating in Egypt and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Practice Areas */}
      <motion.section
        className="practice-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container">
          <div className="practice-layout">
            {/* Left: Sub-service Image Switcher */}
            <div className="practice-image-pane">
              <AnimatePresence mode="wait">
                {subserviceImage && (
                  <motion.img
                    key={activeSubservice.id}
                    src={subserviceImage}
                    alt={activeSubservice.label}
                    className="practice-image"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Right: Pillars & sub-services */}
            <div className="practice-content" id={`pillar-${activePillar.id}`}>
              <p className="practice-tag">PRACTICE AREAS</p>
              <h2 className="practice-title">{activePillar.name}</h2>

              <div className="practice-pillars">
                {pillars.map((pillar) => (
                  <button
                    key={pillar.id}
                    type="button"
                    className={`practice-pillar-chip ${
                      pillar.id === activePillar.id ? 'active' : ''
                    }`}
                    onClick={() => handlePillarChange(pillar)}
                  >
                    {pillar.name}
                  </button>
                ))}
              </div>

              <div className="practice-subservices">
                {activePillar.subservices.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    className={`subservice-item ${
                      sub.id === activeSubservice.id ? 'active' : ''
                    }`}
                    onClick={() => handleSubserviceClick(sub)}
                  >
                    <span className="subservice-label">{sub.label}</span>
                    {sub.id === activeSubservice.id && (
                      <span className="subservice-arrow">→</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="practice-detail-pill">
                <div className="practice-detail-text">
                  <h3 className="practice-detail-title">{activeSubservice.label}</h3>
                  <p className="practice-detail-body">
                    {activeSubservice.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default ServicesPage;

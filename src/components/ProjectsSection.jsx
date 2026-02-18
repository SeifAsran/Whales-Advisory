import React, { useState } from 'react';
import './ProjectsSection.css';
import { motion } from 'framer-motion';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Cross‑Border Acquisition',
      category: 'M&A / CORPORATE',
      image:
        'https://images.unsplash.com/photo-1501961014813-38d1c0e779cf?q=80&w=900&auto=format&fit=crop', // skyscrapers
    },
    {
      title: 'Regulatory Compliance Program',
      category: 'COMPLIANCE / GOVERNANCE',
      image:
        'https://images.unsplash.com/photo-1521540216272-a50305cd4421?q=80&w=900&auto=format&fit=crop', // glass facade
    },
    {
      title: 'Infrastructure Financing',
      category: 'FINANCE / PROJECTS',
      image:
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=900&auto=format&fit=crop', // bridge / architecture
    },
    {
      title: 'Capital Markets Advisory',
      category: 'SECURITIES / CAPITAL MARKETS',
      image:
        'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=900&auto=format&fit=crop', // trading floor / skyline
    },
    {
      title: 'Data Privacy Framework',
      category: 'PRIVACY / DATA PROTECTION',
      image:
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=900&auto=format&fit=crop', // meeting room
    },
    {
      title: 'Real Estate Portfolio',
      category: 'REAL ESTATE / INVESTMENT',
      image:
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=900&auto=format&fit=crop', // modern buildings
    },
    {
      title: 'Debt Restructuring',
      category: 'RESTRUCTURING / INSOLVENCY',
      image:
        'https://images.unsplash.com/photo-1523287562758-66c7fc58967a?q=80&w=900&auto=format&fit=crop', // city at dusk
    },
    {
      title: 'Public‑Private Partnership',
      category: 'PPP / INFRASTRUCTURE',
      image:
        'https://images.unsplash.com/photo-1517821099601-1642ecb3a57e?q=80&w=900&auto=format&fit=crop', // bridge / city
    },
    {
      title: 'International Arbitration',
      category: 'ARBITRATION / DISPUTE RESOLUTION',
      image:
        'https://images.unsplash.com/photo-1518704613850-dce29bfb9d72?q=80&w=900&auto=format&fit=crop', // conference / pillars
    },
  ];

  const ITEMS_PER_PAGE = 3;
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const [page, setPage] = useState(0);

  const goToPage = (nextPage) => {
    const clamped = (nextPage + totalPages) % totalPages;
    setPage(clamped);
  };

  const handlePrev = () => goToPage(page - 1);
  const handleNext = () => goToPage(page + 1);

  const startIndex = page * ITEMS_PER_PAGE;
  const visibleProjects = projects.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <motion.section
      className="projects-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="container-fluid px-5">
        <div className="projects-header d-flex justify-content-between align-items-start mb-5">
          <div className="header-text">
            <p className="projects-tag">LATEST CASE STUDIES</p>
            <h2 className="projects-main-title">Introduce Our Projects</h2>
          </div>
          <p className="projects-intro-text">
            Software development outsourcing is just a tool to achieve business goals. But there is no way<br />
            to get worthwhile results without cooperation and trust between a client company.
          </p>
        </div>

        <div className="projects-slider-row">
          <button
            type="button"
            className="projects-arrow projects-arrow-left"
            onClick={handlePrev}
            aria-label="Previous projects"
          >
            ←
          </button>

          <div className="row g-4 flex-grow-1 project-row">
            {visibleProjects.map((project, index) => (
              <div key={startIndex + index} className="col-md-4">
                <div className="project-card">
                  <div className="project-image-container">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-img corporate-img-filter"
                    />
                  </div>
                  <div className="project-info-box">
                    <div className="info-text">
                      <h4 className="project-title">{project.title}</h4>
                      <p className="project-category">{project.category}</p>
                    </div>
                    <div className="project-arrow">→</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="projects-arrow projects-arrow-right"
            onClick={handleNext}
            aria-label="Next projects"
          >
            →
          </button>
        </div>

        {/* Three-page dot navigation */}
        <div className="projects-dots mt-5">
          {Array.from({ length: totalPages }).map((_, index) => (
            <span
              key={index}
              className={`dot ${index === page ? 'active' : ''}`}
              onClick={() => goToPage(index)}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ProjectsSection;

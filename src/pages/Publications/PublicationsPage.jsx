import React from 'react';
import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero';
import './PublicationsPage.css';
import publicationsHeroImg from '../../Assets/Image/Publications.webp';

const PublicationsPage = () => {
  const publications = [
    {
      id: 1,
      title: 'Egyptian Capital Markets: Regulatory Updates 2026',
      category: 'CAPITAL MARKETS',
      date: '15 Jan 2026',
      summary: 'An in-depth analysis of recent regulatory changes affecting capital markets in Egypt and their implications for investors.',
    },
    {
      id: 2,
      title: 'M&A Transactions: Due Diligence Best Practices',
      category: 'M&A',
      date: '8 Jan 2026',
      summary: 'Key considerations and best practices for conducting thorough due diligence in cross-border M&A transactions.',
    },
    {
      id: 3,
      title: 'Data Protection Compliance: GDPR and Local Regulations',
      category: 'PRIVACY',
      date: '2 Jan 2026',
      summary: 'Understanding the intersection of GDPR requirements with Egyptian data protection laws and compliance strategies.',
    },
    {
      id: 4,
      title: 'Fintech Licensing in Egypt: A Practical Guide',
      category: 'FINTECH',
      date: '28 Dec 2025',
      summary: 'Comprehensive guide to navigating the fintech licensing process in Egypt, including regulatory requirements and timelines.',
    },
    {
      id: 5,
      title: 'Real Estate Investment Structures in Free Zones',
      category: 'REAL ESTATE',
      date: '20 Dec 2025',
      summary: 'Exploring optimal investment structures for real estate projects within Egyptian free zones and tax implications.',
    },
    {
      id: 6,
      title: 'Employment Law Updates: Remote Work Compliance',
      category: 'EMPLOYMENT',
      date: '12 Dec 2025',
      summary: 'Recent updates to Egyptian employment law regarding remote work arrangements and compliance requirements.',
    },
  ];

  return (
    <div className="publications-page">
      <PageHero title="Publications" imagePath={publicationsHeroImg} />
      
      <motion.section
        className="publications-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container">
          <div className="publications-grid">
            {publications.map((pub) => (
              <article key={pub.id} className="publication-card">
                <div className="publication-card-header">
                  <span className="publication-category">{pub.category}</span>
                  <span className="publication-date">{pub.date}</span>
                </div>
                <h3 className="publication-title">{pub.title}</h3>
                <p className="publication-summary">{pub.summary}</p>
                <a href="#" className="publication-link">Read More →</a>
              </article>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default PublicationsPage;

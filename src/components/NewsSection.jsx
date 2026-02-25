import React, { useState, useEffect } from 'react';
import './NewsSection.css';
import { motion, AnimatePresence } from 'framer-motion';

const getNewsImage = (n) => `https://picsum.photos/seed/legal${n}/800/600`;

const FALLBACK_IMAGE = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"%3E%3Crect fill="%23010727" width="800" height="600"/%3E%3Ctext fill="%23fff" font-family="sans-serif" font-size="18" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle"%3EImage%3C/text%3E%3C/svg%3E';

const NewsSection = () => {
  const [cardsPerPage, setCardsPerPage] = useState(
    typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches ? 2 : 3
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const handleChange = (e) => setCardsPerPage(e.matches ? 2 : 3);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const newsItems = [
    { id: 1, title: 'New Regulatory Framework for Digital Assets', date: '15 Jan 2026', category: 'REGULATION', image: getNewsImage(1) },
    { id: 2, title: 'Whales Advisory Expands Corporate Practice', date: '8 Jan 2026', category: 'FIRM NEWS', image: getNewsImage(2) },
    { id: 3, title: 'Egyptian Capital Markets: 2026 Outlook', date: '2 Jan 2026', category: 'INSIGHTS', image: getNewsImage(3) },
    { id: 4, title: 'M&A Trends in the Middle East', date: '28 Dec 2025', category: 'M&A', image: getNewsImage(4) },
    { id: 5, title: 'Data Protection Compliance: Key Updates', date: '20 Dec 2025', category: 'PRIVACY', image: getNewsImage(5) },
    { id: 6, title: 'Real Estate Investment in Free Zones', date: '12 Dec 2025', category: 'REAL ESTATE', image: getNewsImage(6) },
    { id: 7, title: 'Fintech Licensing: Practical Guide', date: '5 Dec 2025', category: 'FINTECH', image: getNewsImage(7) },
    { id: 8, title: 'International Arbitration in the Region', date: '1 Dec 2025', category: 'ARBITRATION', image: getNewsImage(8) },
    { id: 9, title: 'Employment Law Updates for 2026', date: '24 Nov 2025', category: 'EMPLOYMENT', image: getNewsImage(9) },
  ];

  const totalPages = Math.ceil(newsItems.length / cardsPerPage);
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (pageIndex >= totalPages && totalPages > 0) {
      setPageIndex(totalPages - 1);
    }
  }, [totalPages, cardsPerPage]);

  const handleDotClick = (index) => {
    if (index === pageIndex) return;
    setDirection(index > pageIndex ? 1 : -1);
    setPageIndex(index);
  };

  const visibleCards = newsItems.slice(
    pageIndex * cardsPerPage,
    pageIndex * cardsPerPage + cardsPerPage
  );

  const slideVariants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 120 : -120 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -120 : 120 }),
  };
  const transition = { duration: 0.5, ease: 'easeInOut' };

  return (
    <motion.section
      className="news-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="container">
        <div className="news-header news-header-row mb-5">
          <h2 className="news-main-title">News & Insights</h2>
          <p className="news-intro-text">
            Stay informed with the latest updates from Whales Advisory—regulatory changes,
            firm news, and insights for businesses and investors.
          </p>
        </div>

        {/* News Slider - 2 cards per page on mobile (5 pages), 3 on desktop, swipe via dots */}
        <div className="news-slider-container">
          <div className="news-slider-track">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={pageIndex}
                className="news-cards-row"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={transition}
              >
                {visibleCards.map((item) => (
                  <article key={item.id} className="news-card">
                    <div className="news-image-container">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="news-img"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = FALLBACK_IMAGE;
                        }}
                      />
                    </div>
                    <div className="news-info-box">
                      <div className="info-text">
                        <p className="news-date">{item.date}</p>
                        <h4 className="news-title">{item.title}</h4>
                        <p className="news-category">{item.category}</p>
                      </div>
                      <div className="news-arrow-icon">→</div>
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pagination Dots - 5 pages on mobile (2 cards/page), 3 on desktop (3 cards/page) */}
        <div className="news-dots">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              type="button"
              className={`news-dot ${index === pageIndex ? 'active' : ''}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default NewsSection;

import React from 'react';
import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero';
import './NewsPage.css';
import newsHeroImg from '../../Assets/Image/News.webp';

// Dummy images - can be easily replaced with .webp files later
const NEWS_GALLERY_IMAGES = {
  image1: 'https://picsum.photos/seed/news1/800/600',
  image2: 'https://picsum.photos/seed/news2/800/600',
  image3: 'https://picsum.photos/seed/news3/800/600',
  image4: 'https://picsum.photos/seed/news4/800/600',
  image5: 'https://picsum.photos/seed/news5/800/600',
  image6: 'https://picsum.photos/seed/news6/800/600',
  // Future: Replace with:
  // image1: require('../../Assets/Image/News.webp'),
  // image2: require('../../Assets/Image/News2.webp'),
  // etc.
};

const NewsPage = () => {
  const newsItems = [
    {
      id: 1,
      date: '15 Jan 2026',
      title: 'Whales Advisory Expands Corporate Practice Team',
      summary: 'We are pleased to announce the addition of three senior associates to our Corporate Advisory practice, strengthening our capabilities in M&A and capital markets transactions.',
      image: NEWS_GALLERY_IMAGES.image1,
    },
    {
      id: 2,
      date: '8 Jan 2026',
      title: 'New Office Location in New Cairo',
      summary: 'Whales Advisory has opened a new office at 29 N Teseen, New Cairo 1, expanding our presence to better serve clients in the greater Cairo area.',
      image: NEWS_GALLERY_IMAGES.image2,
    },
    {
      id: 3,
      date: '2 Jan 2026',
      title: 'Partnership with International Law Firm',
      summary: 'We are excited to announce a strategic partnership with a leading international law firm, enabling us to provide enhanced cross-border legal services.',
      image: NEWS_GALLERY_IMAGES.image3,
    },
    {
      id: 4,
      date: '28 Dec 2025',
      title: 'Recognition in Legal 500 Middle East',
      summary: 'Whales Advisory has been recognized in the Legal 500 Middle East rankings for excellence in Corporate and M&A practice areas.',
      image: NEWS_GALLERY_IMAGES.image4,
    },
    {
      id: 5,
      date: '20 Dec 2025',
      title: 'Launch of Digital Platform Services Division',
      summary: 'We have launched a dedicated Digital Platform Services division to address the growing need for tech-focused legal advisory services.',
      image: NEWS_GALLERY_IMAGES.image5,
    },
    {
      id: 6,
      date: '12 Dec 2025',
      title: 'Seminar on Egyptian Competition Law',
      summary: 'Our team conducted a comprehensive seminar on recent developments in Egyptian competition law, attended by over 100 legal professionals.',
      image: NEWS_GALLERY_IMAGES.image6,
    },
  ];

  return (
    <div className="news-page">
      <PageHero title="News" imagePath={newsHeroImg} />
      
      <motion.section
        className="news-gallery-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container">
          <div className="news-gallery-grid">
            {newsItems.map((item) => (
              <article key={item.id} className="news-gallery-card">
                <div className="news-gallery-image-container">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="news-gallery-image"
                  />
                </div>
                <div className="news-gallery-content">
                  <p className="news-gallery-date">{item.date}</p>
                  <h3 className="news-gallery-title">{item.title}</h3>
                  <p className="news-gallery-summary">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default NewsPage;

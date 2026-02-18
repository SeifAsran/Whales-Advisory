import React from 'react';
import { motion } from 'framer-motion';
import './HeroSection.css';
import bannerImg from '../Assets/Image/heroseciton.webp';

// Reusable Playfair Display typewriter text
const TypewriterText = ({
  text,
  as: Tag = 'span',
  className = '',
  startDelay = 0,
  step = 0.05,
}) => {
  const Container = motion(Tag);

  return (
    <Container
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: startDelay,
            staggerChildren: step,
          },
        },
      }}
    >
      {text.split('').map((ch, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: { opacity: 0, y: 2 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </Container>
  );
};

const HeroSection = () => {
  return (
    <motion.div
      className="hero-wrapper"
      style={{
        backgroundImage: `url(${bannerImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <header className="hero-content">
        <div className="hero-overlay"></div>
        <div className="container text-left">
          {/* Typewriter subtitle */}
          <TypewriterText
            as="p"
            className="subtitle"
            text="Distinguished Professional Services"
            startDelay={0.2}
            step={0.04}
          />

          {/* Typewriter main headline, line by line */}
          <h1 className="main-title">
            <TypewriterText
              text="NAVIGATING COMPLEXITY"
              startDelay={0.8}
              step={0.06}
            />
            <br />
            <TypewriterText
              text="WITH CONFIDENCE"
              startDelay={1.4}
              step={0.06}
            />
          </h1>

          <p className="description">
            Whales Advisory simplifies complex legal and regulatory frameworks to guide start-ups, SMEs, and large corporates through the Egyptian market. Leveraging deep local expertise and strong governmental relationships, we enable businesses to establish, operate, and expand with efficiency and absolute loyalty to their interests.
          </p>
        </div>

        {/* Geometric Accents */}
        <div className="geometric-bg">
          <div className="triangle-purple"></div>
          <div className="triangle-blue"></div>
        </div>
      </header>
    </motion.div>
  );
};

export default HeroSection;

import React from 'react';
import './TechnologyIndex.css';

const TechnologyIndex = () => {
  const techs = [
    { name: "WEB", icon: "💻" },
    { name: "ANDROID", icon: "🤖" },
    { name: "IOS", icon: "🍎" },
    { name: "IOT", icon: "🌐" },
    { name: "WEARABLES", icon: "⌚" },
    { name: "TV", icon: "📺" }
  ];

  return (
    <section className="tech-index-wrapper">
      <div className="tech-overlay"></div>
      <div className="container position-relative">
        <div className="text-center mb-5">
          <p className="tech-subtitle">TECHNOLOGY INDEX</p>
          <h2 className="tech-main-title">We Deliver Solution with<br />the Goal of Trusting Relationships</h2>
        </div>

        <div className="tech-grid">
          {techs.map((tech, index) => (
            <div key={index} className="tech-box">
              <div className="tech-icon">{tech.icon}</div>
              <span className="tech-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologyIndex;

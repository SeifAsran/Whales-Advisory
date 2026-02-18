import React from 'react';
import './Technology.css';

const Technology = () => {
  const techs = [
    { name: "WEB", icon: "💻" },
    { name: "ANDROID", icon: "🤖" },
    { name: "IOS", icon: "🍎" },
    { name: "IOT", icon: "🌐" },
    { name: "WEARABLES", icon: "⌚" },
    { name: "TV", icon: "📺" }
  ];

  return (
    <section className="tech-section">
      <div className="tech-container">
        <p className="tech-label">TECHNOLOGY INDEX</p>
        <h2 className="tech-title">We Deliver Solution with the Goal of Trusting Relationships</h2>
        <div className="tech-grid">
          {techs.map((t, i) => (
            <div key={i} className="tech-card">
              <span className="tech-icon">{t.icon}</span>
              <span className="tech-name">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;

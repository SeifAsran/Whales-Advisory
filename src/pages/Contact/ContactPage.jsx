import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';
import PageHero from '../../components/PageHero';
import './ContactPage.css';
import contactHeroImg from '../../Assets/Image/Contact Us.webp';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="contact-page">
      <PageHero title="Contact Us" imagePath={contactHeroImg} />

      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="contact-layout">
          <section className="contact-form-section">
            <h2 className="contact-form-heading">Leave us your info</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-field">
                <input
                  type="text"
                  name="fullName"
                  id="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  aria-label="Full Name"
                />
              </div>
              <div className="contact-field">
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  aria-label="Email"
                />
              </div>
              <div className="contact-field">
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  aria-label="Subject"
                />
              </div>
              <div className="contact-field">
                <textarea
                  name="message"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows={5}
                  required
                  aria-label="Message"
                />
              </div>
              <button type="submit" className="contact-submit-btn">
                Submit
              </button>
            </form>
          </section>

          <aside className="contact-sidebar">
            <div className="contact-sidebar-block">
              <h3 className="contact-sidebar-title">
                <MapPin size={20} strokeWidth={1.5} className="contact-sidebar-icon" aria-hidden />
                Location
              </h3>
              <p className="contact-sidebar-text">
                Sheikh Zaid, Giza, Egypt
              </p>
            </div>
            <div className="contact-sidebar-block">
              <h3 className="contact-sidebar-title">
                <Mail size={20} strokeWidth={1.5} className="contact-sidebar-icon" aria-hidden />
                Email
              </h3>
              <a href="mailto:Info@WhalesAdvisory.com" className="contact-sidebar-link">
                Info@WhalesAdvisory.com
              </a>
            </div>
            <div className="contact-sidebar-block">
              <h3 className="contact-sidebar-title">
                <Phone size={20} strokeWidth={1.5} className="contact-sidebar-icon" aria-hidden />
                Phone
              </h3>
              <a href="tel:01000355950" className="contact-sidebar-link">
                01000355950
              </a>
            </div>
          </aside>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPage;

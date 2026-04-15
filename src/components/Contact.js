import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { useScrollAnimation } from '../utils/hooks';
import { portfolio } from '../utils/portfolio-data';
import './Contact.css';

const Contact = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 2000);
  };

  const contactInfo = [
    { icon: FiMail, label: 'Email', value: portfolio.email, href: `mailto:${portfolio.email}` },
    { icon: FiPhone, label: 'Phone', value: portfolio.phone, href: `tel:${portfolio.phone}` },
    { icon: FiMapPin, label: 'Location', value: portfolio.location, href: '#' }
  ];

  return (
    <section id="contact" className="contact section" ref={ref}>
      <div className="contact-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          Get In Touch
        </motion.h2>

        <p className="contact-subtitle">
          Whether you have a question, proposal, or just want to say hello, feel free to reach out!
        </p>

        <div className="contact-content">
          {/* CONTACT INFO */}
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3>Contact Information</h3>
            <div className="info-items">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={idx}
                    href={info.href}
                    className="info-item glass"
                    whileHover={{ x: 10 }}
                  >
                    <Icon size={24} className="icon" />
                    <div>
                      <p className="info-label">{info.label}</p>
                      <p className="info-value">{info.value}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            <div className="social-info">
              <h4>Follow Me</h4>
              <div className="social-links">
                <a href={portfolio.github} target="_blank" rel="noopener noreferrer" className="social-btn">GitHub</a>
                <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn">LinkedIn</a>
              </div>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.form 
            className="contact-form glass"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <motion.button
              type="submit"
              className="btn btn-primary form-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiSend size={18} />
              {isSubmitted ? 'Message Sent!' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

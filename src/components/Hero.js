import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import Tilt from 'react-parallax-tilt';
import './Hero.css';

const Hero = () => {
  const taglines = ["Building Scalable Systems", "Frontend Excellence", "Clean Code Enthusiast"];
  const [displayText, setDisplayText] = useState('');
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTagline = taglines[taglineIndex];
    const speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTagline.length) {
          setDisplayText(currentTagline.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % taglines.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, taglineIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section id="hero" className="hero section">
      <div className="hero-container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="hero-name" variants={itemVariants}>
            Mohith Sreenivas Policherla
          </motion.h1>

          <motion.h2 className="hero-title" variants={itemVariants}>
            Software Engineer
          </motion.h2>

          <motion.div className="typing-container" variants={itemVariants}>
            <p className="typing-text">
              {displayText}
              <span className="cursor">|</span>
            </p>
          </motion.div>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            Java Backend | Frontend Developer | Problem Solver
          </motion.p>

          <motion.div className="hero-buttons" variants={itemVariants}>
            <button className="btn btn-primary">
              <FiDownload size={18} />
              Download Resume
            </button>
            <button className="btn btn-secondary">
              View Projects
            </button>
          </motion.div>

          <motion.div className="social-links" variants={itemVariants}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FiGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FiLinkedin size={20} />
            </a>
            <a href="mailto:contact@example.com" className="social-link">
              <FiMail size={20} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.05} transitionSpeed={2000}>
            <div className="profile-card glass">
              <div className="profile-avatar">
                <div className="avatar-placeholder">MS</div>
              </div>
              <div className="profile-info">
                <h3>Mohith Sreenivas</h3>
                <p>Full Stack Developer</p>
                <div className="profile-stats">
                  <div className="stat">
                    <span className="stat-value">8+</span>
                    <span className="stat-label">Projects</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">15+</span>
                    <span className="stat-label">Skills</span>
                  </div>
                </div>
              </div>
            </div>
          </Tilt>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;

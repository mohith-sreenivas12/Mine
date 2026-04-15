import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../utils/hooks';
import { portfolio } from '../utils/portfolio-data';
import './Experience.css';

const Experience = () => {
  const [ref, isVisible] = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="experience" className="experience section" ref={ref}>
      <div className="experience-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          Experience & Training
        </motion.h2>

        <motion.div 
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {portfolio.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              className="timeline-item"
              variants={itemVariants}
            >
              <div className="timeline-marker">
                <span className="marker-icon">{exp.icon}</span>
              </div>
              
              <div className="timeline-content glass">
                <h3 className="exp-title">{exp.title}</h3>
                <p className="exp-company">{exp.company}</p>
                <p className="exp-duration">{exp.duration}</p>
                <p className="exp-description">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CERTIFICATIONS */}
        <motion.div 
          className="certifications-section"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="subsection-title">Certifications & Achievements</h3>
          <div className="certifications-grid">
            {portfolio.certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                className="cert-card glass"
                whileHover={{ scale: 1.05, rotateZ: 2 }}
              >
                <div className="cert-icon">{cert.icon}</div>
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

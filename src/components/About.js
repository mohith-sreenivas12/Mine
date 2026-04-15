import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../utils/hooks';
import AnimatedCounter from '../utils/AnimatedCounter';
import { portfolio } from '../utils/portfolio-data';
import './About.css';

const About = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="about-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>

        <motion.p 
          className="about-description"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {portfolio.about.description}
        </motion.p>

        <div className="about-stats">
          {portfolio.about.stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="stat-card glass"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <div className="stat-value">
                <AnimatedCounter target={stat.value} />
                {stat.label === "Years Experience" && "+"}
              </div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="about-highlights"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="highlight-item">
            <span className="highlight-icon">🚀</span>
            <div>
              <h4>Backend Expertise</h4>
              <p>Building scalable systems with Java, JDBC, and REST APIs</p>
            </div>
          </div>
          <div className="highlight-item">
            <span className="highlight-icon">⚛️</span>
            <div>
              <h4>Frontend Skills</h4>
              <p>Creating responsive UIs with React, HTML5, and CSS3</p>
            </div>
          </div>
          <div className="highlight-item">
            <span className="highlight-icon">💡</span>
            <div>
              <h4>Problem Solver</h4>
              <p>Strong foundation in DSA and competitive programming</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

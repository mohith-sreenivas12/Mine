import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../utils/hooks';
import { portfolio } from '../utils/portfolio-data';
import './Skills.css';

const Skills = () => {
  const [ref, isVisible] = useScrollAnimation();

  const skillsCategories = [
    { title: 'Programming', skills: portfolio.skills.programming },
    { title: 'Frontend', skills: portfolio.skills.frontend },
    { title: 'Backend', skills: portfolio.skills.backend },
    { title: 'Tools & Platforms', skills: portfolio.skills.tools }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="skills section" ref={ref}>
      <div className="skills-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          Skills & Expertise
        </motion.h2>

        <div className="skills-grid">
          {skillsCategories.map((category, idx) => (
            <motion.div
              key={idx}
              className="skill-category glass"
              variants={itemVariants}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    className="skill-badge"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <span>{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="dsa-section"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="dsa-title">Data Structures & Algorithms</h3>
          <div className="dsa-chips">
            {portfolio.skills.dsaTopics.map((topic, idx) => (
              <motion.span
                key={idx}
                className="dsa-chip"
                whileHover={{ scale: 1.1 }}
              >
                {topic}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

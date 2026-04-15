import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';
import { useScrollToTop } from '../utils/hooks';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollToTop = useScrollToTop();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        <div className="navbar-logo" onClick={scrollToTop}>
          <span className="logo-icon">{"</>"}</span>
          <span className="logo-text">Mohith</span>
        </div>

        <button className="menu-toggle" onClick={toggleMenu}>
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <motion.ul 
          className={`nav-links ${isOpen ? 'active' : ''}`}
          animate={isOpen ? { x: 0 } : { x: '100%' }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <li><a onClick={() => handleScroll('about')}>About</a></li>
          <li><a onClick={() => handleScroll('skills')}>Skills</a></li>
          <li><a onClick={() => handleScroll('projects')}>Projects</a></li>
          <li><a onClick={() => handleScroll('experience')}>Experience</a></li>
          <li><a onClick={() => handleScroll('contact')}>Contact</a></li>
          <li>
            <a href="#resume" className="nav-btn">
              <FiDownload size={18} />
              Resume
            </a>
          </li>
        </motion.ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;

import React from 'react';
import { motion } from 'framer-motion';
import './AboutHero.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="container about-hero-container">
        <motion.div 
          className="about-hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="about-hero-tag" variants={itemVariants}>OUR LEGACY</motion.span>
          <motion.h1 className="about-hero-title" variants={itemVariants}>
            Designing Excellence <br/> <span className="text-primary">Since 2013</span>
          </motion.h1>
          <motion.p className="about-hero-subtitle" variants={itemVariants}>
            Pioneers in modern interior design. We are a collective of visionaries and designers dedicated to reshaping residential and commercial spaces with elegance, functionality, and unparalleled artistic vision.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;

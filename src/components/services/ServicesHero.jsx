import React from 'react';
import { motion } from 'framer-motion';
import './ServicesHero.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

const ServicesHero = () => {
  return (
    <section className="services-hero">
      <div className="container services-hero-container">
        <motion.div 
          className="services-hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="services-hero-tag" variants={itemVariants}>OUR EXPERTISE</motion.span>
          <motion.h1 className="services-hero-title" variants={itemVariants}>
            Solutions For Every <br/> <span className="text-primary">Interior Challenge</span>
          </motion.h1>
          <motion.p className="services-hero-subtitle" variants={itemVariants}>
            From groundbreaking spatial planning to the finest interior finishes, we provide a comprehensive suite of services designed to deliver excellence at every scale.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesHero;

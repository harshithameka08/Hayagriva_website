import React from 'react';
import { motion } from 'framer-motion';
import './ProjectsHero.css';

const ProjectsHero = () => {
  return (
    <section 
      className="projects-hero" 
      style={{ backgroundImage: `linear-gradient(rgba(17, 24, 39, 0.4), rgba(17, 24, 39, 0.6)), url('/images/about_interior_2_1780385050253.png')` }}
    >
      <div className="container">
        <motion.div 
          className="projects-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Our <span className="text-primary">Portfolio</span></h1>
          <p>
            Explore our curated collection of interior design projects. From luxurious residential homes to inspiring commercial spaces, see how we transform visions into reality.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsHero;

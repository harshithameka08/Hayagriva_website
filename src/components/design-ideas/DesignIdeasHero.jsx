import React from 'react';
import { motion } from 'framer-motion';
import './DesignIdeasHero.css';

const DesignIdeasHero = () => {
  return (
    <section 
      className="design-ideas-hero"
      style={{ backgroundImage: `linear-gradient(rgba(17, 24, 39, 0.4), rgba(17, 24, 39, 0.6)), url('/images/about_interior_3_1780385064092.png')` }}
    >
      <div className="container">
        <motion.div 
          className="design-ideas-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Design <span className="text-primary">Inspiration</span></h1>
          <p>
            Discover endless possibilities for your space. Explore our collection of innovative design ideas, trending styles, and creative solutions to spark your next interior transformation.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default DesignIdeasHero;

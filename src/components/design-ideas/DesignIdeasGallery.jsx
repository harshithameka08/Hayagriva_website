import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { designIdeasData } from '../../data/designIdeasData';
import './DesignIdeasGallery.css';

const categories = ['All Ideas', 'Living Room', 'Kitchen', 'Bedroom', 'Office', 'Commercial'];

const DesignIdeasGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All Ideas');

  const filteredIdeas = activeCategory === 'All Ideas' 
    ? designIdeasData 
    : designIdeasData.filter(idea => idea.category === activeCategory);

  return (
    <section className="premium-gallery-section">
      <div className="container">
        
        <motion.div 
          className="section-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">DESIGN IDEAS</span>
          <h2 className="section-title">Find Your Inspiration</h2>
          <p className="section-subtitle mx-auto">Immerse yourself in our curated gallery of premium design concepts, elegant color palettes, and transformative spatial arrangements.</p>
        </motion.div>

        <motion.div 
          className="premium-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map(cat => (
            <button 
              key={cat}
              className={`premium-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="premium-grid">
          <AnimatePresence>
            {filteredIdeas.map(idea => (
              <motion.div 
                key={idea.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`premium-card size-${idea.size}`}
              >
                <Link to={`/design-ideas/${idea.id}`} className="premium-card-link">
                  <img src={idea.image} alt={idea.title} className="premium-image" />
                  <div className="premium-overlay">
                    <div className="premium-content">
                      <span className="premium-category">{idea.category}</span>
                      <h3 className="premium-title">{idea.title}</h3>
                      <div className="premium-tags">
                        {idea.tags.map(tag => (
                          <span key={tag} className="premium-tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <button className="premium-action-btn">
                      <ArrowUpRight size={20} />
                    </button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default DesignIdeasGallery;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Home, Grid, Lightbulb, Hammer, Building, Settings, Layout, Layers, Box, CheckCircle, Search, Compass, PencilRuler, Maximize, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/servicesData';
import './ServiceGrid.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const iconMap = {
  'full-home-interiors': Home,
  'modular-kitchen-designs': Grid,
  'living-room-interiors': Layout,
  'bedroom-interiors': Box,
  'wardrobes-storage': Layers,
  'space-planning': Maximize,
  '3d-visualization': Search,
  'false-ceiling-lighting': Lightbulb,
  'custom-furniture-design': Settings,
  'material-selection': CheckCircle,
  'renovation-remodeling': Hammer,
  'commercial-interiors': Building,
  'turnkey-interior-solutions': Compass,
  'consultation-planning': PencilRuler
};

const ServiceGrid = () => {
  const [showAll, setShowAll] = useState(false);
  const serviceKeys = Object.keys(servicesData);
  const visibleKeys = showAll ? serviceKeys : serviceKeys.slice(0, 3);

  return (
    <section className="service-grid-section">
      <div className="container">
        
        <motion.div 
          className="section-header text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.span className="section-tag" variants={itemVariants}>OUR EXPERTISE</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>End-To-End Solutions</motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={itemVariants}>
            From the first brick to the final interior detail, we provide end-to-end services that ensure quality and consistency.
          </motion.p>
        </motion.div>

        <motion.div 
          className="services-card-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <AnimatePresence>
            {visibleKeys.map((key) => {
              const service = servicesData[key];
              const IconComponent = iconMap[key] || Home;
              
              return (
                <motion.div
                  key={key}
                  className="service-grid-card"
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: 20, transition: { duration: 0.3 } }}
                >
                  <div className="service-grid-icon">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="service-grid-title">{service.title}</h3>
                  <p className="service-grid-desc">{service.tagline}</p>
                  <Link to={`/services/${key}`} className="service-grid-link">
                    View Details <ArrowRight size={14} />
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* View All / Show Less Button */}
        {serviceKeys.length > 3 && (
          <div className="service-grid-cta">
            <button className="btn-view-all" onClick={() => setShowAll(!showAll)}>
              {showAll ? (
                <><ChevronUp size={18} /> Show Less</>
              ) : (
                <><ChevronDown size={18} /> View All ({serviceKeys.length} Services)</>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default ServiceGrid;

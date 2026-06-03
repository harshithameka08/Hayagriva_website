import React from 'react';
import { motion } from 'framer-motion';
import { Home, Sparkles, ChefHat, Armchair, Bed, Archive, Layout, Layers, Eye, Lightbulb, PenTool, Palette, Wrench, Hammer, Building, Key, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ServiceCategories.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
};

const categories = [
  {
    title: 'Residential Interiors',
    icon: <Home size={24} />,
    description: 'Complete home transformation from concept to reality. We design living spaces that reflect your personality and lifestyle.',
    items: [
      { label: 'Full Home Interiors', tagline: 'End-to-end design solutions', to: '/services/full-home-interiors', icon: <Sparkles size={17} /> },
      { label: 'Modular Kitchen Designs', tagline: 'Efficiency meets elegance', to: '/services/modular-kitchen-designs', icon: <ChefHat size={17} /> },
      { label: 'Living Room Interiors', tagline: 'Captivating social spaces', to: '/services/living-room-interiors', icon: <Armchair size={17} /> },
      { label: 'Bedroom Interiors', tagline: 'Your personal sanctuary', to: '/services/bedroom-interiors', icon: <Bed size={17} /> },
      { label: 'Wardrobes & Storage', tagline: 'Intelligent organization', to: '/services/wardrobes-storage', icon: <Archive size={17} /> },
    ]
  },
  {
    title: 'Design Solutions',
    icon: <Layout size={24} />,
    description: 'From spatial planning to photorealistic visualization, our design expertise brings clarity to your vision.',
    items: [
      { label: 'Space Planning', tagline: 'Optimized layouts & flow', to: '/services/space-planning', icon: <Layers size={17} /> },
      { label: '3D Visualization', tagline: 'See it before it\'s built', to: '/services/3d-visualization', icon: <Eye size={17} /> },
      { label: 'False Ceiling & Lighting', tagline: 'Architectural drama', to: '/services/false-ceiling-lighting', icon: <Lightbulb size={17} /> },
      { label: 'Custom Furniture Design', tagline: 'Bespoke craftsmanship', to: '/services/custom-furniture-design', icon: <PenTool size={17} /> },
      { label: 'Material Selection', tagline: 'Premium textures & finishes', to: '/services/material-selection', icon: <Palette size={17} /> },
    ]
  },
  {
    title: 'Specialized Services',
    icon: <Wrench size={24} />,
    description: 'Comprehensive solutions for unique requirements — from renovations to full turnkey project delivery.',
    items: [
      { label: 'Renovation & Remodeling', tagline: 'Breathe new life into old spaces', to: '/services/renovation-remodeling', icon: <Hammer size={17} /> },
      { label: 'Commercial Interiors', tagline: 'Inspiring workspaces', to: '/services/commercial-interiors', icon: <Building size={17} /> },
      { label: 'Turnkey Interior Solutions', tagline: 'Concept to handover', to: '/services/turnkey-interior-solutions', icon: <Key size={17} /> },
      { label: 'Consultation & Planning', tagline: 'Expert guidance on demand', to: '/services/consultation-planning', icon: <MessageSquare size={17} /> },
    ]
  }
];

const ServiceCategories = () => {
  return (
    <section className="service-categories-section">
      <div className="container">
        <motion.div
          className="service-categories-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-tag">WHAT WE OFFER</span>
          <h2 className="service-categories-title">Our Service Categories</h2>
          <p className="service-categories-subtitle">
            Explore our comprehensive range of interior design and build services tailored to elevate every space.
          </p>
        </motion.div>

        <motion.div
          className="service-categories-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {categories.map((cat, idx) => (
            <motion.div key={idx} className="service-cat-card" variants={cardVariants}>
              <div className="service-cat-card-header">
                <div className="service-cat-header-icon">{cat.icon}</div>
                <h3 className="service-cat-card-title">{cat.title}</h3>
                <p className="service-cat-card-desc">{cat.description}</p>
              </div>

              <div className="service-cat-card-body">
                <ul className="service-cat-list">
                  {cat.items.map((item) => (
                    <motion.li key={item.to} variants={itemVariants}>
                      <Link to={item.to} className="service-cat-link">
                        <span className="service-cat-link-icon">{item.icon}</span>
                        <div className="service-cat-link-content">
                          <span className="service-cat-link-label">{item.label}</span>
                          <span className="service-cat-link-tagline">{item.tagline}</span>
                        </div>
                        <span className="service-cat-link-arrow">→</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="service-cat-card-footer">
                <span className="service-cat-count">{cat.items.length} Services</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceCategories;

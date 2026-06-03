import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Target, Shield, Clock } from 'lucide-react';
import { designIdeasData } from '../data/designIdeasData';
import CTA from '../components/CTA';
import './DesignIdeaDetailsPage.css';

const DesignIdeaDetailsPage = () => {
  const { ideaId } = useParams();
  const idea = designIdeasData.find(i => i.id === parseInt(ideaId));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [ideaId]);

  if (!idea) {
    return <Navigate to="/design-ideas" replace />;
  }

  return (
    <main className="idea-details-page">
      {/* Hero Section */}
      <section 
        className="idea-details-hero"
        style={{ backgroundImage: `linear-gradient(rgba(17, 24, 39, 0.4), rgba(17, 24, 39, 0.8)), url(${idea.image})` }}
      >
        <Link to="/design-ideas" className="idea-back-btn">
          <ArrowLeft size={16} /> Back to Gallery
        </Link>
        <div className="container">
          <motion.div 
            className="idea-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="idea-category-tag">{idea.category}</span>
            <h1 className="idea-hero-title">{idea.title}</h1>
            <p className="idea-hero-subtitle">
              Discover the architectural elements and interior philosophy that make this {idea.category.toLowerCase()} design uniquely premium and tailored for modern living.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="idea-details-content">
        <div className="container idea-content-grid">
          
          <div className="idea-main-text">
            
            <motion.div 
              className="philosophy-premium"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="philosophy-header">
                <span className="section-tag">01 // The Vision</span>
                <h2 className="section-title">Design Philosophy</h2>
              </div>
              <div className="philosophy-content">
                <p>
                  <span className="drop-cap">{idea.description.charAt(0)}</span>
                  {idea.description.slice(1)}
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              className="elements-premium"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="elements-header">
                <span className="section-tag">02 // The Details</span>
                <h2 className="section-title">Key Design Elements</h2>
              </div>
              <div className="premium-features-vertical">
                {idea.features.map((feature, idx) => (
                  <motion.div 
                    key={idx} 
                    className="editorial-feature-row"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <div className="editorial-feature-num">0{idx + 1}</div>
                    <div className="editorial-feature-line"></div>
                    <p className="editorial-feature-text">{feature}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>

          <div className="idea-sidebar">
            <motion.div 
              className="idea-sidebar-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3>Bring This Idea To Life</h3>
              <p>Love this design concept? Our expert team can tailor this aesthetic perfectly to your unique space and requirements.</p>
              <Link to="/contact" className="btn btn-primary btn-full">
                Discuss Your Project
              </Link>
            </motion.div>
            
            <motion.div 
              className="idea-sidebar-card subtle-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <h3>Need More Inspiration?</h3>
              <p>Explore more concepts in our premium gallery.</p>
              <Link to="/design-ideas" className="btn btn-outline btn-full">
                View All Ideas
              </Link>
            </motion.div>
            
            <motion.div 
              className="idea-sidebar-card specs-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3>Design Specifications</h3>
              <ul className="sidebar-specs-list">
                <li>
                  <span className="spec-label">Style Focus</span>
                  <span className="spec-value">{idea.title.split(' ')[0]} Aesthetic</span>
                </li>
                <li>
                  <span className="spec-label">Space Type</span>
                  <span className="spec-value">{idea.category}</span>
                </li>
                <li>
                  <span className="spec-label">Scale Level</span>
                  <span className="spec-value">{idea.size.charAt(0).toUpperCase() + idea.size.slice(1)} Profile</span>
                </li>
                <li>
                  <span className="spec-label">Estimated Time</span>
                  <span className="spec-value">4 - 8 Weeks</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        <div className="container">
          <motion.div 
            className="idea-gallery-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ marginTop: '4rem' }}
          >
            <div className="gallery-header">
              <span className="section-tag">03 // Gallery</span>
              <h2 className="section-title">Visual Inspiration</h2>
            </div>
            <div className="idea-image-grid">
              <div className="gallery-item item-main">
                <img src="/images/about_interior_1_1780385035171.png" alt="Design Detail 1" />
                <div className="gallery-overlay"><span>01 / Concept View</span></div>
              </div>
              <div className="gallery-item item-top-right">
                <img src="/images/about_interior_2_1780385050253.png" alt="Design Detail 2" />
                <div className="gallery-overlay"><span>02 / Texture Detail</span></div>
              </div>
              <div className="gallery-item item-bottom-right">
                <img src="/images/project_office.png" alt="Design Detail 4" />
                <div className="gallery-overlay"><span>03 / Lighting Accent</span></div>
              </div>
              <div className="gallery-item item-wide">
                <img src="/images/about_interior_3_1780385064092.png" alt="Design Detail 3" />
                <div className="gallery-overlay"><span>04 / Panoramic Perspective</span></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTA 
        title="Ready To Transform Your Space?"
        description="Whether you have a clear vision or need expert guidance, we are here to craft an environment that reflects your unique style."
        primaryButtonText="Contact Us Today"
      />
    </main>
  );
};

export default DesignIdeaDetailsPage;

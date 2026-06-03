import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './AboutCTA.css';

const AboutCTA = () => {
  return (
    <section className="about-cta-section">
      <div className="container">
        <motion.div 
          className="about-cta-banner"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="about-cta-title">Let's Build Your Dream Project</h2>
          <p className="about-cta-desc">
            Ready to start your interior design journey? Contact us today for a free consultation and personalized quote.
          </p>
          <div className="about-cta-actions">
            <button className="btn btn-white" onClick={() => window.location.href='/#contact'}>
              Start Your Project <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline-white" onClick={() => window.location.href='/#contact'}>
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default AboutCTA;

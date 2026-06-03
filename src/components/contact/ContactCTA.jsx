import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './ContactCTA.css';

const ContactCTA = () => {
  return (
    <section className="contact-cta-section">
      <div className="container">
        <motion.div
          className="contact-cta-box"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Let's Build Your Dream Project</h2>
          <p>Ready to start your interior design journey? Contact us today for a bespoke consultation.</p>
          <div className="contact-cta-actions">
            <a href="tel:+919618344086" className="btn btn-white">
              Call Us Now <ArrowRight size={18} />
            </a>
            <a href="mailto:info@hayagriva.com" className="btn btn-outline-white">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;

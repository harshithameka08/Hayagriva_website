import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './ServiceCTA.css';

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const ServiceCTA = () => {
  return (
    <section className="service-cta-section">
      <div className="container">
        <motion.div 
          className="service-cta-box"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2 variants={itemVariants}>Let's Build Your Dream Project</motion.h2>
          <motion.p variants={itemVariants}>
            Ready to start your interior design journey? Contact us today to book your consultation.
          </motion.p>
          <motion.div className="service-cta-actions" variants={itemVariants}>
            <button className="btn btn-white" onClick={() => window.location.href='/#contact'}>
              Book Consultation <ArrowRight size={16} />
            </button>
            <button className="btn btn-outline-white" onClick={() => window.location.href='/#contact'}>
              Contact Us
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceCTA;

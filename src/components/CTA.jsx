import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './CTA.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const CTA = ({ 
  title = "Let's Design Your Dream Space", 
  description = "Have a space that needs a transformation? We'd love to hear about it. Our team is ready to turn your design vision into reality. Contact us today for a free consultation.",
  primaryButtonText = "Start Your Project"
}) => {
  const navigate = useNavigate();
  return (
    <section className="cta">
      <div className="container">
        <motion.div 
          className="cta-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.h2 variants={itemVariants}>{title}</motion.h2>
          <motion.p variants={itemVariants}>
            {description}
          </motion.p>
          <motion.div className="cta-actions" variants={itemVariants}>
            <button className="btn btn-white" onClick={() => navigate('/contact')}>{primaryButtonText}</button>
            <button className="btn btn-outline-white" onClick={() => navigate('/contact')}>Contact Us</button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;

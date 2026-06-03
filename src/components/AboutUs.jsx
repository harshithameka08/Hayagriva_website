import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './AboutUs.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const AboutUs = () => {
  const navigate = useNavigate();
  return (
    <section id="about" className="about">
      <div className="container about-container">
        
        <div className="about-images">
          <motion.div 
            className="image-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.img variants={itemVariants} src="/images/about_interior_1_1780385035171.png" alt="Interior Designers reviewing plans" className="img-1" />
            <motion.img variants={itemVariants} src="/images/about_interior_2_1780385050253.png" alt="Beautifully designed living room" className="img-2" />
            <motion.img variants={itemVariants} src="/images/about_interior_3_1780385064092.png" alt="Designers selecting materials" className="img-3" />
            <motion.img variants={itemVariants} src="/images/about_interior_4_1780385081065.png" alt="Modern kitchen interior" className="img-4" />
          </motion.div>
        </div>

        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.span className="section-tag" variants={itemVariants}>WHO WE ARE</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>
            Crafting Spaces With <br/> Elegance & Passion
          </motion.h2>
          <motion.p className="about-description" variants={itemVariants}>
            We are a premier interior design studio dedicated to delivering excellence in every space we touch. With years of creative experience, our team of passionate designers ensures that your unique style is brought to life with the highest aesthetic standards.
          </motion.p>
          
          <motion.ul className="feature-list" variants={itemVariants}>
            <motion.li variants={itemVariants}>
              <CheckCircle size={20} className="text-primary" />
              <span>Premium Materials & Bespoke Designs</span>
            </motion.li>
            <motion.li variants={itemVariants}>
              <CheckCircle size={20} className="text-primary" />
              <span>Flawless Execution & Attention to Detail</span>
            </motion.li>
            <motion.li variants={itemVariants}>
              <CheckCircle size={20} className="text-primary" />
              <span>Commitment to Aesthetics & Functionality</span>
            </motion.li>
          </motion.ul>
          
          <motion.button className="btn btn-outline about-btn" onClick={() => navigate('/about')} variants={itemVariants}>
            More About Us <ArrowRight size={18} />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutUs;

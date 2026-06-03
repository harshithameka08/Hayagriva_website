import React from 'react';
import { motion } from 'framer-motion';
import './AboutMissionVision.css';

const AboutMissionVision = () => {
  return (
    <section className="about-mv">
      <div className="container">
        <div className="mv-grid">
          <motion.div 
            className="mv-card mission-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mv-tag">OUR MISSION</span>
            <h2 className="mv-title">To Build Spaces That Inspire Human Potential</h2>
            <p className="mv-desc">
              We are committed to delivering architectural and interior solutions that elevate everyday living and inspire creativity, fostering human well-being through aesthetics and seamless execution.
            </p>
          </motion.div>
          
          <motion.div 
            className="mv-card vision-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mv-tag">OUR VISION</span>
            <h2 className="mv-title">To Be The Benchmark Of Modern Interior Design</h2>
            <p className="mv-desc">
              Our vision is to set new industry standards by continuously innovating, adopting sustainable practices, and infusing unmatched artistry into every project we undertake globally.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default AboutMissionVision;

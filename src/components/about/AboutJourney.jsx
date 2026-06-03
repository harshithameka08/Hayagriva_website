import React from 'react';
import { motion } from 'framer-motion';
import './AboutJourney.css';

const journeySteps = [
  { year: '2013', title: 'The Foundation', desc: 'Started with a small team of 3 and a big vision for quality interior design.' },
  { year: '2016', title: 'Expanding Horizons', desc: 'Successfully completed our first major commercial complex, establishing our full contracting process.' },
  { year: '2019', title: 'Design Integration', desc: 'Launched an exclusive "Design & Build" model for end-to-end luxury solutions.' },
  { year: '2024', title: 'Innovation Leader', desc: 'Recognized as a leading studio for sustainable and modern aesthetics globally.' },
];

const AboutJourney = () => {
  return (
    <section className="about-journey">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">OUR HISTORY</span>
          <h2 className="section-title">Our Journey</h2>
        </div>
        
        <div className="journey-timeline">
          {journeySteps.map((step, index) => (
            <motion.div 
              key={step.year} 
              className={`journey-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="journey-content">
                <h3 className="journey-year">{step.year}</h3>
                <h4 className="journey-step-title">{step.title}</h4>
                <p className="journey-desc">{step.desc}</p>
              </div>
              <div className="journey-dot"></div>
            </motion.div>
          ))}
          <div className="journey-line"></div>
        </div>
      </div>
    </section>
  );
};
export default AboutJourney;

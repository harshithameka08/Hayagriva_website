import React from 'react';
import { ShieldCheck, Lightbulb, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import './AboutValues.css';

const valuesData = [
  { id: 1, title: 'Uncompromising Integrity', text: 'We believe in true ethical practices. Our transparent approach ensures that our clients are actively involved at every step.', icon: <ShieldCheck size={32} className="text-primary"/> },
  { id: 2, title: 'Relentless Innovation', text: 'We continuously push the boundaries of design, adopting new trends and technologies to create truly unique, bespoke interiors.', icon: <Lightbulb size={32} className="text-primary"/> },
  { id: 3, title: 'Artisanal Quality', text: 'Excellence is in our DNA. Every project is meticulously crafted with attention to the finest details and premium materials.', icon: <Award size={32} className="text-primary"/> }
];

const AboutValues = () => {
  return (
    <section className="about-values">
      <div className="container">
        <motion.div 
          className="section-header text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">OUR DNA</span>
          <h2 className="section-title">The Values That Define Us</h2>
        </motion.div>
        
        <div className="values-grid">
          {valuesData.map((val, index) => (
            <motion.div 
              key={val.id} 
              className="value-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="value-icon">{val.icon}</div>
              <h3 className="value-title">{val.title}</h3>
              <p className="value-text">{val.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default AboutValues;

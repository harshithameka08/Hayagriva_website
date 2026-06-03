import React from 'react';
import { motion } from 'framer-motion';
import './AboutTeam.css';

const teamData = [
  { id: 1, name: 'A. William Smith', role: 'Chief Designer', image: '/images/team-1.png' },
  { id: 2, name: 'Sarah Jenkins', role: 'Lead Architect', image: '/images/team-2.png' },
  { id: 3, name: 'Michael Rodriguez', role: 'Project Manager', image: '/images/team-3.png' }
];

const AboutTeam = () => {
  return (
    <section className="about-team">
      <div className="container">
        <motion.div 
          className="section-header text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">OUR LEADERSHIP</span>
          <h2 className="section-title">Expert Minds</h2>
        </motion.div>
        
        <div className="team-grid">
          {teamData.map((member, index) => (
            <motion.div 
              key={member.id} 
              className="team-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="team-image-wrapper">
                <img src={member.image} alt={member.name} className="team-image" />
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default AboutTeam;

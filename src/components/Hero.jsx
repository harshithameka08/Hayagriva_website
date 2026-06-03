import React from 'react';
import { ArrowRight, Play, Star, MapPin, Users, Award, CheckSquare, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Counter from './Counter';
import './Hero.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section id="hero" className="hero">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h1 className="hero-title" variants={itemVariants}>
            Elevate Your Space with <br/>
            <span className="text-primary">Hayagriva Interior</span>
          </motion.h1>
          <motion.p className="hero-subtitle" variants={itemVariants}>
            Bespoke interior design services delivered with artistic precision. We transform houses into dream homes with unparalleled quality and elegance.
          </motion.p>
          <motion.div className="hero-actions" variants={itemVariants}>
            <button className="btn btn-primary" onClick={() => navigate('/contact')}>
              Book a Consultation <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline btn-play" onClick={() => navigate('/projects')}>
              <span className="play-icon-wrapper">
                <Play size={18} />
              </span>
              View Portfolio
            </button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-image-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.img 
            src="/images/hero.jpg" 
            alt="Interior Design Room" 
            className="hero-main-image"
            variants={itemVariants}
          />
          <motion.div className="floating-card top-left" variants={itemVariants}>
            <div className="card-icon"><Star size={20} className="text-primary" /></div>
            <div>
              <h4><Counter to={15} suffix="+ Years" /></h4>
              <p>Experience</p>
            </div>
          </motion.div>
          <motion.div className="floating-card bottom-right" variants={itemVariants}>
            <div className="card-icon"><MapPin size={20} className="text-primary" /></div>
            <div>
              <h4><Counter to={250} suffix="+" /></h4>
              <p>Projects</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      <div className="stats-bar-wrapper">
        <div className="container">
          <motion.div 
            className="stats-bar"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            <motion.div className="stat-item" variants={itemVariants}>
              <div className="stat-icon-wrapper">
                <Users size={24} className="text-primary" />
              </div>
              <div className="stat-info">
                <h3><Counter to={250} suffix="+" /></h3>
                <p>Happy Clients</p>
              </div>
            </motion.div>
            <div className="stat-divider"></div>
            <motion.div className="stat-item" variants={itemVariants}>
              <div className="stat-icon-wrapper">
                <Award size={24} className="text-primary" />
              </div>
              <div className="stat-info">
                <h3><Counter to={15} suffix="+ Years" /></h3>
                <p>Experience</p>
              </div>
            </motion.div>
            <div className="stat-divider"></div>
            <motion.div className="stat-item" variants={itemVariants}>
              <div className="stat-icon-wrapper">
                <CheckSquare size={24} className="text-primary" />
              </div>
              <div className="stat-info">
                <h3><Counter to={120} suffix="+" /></h3>
                <p>Projects Done</p>
              </div>
            </motion.div>
            <div className="stat-divider"></div>
            <motion.div className="stat-item" variants={itemVariants}>
              <div className="stat-icon-wrapper">
                <Headphones size={24} className="text-primary" />
              </div>
              <div className="stat-info">
                <h3><Counter to={24} suffix="/7" /></h3>
                <p>Support</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './AboutTrust.css';

const Counter = ({ from = 0, to, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = from;
      const end = to;
      const totalFrames = Math.round(duration * 60);
      let frame = 0;

      const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentCount = Math.round(start + (end - start) * progress);
        setCount(currentCount);

        if (frame === totalFrames) {
          clearInterval(counter);
        }
      }, 1000 / 60);

      return () => clearInterval(counter);
    }
  }, [from, to, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const AboutTrust = () => {
  return (
    <section className="about-trust">
      <div className="container">
        <div className="trust-grid">
          <motion.div 
            className="trust-image-wrapper"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <img src="/images/about_interior_2_1780385050253.png" alt="Our team at work" className="trust-image" />
          </motion.div>
          
          <motion.div 
            className="trust-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, staggerChildren: 0.2 }}
          >
            <motion.h2 className="trust-title" initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.5}}>
              A Journey Driven By <br/> <span className="text-primary">Quality & Trust</span>
            </motion.h2>
            <motion.p className="trust-desc" initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay:0.1}}>
              Founded in 2013, Hayagriva has emerged as a premier interior design firm, renowned for transforming residential and commercial spaces into magnificent works of art. Our philosophy is rooted in a seamless blend of aesthetics and functionality.
            </motion.p>
            <motion.p className="trust-desc" initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay:0.2}}>
              We collaborate closely with our clients, ensuring that every design reflects their unique personality and lifestyle, while maintaining the highest standards of craftsmanship.
            </motion.p>
            
            <motion.div className="trust-stats" initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay:0.3}}>
              <div className="trust-stat-item">
                <h3><Counter to={250} suffix="+" duration={2.5} /></h3>
                <p>Happy Clients</p>
              </div>
              <div className="trust-stat-divider"></div>
              <div className="trust-stat-item">
                <h3><Counter to={120} suffix="+" duration={2} /></h3>
                <p>Projects Done</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutTrust;

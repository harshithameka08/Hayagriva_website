import React from 'react';
import { MessageSquare, PenTool, HardHat, CheckSquare, Flag } from 'lucide-react';
import { motion } from 'framer-motion';
import './Process.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const processSteps = [
  { id: 1, title: 'Consultation', description: 'We discuss your needs, style preferences, and timeline to create a solid design foundation.', icon: <MessageSquare size={24} /> },
  { id: 2, title: 'Concept & Design', description: 'Our designers draft detailed layouts, mood boards, and 3D visualizations for your approval.', icon: <PenTool size={24} /> },
  { id: 3, title: 'Execution', description: 'Implementation begins with our skilled craftsmen and contractors following strict quality standards.', icon: <HardHat size={24} /> },
  { id: 4, title: 'Quality Check', description: 'Rigorous inspections ensure every detail meets our high aesthetic and functional standards.', icon: <CheckSquare size={24} /> },
  { id: 5, title: 'Final Handover', description: 'We hand over the beautifully styled space, ready for you to step into and enjoy.', icon: <Flag size={24} /> },
];

const Process = () => {
  return (
    <section id="process" className="process">
      <div className="container">
        
        <motion.div 
          className="section-header text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.span className="section-tag" variants={itemVariants}>HOW WE WORK</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>A Journey Of Excellence</motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={itemVariants}>
            Our streamlined process ensures transparency, efficiency, and superior quality from the initial concept to the final handover.
          </motion.p>
        </motion.div>

        <motion.div 
          className="process-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {processSteps.map((step) => (
            <motion.div key={step.id} className="process-step" variants={itemVariants}>
              <div className="step-number">0{step.id}</div>
              <div className="step-icon-wrapper">
                {step.icon}
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Process;

import React from 'react';
import { PencilRuler, Building2, HardHat, Hammer, KanbanSquare, PaintRoller, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Services.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const serviceData = [
  {
    id: 1,
    title: 'Space Planning',
    description: 'Optimize your space for flow, functionality, and maximum aesthetic appeal.',
    icon: <PencilRuler size={32} />
  },
  {
    id: 2,
    title: 'Custom Furniture',
    description: 'Bespoke furniture pieces designed specifically for your space and style.',
    icon: <Building2 size={32} />
  },
  {
    id: 3,
    title: 'Turnkey Interiors',
    description: 'End-to-end interior solutions from conceptualization to the final handover.',
    icon: <HardHat size={32} />
  },
  {
    id: 4,
    title: 'Renovation',
    description: 'Transform your existing spaces into modern, beautiful living areas.',
    icon: <Hammer size={32} />
  },
  {
    id: 5,
    title: 'Lighting Design',
    description: 'Strategic lighting plans to enhance mood, ambiance, and functionality.',
    icon: <KanbanSquare size={32} />
  },
  {
    id: 6,
    title: 'Color Consultation',
    description: 'Expert advice on color palettes and textures that reflect your personality.',
    icon: <PaintRoller size={32} />
  }
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div 
          className="section-header text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.span className="section-tag" variants={itemVariants}>OUR SERVICES</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>End-To-End Solutions</motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={itemVariants}>
            We provide a complete range of interior design services to cater to all your styling needs, ensuring exquisite quality and satisfaction at every step.
          </motion.p>
        </motion.div>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {serviceData.map(service => (
            <motion.div key={service.id} className="service-card" variants={itemVariants}>
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <Link to="/contact" className="service-link">
                Book Now <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

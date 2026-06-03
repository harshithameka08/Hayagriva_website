import React from 'react';
import { Settings, ShieldCheck, Clock, Currency, Users, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import './ServiceFeatures.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const features = [
  {
    id: 1,
    title: 'Customized Solutions',
    description: 'Tailored designs that fit your unique lifestyle and business needs.',
    icon: <Settings size={22} />
  },
  {
    id: 2,
    title: 'Quality Materials',
    description: 'We use only premium, certified materials for lasting durability.',
    icon: <ShieldCheck size={22} />
  },
  {
    id: 3,
    title: 'Experienced Team',
    description: 'Our engineers and designers have decades of combined expertise.',
    icon: <Users size={22} />
  },
  {
    id: 4,
    title: 'On-Time Delivery',
    description: 'Strict adherence to timelines without compromising on quality.',
    icon: <Clock size={22} />
  },
  {
    id: 5,
    title: 'Transparent Pricing',
    description: 'Clear, upfront costs with no hidden charges or surprises.',
    icon: <Currency size={22} />
  },
  {
    id: 6,
    title: 'Modern Approach',
    description: 'Utilizing the latest construction tech and design trends.',
    icon: <Shield size={22} />
  }
];

const ServiceFeatures = () => {
  return (
    <section className="service-features">
      <div className="container">
        
        <motion.div 
          className="section-header text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.span className="section-tag" variants={itemVariants}>WHY HAYAGRIVA INTERIOR</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>Excellence In Every Detail</motion.h2>
          <motion.p className="section-subtitle mx-auto" variants={itemVariants}>
            We don't just design spaces; we build relationships based on trust and exceptional results.
          </motion.p>
        </motion.div>

        <motion.div 
          className="service-features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div key={feature.id} className="service-feature-item" variants={itemVariants}>
              <div className="service-feature-icon">
                {feature.icon}
              </div>
              <div className="service-feature-text">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ServiceFeatures;

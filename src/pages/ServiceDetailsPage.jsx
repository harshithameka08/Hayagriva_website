import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Target, Shield, Clock } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import CTA from '../components/CTA';
import './ServiceDetailsPage.css';

const ServiceDetailsPage = () => {
  const { serviceId } = useParams();
  const service = servicesData[serviceId];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  // Use up to 3 features for the cards
  const featureCards = service.features.slice(0, 3).map((feature, idx) => {
    const icons = [<Target size={24} />, <Shield size={24} />, <Clock size={24} />];
    const titles = ["Strategic Planning", "Premium Sourcing", "Expert Management"];
    return {
      title: titles[idx] || "Feature",
      description: feature,
      icon: icons[idx]
    };
  });

  const approachSteps = [
    { num: '01', title: 'Consultation', desc: 'Understanding your vision and project requirements in detail.' },
    { num: '02', title: 'Conceptual Design', desc: 'Creating initial sketches and 3D visualizations for your approval.' },
    { num: '03', title: 'Technical Planning', desc: 'Detailed engineering and material selection for precision.' },
    { num: '04', title: 'Execution', desc: 'On-site management and construction with strict quality control.' }
  ];

  // Helper to highlight a word in the title (like "Architectural" in the image)
  // We'll just highlight the second word for a dynamic effect
  const titleWords = service.title.split(' ');
  const renderTitle = () => {
    if (titleWords.length > 1) {
      return (
        <>
          {titleWords[0]} <span className="text-primary">{titleWords[1]}</span> {titleWords.slice(2).join(' ')}
        </>
      );
    }
    return service.title;
  };

  return (
    <main className="service-details-page">
      <div className="container" style={{ paddingTop: '100px' }}>
        
        {/* Top Section: Text and Images */}
        <div className="sd-hero-grid">
          <motion.div 
            className="sd-hero-text"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/services" className="sd-back-btn">
              <ArrowLeft size={16} /> Back to Services
            </Link>
            
            <h1 className="sd-title">
              Solutions For Every<br />
              <span className="text-primary">Architectural</span><br />
              Challenge
            </h1>
            
            <h3 className="sd-subtitle">{service.title} - {service.tagline}</h3>
            
            <p className="sd-description">
              {service.description}
            </p>
          </motion.div>
          
          <motion.div 
            className="sd-hero-images"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src={service.image} alt="Service detail 1" className="sd-img-1" />
            <img src={service.image} alt="Service detail 2" className="sd-img-2" />
          </motion.div>
        </div>

        {/* Feature Cards Section */}
        <div className="sd-features-grid">
          {featureCards.map((card, idx) => (
            <motion.div 
              key={idx} 
              className="sd-feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="sd-feature-icon">{card.icon}</div>
              <h4>{card.title}</h4>
              <p>{card.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Our Approach Section */}
        <div className="sd-approach-section">
          <div className="sd-approach-content">
            <h2 className="sd-approach-title">Our Approach</h2>
            <div className="sd-steps-list">
              {approachSteps.map((step, idx) => (
                <motion.div 
                  key={idx} 
                  className="sd-step-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                >
                  <div className="sd-step-num">{step.num}</div>
                  <div className="sd-step-text">
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <motion.div 
            className="sd-approach-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3>Ready To Start Your Project?</h3>
            <p>Schedule a consultation with our senior engineers and designers today.</p>
            <Link to="/contact" className="sd-btn-primary">
              Get Free Quote <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>

      <CTA 
        title="Let's Build Your Dream Project"
        description="Ready to start your construction or design journey? Contact us today for a free consultation and quote."
        primaryButtonText="Start Your Project"
      />
    </main>
  );
};

export default ServiceDetailsPage;

import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import './Testimonials.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const testimonials = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'CEO, TechNova',
    image: '/images/client-1.jpg',
    text: "Hayagriva completely transformed our office space. Their attention to detail and commitment to our timeline was truly impressive. Highly recommended!",
    rating: 5
  },
  {
    id: 2,
    name: 'David Chen',
    role: 'Homeowner',
    image: '/images/client-2.jpg',
    text: "Designing our dream home was a breeze with this team. They guided us through every step and the final result exceeded all our expectations.",
    rating: 5
  },
  {
    id: 3,
    name: 'Michael Rodriguez',
    role: 'Property Developer',
    image: '/images/client-3.jpg',
    text: "Professional, efficient, and transparent. We've partnered with them on multiple commercial interior projects and they consistently deliver top-tier results.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials">
      <div className="container">
        
        <motion.div 
          className="section-header text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.span className="section-tag" variants={itemVariants}>TESTIMONIALS</motion.span>
          <motion.h2 className="section-title" variants={itemVariants}>What Our Clients Say</motion.h2>
        </motion.div>

        <div className="testimonials-marquee">
          <div className="testimonials-track">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="star-icon" fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                
                <div className="client-info">
                  <img src={testimonial.image} alt={testimonial.name} className="client-image" />
                  <div>
                    <h4 className="client-name">{testimonial.name}</h4>
                    <p className="client-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
            {/* Duplicated for seamless scrolling */}
            {testimonials.map(testimonial => (
              <div key={`${testimonial.id}-dup`} className="testimonial-card">
                <div className="stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={`dup-${i}`} size={18} className="star-icon" fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                
                <div className="client-info">
                  <img src={testimonial.image} alt={testimonial.name} className="client-image" />
                  <div>
                    <h4 className="client-name">{testimonial.name}</h4>
                    <p className="client-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import './ContactHero.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const ContactHero = () => {
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', projectType: '', projectDetails: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const allowAlphabetsOnly = (e) => {
    // Allow: letters, spaces, backspace, delete, arrows, tab
    const allowed = /^[a-zA-Z ]$/.test(e.key);
    const isControl = ['Backspace','Delete','ArrowLeft','ArrowRight','Tab','Home','End'].includes(e.key);
    if (!allowed && !isControl) e.preventDefault();
  };

  const allowNumbersOnly = (e) => {
    // Allow: digits, +, -, backspace, delete, arrows, tab
    const allowed = /^[0-9+\-]$/.test(e.key);
    const isControl = ['Backspace','Delete','ArrowLeft','ArrowRight','Tab','Home','End'].includes(e.key);
    if (!allowed && !isControl) e.preventDefault();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="contact-hero-section">
      <div className="container">
        <div className="contact-hero-grid">

          {/* Left: Info */}
          <motion.div
            className="contact-info-col"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span className="section-tag" variants={itemVariants}>CONTACT US</motion.span>
            <motion.h1 className="contact-hero-title" variants={itemVariants}>
              Let's Start Your <span className="text-primary">Masterpiece</span>
            </motion.h1>
            <motion.p className="contact-hero-desc" variants={itemVariants}>
              Ready to transform your vision into an architectural landmark? Our team of experts is standing by to provide a bespoke consultation.
            </motion.p>

            <motion.div className="contact-details" variants={containerVariants}>
              <motion.div className="contact-detail-item" variants={itemVariants}>
                <div className="contact-detail-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="contact-detail-label">Email Inquiry</span>
                  <a href="mailto:info@hayagriva.com" className="contact-detail-value">info@hayagriva.com</a>
                  <span className="contact-detail-sub">We respond within 24 hours</span>
                </div>
              </motion.div>

              <motion.div className="contact-detail-item" variants={itemVariants}>
                <div className="contact-detail-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="contact-detail-label">Direct Line</span>
                  <a href="tel:+919618344086" className="contact-detail-value">+91 96183 44086</a>
                  <span className="contact-detail-sub">Available Mon–Sat, 9am – 7pm</span>
                </div>
              </motion.div>

              <motion.div className="contact-detail-item" variants={itemVariants}>
                <div className="contact-detail-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="contact-detail-label">Our Studio</span>
                  <span className="contact-detail-value">Jubilee Hills, Hyderabad</span>
                  <span className="contact-detail-sub">Road No. 36, Telangana 500033</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div className="contact-social" variants={itemVariants}>
              <a href="#" aria-label="LinkedIn" className="contact-social-link">
                <FaLinkedinIn size={16} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="contact-form-col"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="contact-form-card">
              <h2 className="form-title">Inquiry Form</h2>

              {submitted && (
                <div className="form-success">
                  ✓ Thank you! We'll be in touch within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={handleChange}
                      onKeyDown={allowAlphabetsOnly}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      onKeyDown={allowNumbersOnly}
                      maxLength={10}
                    />
                  </div>
                  <div className="form-group">
                    <label>Project Type</label>
                    <select name="projectType" value={formData.projectType} onChange={handleChange}>
                      <option value="" disabled>Select Project Type</option>
                      <option value="full-home">Full Home Interiors</option>
                      <option value="modular-kitchen">Modular Kitchen</option>
                      <option value="living-room">Living Room Design</option>
                      <option value="bedroom">Bedroom Interiors</option>
                      <option value="wardrobe">Wardrobes & Storage</option>
                      <option value="false-ceiling">False Ceiling & Lighting</option>
                      <option value="commercial">Commercial Interiors</option>
                      <option value="renovation">Renovation & Remodeling</option>
                      <option value="turnkey">Turnkey Interior Solution</option>
                      <option value="consultation">Consultation Only</option>
                    </select>
                  </div>
                </div>

                <div className="form-group form-group-full">
                  <label>Project Details</label>
                  <textarea
                    name="projectDetails"
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={formData.projectDetails}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-send-inquiry">
                  Send Inquiry →
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactHero;

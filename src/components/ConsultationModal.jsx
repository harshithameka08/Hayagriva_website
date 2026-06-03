import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './ConsultationModal.css';

const ConsultationModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '', countryCode: '+91', mobile: '', email: '', scopeTarget: '', areaSite: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const allowAlphabetsOnly = (e) => {
    const allowed = /^[a-zA-Z ]$/.test(e.key);
    const isControl = ['Backspace','Delete','ArrowLeft','ArrowRight','Tab'].includes(e.key);
    if (!allowed && !isControl) e.preventDefault();
  };

  const allowNumbersOnly = (e) => {
    const allowed = /^[0-9+\- ]$/.test(e.key);
    const isControl = ['Backspace','Delete','ArrowLeft','ArrowRight','Tab'].includes(e.key);
    if (!allowed && !isControl) e.preventDefault();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFormData({ fullName: '', mobile: '', email: '', scopeTarget: '', areaSite: '' });
    }, 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-header">
          <span className="modal-tag">COMPLIMENTARY AUDIT SESSION</span>
          <h2 className="modal-title">Secure Design Session</h2>
          <p className="modal-desc">
            Secure a free premium materials audit at our luxury lounge or schedule a direct site inspection survey.
          </p>
        </div>

        {submitted ? (
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <h3>Slot Booked!</h3>
            <p>We'll reach out within 24 hours to confirm your session.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            
            <div className="modal-field">
              <label>FULL NAME <span>*</span></label>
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

            <div className="modal-field">
              <label>MOBILE CONTACT <span>*</span></label>
              <div className="phone-input-group">
                <select 
                  name="countryCode" 
                  value={formData.countryCode} 
                  onChange={handleChange}
                  className="country-code-select"
                >
                  <option value="+91">+91 (IND)</option>
                  <option value="+1">+1 (USA/CAN)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+61">+61 (AUS)</option>
                  <option value="+971">+971 (UAE)</option>
                </select>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Enter phone number"
                  value={formData.mobile}
                  onChange={handleChange}
                  onKeyDown={allowNumbersOnly}
                  maxLength={10}
                  required
                />
              </div>
            </div>

            <div className="modal-field">
              <label>EMAIL ID ADDRESS <span>*</span></label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="modal-row">
              <div className="modal-field">
                <label>SCOPE TARGET</label>
                <div className="modal-select-wrapper">
                  <select
                    name="scopeTarget"
                    value={formData.scopeTarget}
                    onChange={handleChange}
                  >
                    <option value="">3 BHK Apartment</option>
                    <option value="1bhk">1 BHK Apartment</option>
                    <option value="2bhk">2 BHK Apartment</option>
                    <option value="3bhk">3 BHK Apartment</option>
                    <option value="4bhk">4 BHK+ / Duplex</option>
                    <option value="villa">Luxury Villa / Manor</option>
                    <option value="commercial">Commercial / Lounge</option>
                  </select>
                  <span className="select-arrow">&#8964;</span>
                </div>
              </div>

              <div className="modal-field">
                <label>AREA / SITE <span>*</span></label>
                <input
                  type="text"
                  name="areaSite"
                  placeholder="Location / Area"
                  value={formData.areaSite}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="modal-submit">
              BOOK COMPLIMENTARY SLOT
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

export default ConsultationModal;

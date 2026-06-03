import React from 'react';
import './ContactMap.css';

const ContactMap = () => {
  return (
    <section className="contact-map-section">
      <div className="container">
        <div className="map-wrapper">
          <iframe
            title="Hayagriva Interior Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2629!2d78.4072!3d17.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb977b010e75f3%3A0x7b9e61fc79c3e2b!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
            width="100%"
            height="420"
            style={{ border: 0, borderRadius: '20px', display: 'block' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactMap;

import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaLinkedinIn, FaYoutube, FaInstagram, FaFacebookF } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-col brand-col">
            <a href="/" className="logo footer-logo">
              <img src="/images/Hayagriva_logo.png" alt="Hayagriva Logo" className="logo-image" style={{ height: '55px', transform: 'scale(1.5)', transformOrigin: 'left center' }} />
            </a>
            <p className="footer-text">
              Transforming spaces into stunning realities through bespoke interior design, sustainable practices, and an unwavering commitment to aesthetics.
            </p>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn size={18} /></a>
              <a href="#" aria-label="YouTube"><FaYoutube size={18} /></a>
              <a href="#" aria-label="Instagram"><FaInstagram size={18} /></a>
              <a href="#" aria-label="Facebook"><FaFacebookF size={18} /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/design-ideas">Portfolio / Ideas</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <Link to="/services" style={{ textDecoration: 'none', color: 'inherit' }}>
              <h3>Our Services</h3>
            </Link>
            <ul className="footer-links">
              <li><Link to="/services/full-home-interiors">Full Home Interiors</Link></li>
              <li><Link to="/services/space-planning">Space Planning</Link></li>
              <li><Link to="/services/custom-furniture-design">Custom Furniture</Link></li>
              <li><Link to="/services/turnkey-interior-solutions">Turnkey Interiors</Link></li>
              <li><Link to="/services/renovation-remodeling">Renovation</Link></li>
              <li><Link to="/services/false-ceiling-lighting">Lighting Design</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>Contact Info</h3>
            <ul className="contact-info">
              <li>
                <MapPin size={18} className="text-primary" />
                <a href="https://maps.google.com/?q=Road+No+36,+Jubilee+Hills,+Hyderabad,+Telangana+500033" target="_blank" rel="noopener noreferrer">
                  Road No 36, Jubilee Hills<br/>Hyderabad, Telangana 500033
                </a>
              </li>
              <li>
                <Phone size={18} className="text-primary" />
                <a href="tel:+919618344086">+91 96183 44086</a>
              </li>
              <li>
                <Mail size={18} className="text-primary" />
                <a href="mailto:info@hayagriva.com">info@hayagriva.com</a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Hayagriva Interior. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

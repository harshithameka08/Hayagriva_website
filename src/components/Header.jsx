import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Home, Sparkles, ChefHat, Armchair, Bed, Archive, Layout, Layers, Eye, Lightbulb, PenTool, Palette, Wrench, Hammer, Building, Key, MessageSquare } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ onOpenModal }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isAbout = location.pathname === '/about';
  const isServices = location.pathname.startsWith('/services');
  const isProjects = location.pathname.startsWith('/projects');
  const isDesignIdeas = location.pathname.startsWith('/design-ideas');
  const isContact = location.pathname === '/contact';
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  useEffect(() => {
    setIsMegaMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          <img src="/images/Hayagriva_logo.png" alt="Hayagriva Logo" className="logo-image" />
        </Link>

        <nav className="nav">
          <ul className="nav-list">
            <li><Link to="/" className={`nav-link ${isHome ? 'active' : ''}`}>Home</Link></li>
            <li><Link to="/about" className={`nav-link ${isAbout ? 'active' : ''}`}>About Us</Link></li>

            <li 
              className={`nav-item dropdown ${isMegaMenuOpen ? 'show' : ''}`}
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <Link to="/services" className={`nav-link dropdown-toggle ${isServices ? 'active' : ''}`}>
                Services <ChevronDown size={14} className="dropdown-arrow" />
              </Link>
              <div className={`mega-menu ${isMegaMenuOpen ? 'show' : ''}`}>
                {/* Column 1: Residential Interiors */}
                <div className="mega-menu-col">
                  <h4 className="mega-menu-title"><Home size={18} /> RESIDENTIAL INTERIORS</h4>
                  <ul className="mega-menu-list">
                    <li><Link to="/services/full-home-interiors"><Sparkles size={16} /> Full Home Interiors</Link></li>
                    <li><Link to="/services/modular-kitchen-designs"><ChefHat size={16} /> Modular Kitchen Designs</Link></li>
                    <li><Link to="/services/living-room-interiors"><Armchair size={16} /> Living Room Interiors</Link></li>
                    <li><Link to="/services/bedroom-interiors"><Bed size={16} /> Bedroom Interiors</Link></li>
                    <li><Link to="/services/wardrobes-storage"><Archive size={16} /> Wardrobes & Storage</Link></li>
                  </ul>
                </div>
                {/* Column 2: Design Solutions */}
                <div className="mega-menu-col">
                  <h4 className="mega-menu-title"><Layout size={18} /> DESIGN SOLUTIONS</h4>
                  <ul className="mega-menu-list">
                    <li><Link to="/services/space-planning"><Layers size={16} /> Space Planning</Link></li>
                    <li><Link to="/services/3d-visualization"><Eye size={16} /> 3D Visualization</Link></li>
                    <li><Link to="/services/false-ceiling-lighting"><Lightbulb size={16} /> False Ceiling & Lighting</Link></li>
                    <li><Link to="/services/custom-furniture-design"><PenTool size={16} /> Custom Furniture Design</Link></li>
                    <li><Link to="/services/material-selection"><Palette size={16} /> Material Selection</Link></li>
                  </ul>
                </div>
                {/* Column 3: Specialized Services */}
                <div className="mega-menu-col">
                  <h4 className="mega-menu-title"><Wrench size={18} /> SPECIALIZED SERVICES</h4>
                  <ul className="mega-menu-list">
                    <li><Link to="/services/renovation-remodeling"><Hammer size={16} /> Renovation & Remodeling</Link></li>
                    <li><Link to="/services/commercial-interiors"><Building size={16} /> Commercial Interiors</Link></li>
                    <li><Link to="/services/turnkey-interior-solutions"><Key size={16} /> Turnkey Interior Solutions</Link></li>
                    <li><Link to="/services/consultation-planning"><MessageSquare size={16} /> Consultation & Planning</Link></li>
                  </ul>
                </div>
              </div>
            </li>

            <li><Link to="/projects" className={`nav-link ${isProjects ? 'active' : ''}`}>Projects</Link></li>
            <li><Link to="/design-ideas" className={`nav-link ${isDesignIdeas ? 'active' : ''}`}>Design Ideas</Link></li>
            <li><Link to="/contact" className={`nav-link ${isContact ? 'active' : ''}`}>Contact Us</Link></li>
          </ul>
        </nav>

        <div className="header-actions">
          <div className="contact-nav">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="phone-icon"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span className="phone-number">+91 96183 44086</span>
          </div>
          <button className="btn btn-consultation" onClick={onOpenModal}>CONSULTATION</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

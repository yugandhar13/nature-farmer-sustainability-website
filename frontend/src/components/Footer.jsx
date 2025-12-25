import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Leaf } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img 
                src="https://customer-assets.emergentagent.com/job_1c926f33-4a55-4a0f-9779-b233d2342cee/artifacts/kgs780bj_NFSF_Logo_00.png" 
                alt="NFSF Logo" 
                className="footer-logo-img"
              />
              <h3>Nature and Farmer Sustainability Trust</h3>
            </div>
            <p className="footer-tagline">
              <Leaf className="inline-icon" size={18} />
              Safe Nature, Strong Farmer
            </p>
            <p className="footer-description">
              Protecting Nature. Empowering Farmers. Sustaining the Future.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/our-work">Our Work</Link></li>
              <li><Link to="/partnerships">Partnerships</Link></li>
              <li><Link to="/donate">Donate</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Focus</h4>
            <ul className="footer-links">
              <li>Environmental Protection</li>
              <li>Sustainable Farming</li>
              <li>Plastic Reduction</li>
              <li>Farmer Empowerment</li>
              <li>Climate Action</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <Mail size={18} />
                <span>info@nfsf.org</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+91 XXXX XXXXXX</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>India</span>
              </li>
            </ul>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-trust">
            <p><strong>Non-Profit Organization</strong></p>
            <p>Public Benefit | No Profit Motive | Transparent Operations</p>
          </div>
          <p className="footer-copyright">
            © {new Date().getFullYear()} Nature and Farmer Sustainability Trust. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

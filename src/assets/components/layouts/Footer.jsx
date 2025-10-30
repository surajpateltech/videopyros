import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const productLinks = [
    { name: 'Video Editor', path: '/editor' },
    { name: 'Trim & Cut', path: '/features/trim' },
    { name: 'Add Effects', path: '/features/effects' },
    { name: 'Audio Editing', path: '/features/audio' }
  ];

  const companyLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Press', path: '/press' },
    { name: 'Contact', path: '/contact' }
  ];

  const resourceLinks = [
    { name: 'Help Center', path: '/help' },
    { name: 'Tutorials', path: '/tutorials' },
    { name: 'Blog', path: '/blog' },
    { name: 'Community', path: '/community' }
  ];

  const legalLinks = [
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Cookie Policy', path: '/cookies' },
    { name: 'Accessibility', path: '/accessibility' }
  ];

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-columns">
          <div className="footer-logo-section">
            <img 
              src="/assets/images/logo.png" 
              alt="VideoPyros Logo" 
              className="footer-logo" 
            />
            <p>Revolutionizing video editing with powerful, intuitive tools.</p>
            <div className="social-links">
              <a href="[https://facebook.com](https://facebook.com)" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="[https://twitter.com](https://twitter.com)" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="[https://instagram.com](https://instagram.com)" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="[https://linkedin.com](https://linkedin.com)" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="footer-link-columns">
            <div className="footer-column">
              <h4>Product</h4>
              {productLinks.map((link, index) => (
                <Link key={index} to={link.path}>{link.name}</Link>
              ))}
            </div>

            <div className="footer-column">
              <h4>Company</h4>
              {companyLinks.map((link, index) => (
                <Link key={index} to={link.path}>{link.name}</Link>
              ))}
            </div>

            <div className="footer-column">
              <h4>Resources</h4>
              {resourceLinks.map((link, index) => (
                <Link key={index} to={link.path}>{link.name}</Link>
              ))}
            </div>

            <div className="footer-column">
              <h4>Legal</h4>
              {legalLinks.map((link, index) => (
                <Link key={index} to={link.path}>{link.name}</Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} VideoPyros. All Rights Reserved.</p>
          <div className="footer-language-selector">
            <select>
              <option value="en">English (US)</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
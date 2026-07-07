import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scissors } from 'lucide-react';

const BOOKSY_URL = 'https://booksy.com';

const Instagram = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Footer = () => {
  const location = useLocation();

  const handleLinkClick = (e, path) => {
    if (location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-grid">
        <div className="footer-column brand-col">
          <Link to="/" className="footer-brand" aria-label="Razor Cuts — back to home" onClick={(e) => handleLinkClick(e, '/')} style={{ textDecoration: 'none' }}>
            <Scissors size={16} className="logo-icon" aria-hidden="true" />
            Razor<span>Cuts</span>
          </Link>
          <p className="footer-about-text">
            Precision cuts, clean fades, and traditional shaves in the heart of
            Goose Creek, SC. Proudly serving the Lowcountry one client at a time.
          </p>
          <div className="footer-social-links" aria-label="Social media">
            <a
              href="#" // ⚠️ PLACEHOLDER: Add Facebook URL
              aria-label="Facebook"
              className="social-circle"
              rel="noopener noreferrer"
            >
              <Facebook size={14} aria-hidden="true" />
            </a>
            <a
              href="#" // ⚠️ PLACEHOLDER: Add Instagram URL
              aria-label="Instagram"
              className="social-circle"
              rel="noopener noreferrer"
            >
              <Instagram size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-column links-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/" onClick={(e) => handleLinkClick(e, '/')}>Home</Link></li>
            <li><Link to="/about" onClick={(e) => handleLinkClick(e, '/about')}>The Experience (About)</Link></li>
            <li><Link to="/services" onClick={(e) => handleLinkClick(e, '/services')}>Services & Pricing</Link></li>
            <li><Link to="/gallery" onClick={(e) => handleLinkClick(e, '/gallery')}>Lookbook Gallery</Link></li>
            <li><Link to="/team" onClick={(e) => handleLinkClick(e, '/team')}>Meet the Barbers</Link></li>
            <li><Link to="/reviews" onClick={(e) => handleLinkClick(e, '/reviews')}>Client Reviews</Link></li>
            <li><Link to="/faq" onClick={(e) => handleLinkClick(e, '/faq')}>FAQ</Link></li>
            <li><Link to="/contact" onClick={(e) => handleLinkClick(e, '/contact')}>Hours & Location</Link></li>
            <li><Link to="/privacy" onClick={(e) => handleLinkClick(e, '/privacy')}>Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="footer-column info-col">
          <h4>Hours</h4>
          <ul>
            <li>Mon – Fri: 10:30 AM – 6 PM</li>
            <li>Saturday: 7:00 AM – 3:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
          <div style={{ marginTop: '1.75rem' }}>
            <h4>Phone</h4>
            <a href="tel:+18436288468" className="footer-phone">
              (843) 628-8468
            </a>
          </div>
        </div>

        <div className="footer-column contact-col">
          <h4>Location</h4>
          <address>
            <p>5 S Alliance Dr #B<br />Goose Creek, SC 29445</p>
          </address>
          <div className="footer-service-area">
            <h4 style={{ marginTop: '1.75rem' }}>Serving</h4>
            <p>
              Goose Creek &middot; Ladson &middot; Hanahan &middot;
              Moncks Corner &middot; North Charleston &middot; Charleston
            </p>
          </div>
          <a
            href={BOOKSY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-small btn-red"
            style={{ marginTop: '1.75rem', display: 'inline-block' }}
          >
            Book on Booksy
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container copyright-content">
          <p>
            &copy; {new Date().getFullYear()} Razor Cuts Barbershop and Beauty Salon.
            All rights reserved.
          </p>
          <p className="footer-tagline">
            5 S Alliance Dr #B &middot; Goose Creek, SC &middot;{' '}
            <a href="tel:+18436288468">(843) 628-8468</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

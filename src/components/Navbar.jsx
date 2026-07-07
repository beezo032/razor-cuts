import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Scissors, Phone, Menu, X, Calendar } from 'lucide-react';

const BOOKSY_URL = 'https://booksy.com';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Scroll handler for translucent backdrop
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock on mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close drawer on path change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const activeStyle = ({ isActive }) => (isActive ? 'active' : '');

  const handleLinkClick = (e, path) => {
    if (location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/team', label: 'Barbers' },
    { to: '/reviews', label: 'Reviews' },
    { to: '/faq', label: 'FAQ' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav
        className={`navbar ${isScrolled ? 'scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container nav-content">
          <Link to="/" className="nav-brand" aria-label="Razor Cuts — back to home" onClick={(e) => handleLinkClick(e, '/')}>
            <Scissors size={18} className="logo-icon" aria-hidden="true" />
            Razor<span>Cuts</span>
          </Link>

          <div className="nav-links">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={activeStyle} end={link.to === '/'} onClick={(e) => handleLinkClick(e, link.to)}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="nav-actions">
            <a
              href="tel:+18436288468"
              className="nav-phone-link"
              aria-label="Call (843) 628-8468"
            >
              <Phone size={13} aria-hidden="true" />
              <span>(843) 628-8468</span>
            </a>
            <a
              href={BOOKSY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-nav"
            >
              Book Now
            </a>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-drawer"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/* Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="drawer-overlay"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="drawer-header">
          <Link to="/" className="nav-brand" aria-hidden="true" onClick={(e) => { setMobileMenuOpen(false); handleLinkClick(e, '/'); }}>
            <Scissors size={17} className="logo-icon" />
            Razor<span>Cuts</span>
          </Link>
          <button
            className="close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <nav className="drawer-links" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={activeStyle}
              end={link.to === '/'}
              onClick={(e) => { setMobileMenuOpen(false); handleLinkClick(e, link.to); }}
            >
              {link.label}
            </NavLink>
          ))}

          <a
            href={BOOKSY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="btn btn-primary drawer-cta"
          >
            <Calendar size={14} aria-hidden="true" />
            Book an Appointment
          </a>
          <a
            href="tel:+18436288468"
            onClick={() => setMobileMenuOpen(false)}
            className="btn btn-secondary drawer-call"
          >
            <Phone size={14} aria-hidden="true" />
            (843) 628-8468
          </a>
        </nav>
      </div>
    </>
  );
};

export default Navbar;

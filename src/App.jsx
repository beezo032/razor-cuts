import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Calendar, Phone, Navigation } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Team from './pages/Team';
import Reviews from './pages/Reviews';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import './App.css';

const BOOKSY_URL = 'https://booksy.com';
const DIRECTIONS_URL = 'https://maps.google.com/maps?daddr=5+S+Alliance+Dr+%23+B,+Goose+Creek,+SC+29445';

// Helper component to scroll window to top on route switch
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Global App wrapper
function App() {
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowFloatingCta(window.scrollY > 350);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        
        {/* Navigation bar across pages */}
        <Navbar />

        {/* Dynamic Route Switcher */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/team" element={<Team />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Global footer */}
        <Footer />

        {/* Desktop Floating Book CTA */}
        <a
          href={BOOKSY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`desktop-floating-cta ${showFloatingCta ? 'visible' : ''}`}
          aria-label="Book an appointment on Booksy"
        >
          <Calendar size={16} aria-hidden="true" />
          <span>Book Now</span>
        </a>

        {/* Mobile Sticky Bar (Call / Directions / Book) */}
        <div className="mobile-sticky-cta" role="navigation" aria-label="Quick actions">
          <a
            href="tel:+18436288468"
            className="mobile-cta-btn mobile-cta-call"
            aria-label="Call Razor Cuts"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-cta-btn mobile-cta-directions"
            aria-label="Get directions to Razor Cuts"
          >
            <Navigation size={15} aria-hidden="true" />
            <span>Directions</span>
          </a>
          <a
            href={BOOKSY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-cta-btn mobile-cta-book"
            aria-label="Book an appointment on Booksy"
          >
            <Calendar size={15} aria-hidden="true" />
            <span>Book</span>
          </a>
        </div>

      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Scissors, Home, Calendar, Phone } from 'lucide-react';

const BOOKSY_URL = 'https://booksy.com';

const NotFound = () => {
  return (
    <div className="page-fade-in">
      <SEO
        title="Page Not Found (404)"
        description="The page you are looking for does not exist. Return home or schedule an appointment with Razor Cuts Barbershop."
      />

      <section style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-bg-primary)',
        position: 'relative',
        overflow: 'hidden',
        padding: '8rem 0 5rem'
      }}>
        {/* Film grain texture */}
        <div className="hero-grain" style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n' x='0' y='0'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.02,
          pointerEvents: 'none',
          zIndex: 1
        }} aria-hidden="true" />

        <div className="container text-center" style={{ position: 'relative', zIndex: 2 }}>
          <Scissors size={48} style={{ color: 'var(--color-accent-red)', marginBottom: '2rem' }} className="reveal" />
          
          <h1 className="section-heading" style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', margin: 0, lineHeight: 1 }}>
            404
          </h1>
          
          <h2 style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#fff', margin: '1rem 0 1.5rem 0' }}>
            Page Not Found
          </h2>
          
          <p className="section-subtitle" style={{ maxWidth: '480px', margin: '0 auto 3rem' }}>
            Oops! The chair you are looking for isn&rsquo;t in our shop. Let&rsquo;s get you back on track to looking dapper.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary" style={{ gap: '0.5rem' }}>
              <Home size={14} aria-hidden="true" /> Return Home
            </Link>
            <a
              href={BOOKSY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ gap: '0.5rem' }}
            >
              <Calendar size={14} aria-hidden="true" /> Book on Booksy
            </a>
            <a
              href="tel:+18436288468"
              className="btn btn-red"
              style={{ gap: '0.5rem' }}
            >
              <Phone size={14} aria-hidden="true" /> Call the Shop
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;

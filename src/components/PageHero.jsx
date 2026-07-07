import React from 'react';

const PageHero = ({ title, subtitle, pretitle }) => {
  return (
    <header className="page-hero" style={{
      position: 'relative',
      padding: '5.5rem 0 3rem',
      backgroundColor: 'var(--color-bg-secondary)',
      borderBottom: '1px solid var(--color-border-subtle)',
      overflow: 'hidden'
    }} role="banner">
      {/* Film grain texture */}
      <div className="hero-grain" style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n' x='0' y='0'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        opacity: 0.02,
        pointerEvents: 'none',
        zIndex: 1
      }} aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {pretitle && (
          <span className="section-pretitle" style={{ display: 'inline-flex', marginBottom: '0.75rem' }}>
            {pretitle}
          </span>
        )}
        
        <h1 className="section-heading" style={{
          margin: 0,
          fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          color: '#fff'
        }}>
          {title}
        </h1>
        
        {subtitle && (
          <p className="section-subtitle" style={{
            margin: '0.85rem 0 0 0',
            textAlign: 'left',
            maxWidth: '600px',
            fontSize: '0.98rem',
            lineHeight: 1.65,
            color: 'var(--color-text-secondary)'
          }}>
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
};

export default PageHero;

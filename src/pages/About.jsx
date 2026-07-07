import React, { useEffect } from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import CTASection from '../components/CTASection';
import { Award, ShieldCheck, Heart, Sparkles, Compass } from 'lucide-react';

const About = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    const elements = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .stagger-children'
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);



  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "BarberShop",
      "name": "Razor Cuts Barbershop and Beauty Salon",
      "image": "https://razorcutsgoosecreek.com/images/experience_main.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "5 S Alliance Dr #B",
        "addressLocality": "Goose Creek",
        "addressRegion": "SC",
        "postalCode": "29445",
        "addressCountry": "US"
      }
    }
  };

  const values = [
    {
      icon: <Award size={20} aria-hidden="true" />,
      title: 'Craftsmanship First',
      desc: 'We never rush. Every fade, shave, and trim is performed with absolute precision and respect for the traditional barbering craft.'
    },
    {
      icon: <ShieldCheck size={20} aria-hidden="true" />,
      title: 'Sanitation Excellence',
      desc: 'Our tools are dynamically sanitized between clients. We exceed state hygiene guidelines to ensure a pristine grooming environment.'
    },
    {
      icon: <Heart size={20} aria-hidden="true" />,
      title: 'Community-Driven',
      desc: "We serve Goose Creek, Hanahan, Ladson, and Moncks Corner families. We support local events, charities, and our Lowcountry neighbors."
    },
    {
      icon: <Compass size={20} aria-hidden="true" />,
      title: 'Honest Consultations',
      desc: 'We take the time to understand your lifestyle, head shape, and hair texture to craft a look that lasts after you walk out.'
    }
  ];

  const timelineEvents = [
    {
      year: '2015',
      title: 'The Foundation',
      desc: 'Founded by Marcus Vance with a singular chair and a mission to preserve classic straight-razor grooming in Goose Creek.'
    },
    {
      year: '2018',
      title: 'Expanding the Sanctuary',
      desc: 'Expanded the shop, adding a complimentary beverage lounge, custom leather chairs, and bringing Sofia Russo onto the team.'
    },
    {
      year: '2021',
      title: 'Community Hub',
      desc: 'Recognized locally for charity haircuts and supporting community youth programs across Berkeley County.'
    },
    {
      year: '2026',
      title: 'A Premium Legacy',
      desc: 'Upgraded to a digital-first client booking system on Booksy while maintaining old-school luxury and craftsmanship.'
    }
  ];

  return (
    <div className="page-fade-in">
      <SEO
        title="Our Story &amp; Values"
        description="Learn about Razor Cuts Barbershop and Beauty Salon in Goose Creek, SC. Discover our mission, master barbers, timeline, and devotion to grooming craftsmanship."
        schema={aboutSchema}
      />

      <PageHero
        title="Our Story &amp; Craft"
        pretitle="The Sanctuary"
        subtitle="Step into a heritage of grooming excellence, where every haircut is an experience, not a chore."
      />

      {/* Main Narrative */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="experience-grid">
            <div className="experience-info reveal-left">
              <span className="section-pretitle">Who We Are</span>
              <h2 className="section-heading">
                We Reject the Rush of Discount Salons.
              </h2>
              <p className="experience-desc">
                Razor Cuts was built on a simple promise: to provide a sanctuary where gentleman can slow down, enjoy a complimentary local beverage, and receive grooming service from master barbers who treat their work as an art form.
              </p>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
                We combine the timeless traditions of hot lather straight-razor neck shaves with high-contrast modern fades. Our shop is welcoming, clean, and community-focused. Whether you are a regular client or walking in for the first time, your chair is waiting.
              </p>
              <div className="why-icon" style={{ display: 'inline-flex', padding: '0.5rem 1rem', width: 'auto', gap: '0.5rem', height: 'auto', borderRadius: '100px', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: 'bold' }}>
                <Sparkles size={14} className="red-text" /> EST. 2015 IN GOOSE CREEK
              </div>
            </div>

            <div className="experience-image-group reveal-right" aria-hidden="true" style={{ minHeight: '440px' }}>
              <div className="experience-img-container main-img" style={{ gridColumn: '2 / 12' }}>
                <img
                  src="/images/experience_main.png"
                  alt="Barbershop environment"
                  loading="lazy"
                  width="560"
                  height="700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="razor-divider" aria-hidden="true">
        <span className="razor-divider-mark"></span>
      </div>

      {/* Values Grid */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-secondary)', borderTop: '1px solid var(--color-border-subtle)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <div className="container">
          <div className="text-center reveal">
            <span className="section-pretitle">Our Values</span>
            <h2 className="section-heading">What We Stand For</h2>
            <p className="section-subtitle">The standard principles that guide every single service at Razor Cuts.</p>
          </div>

          <div className="why-grid stagger-children">
            {values.map((val, idx) => (
              <div key={idx} className="why-card">
                <div className="why-icon">{val.icon}</div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="razor-divider" aria-hidden="true">
        <span className="razor-divider-mark"></span>
      </div>

      {/* Timeline Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="text-center reveal">
            <span className="section-pretitle">The Journey</span>
            <h2 className="section-heading">Our Timeline</h2>
            <p className="section-subtitle">How we grew into one of Berkeley County's most trusted grooming establishments.</p>
          </div>

          <div className="timeline-wrapper stagger-children" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', paddingLeft: '2rem', borderLeft: '1px solid var(--color-border-subtle)' }}>
            {timelineEvents.map((event, idx) => (
              <div key={idx} className="timeline-item" style={{ position: 'relative', marginBottom: '3rem' }}>
                <div className="timeline-dot" style={{
                  position: 'absolute',
                  left: 'calc(-2rem - 6px)',
                  top: '5px',
                  width: '11px',
                  height: '11px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-accent-red)',
                  boxShadow: '0 0 10px var(--color-red-glow)',
                  border: '2px solid var(--color-bg-primary)'
                }} />
                <span className="timeline-year" style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-accent-red)',
                  fontWeight: 'bold',
                  fontSize: '1.25rem',
                  display: 'block',
                  marginBottom: '0.45rem',
                  letterSpacing: '1px'
                }}>{event.year}</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#fff' }}>{event.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{event.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default About;

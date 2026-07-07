import React, { useEffect } from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import CTASection from '../components/CTASection';
import { Clock, Calendar } from 'lucide-react';

const BOOKSY_URL = 'https://booksy.com';

const Services = () => {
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
      '.reveal, .stagger-children'
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);



  const expandedServices = [
    {
      name: 'Classic Haircut',
      price: '$30',
      time: '30 min',
      recommendedFor: 'Traditional styles, side-parts, business crops, and scissor-only cuts.',
      maintenance: 'Every 3–4 weeks to maintain optimal structure.',
      desc: 'Precision trim using premium shears and clippers, tailored to your natural hair growth patterns. Includes a warm lather neck trim and a styling product finish.'
    },
    {
      name: 'Precision Skin Fade',
      price: '$35',
      time: '40 min',
      recommendedFor: 'Modern textured crops, slick-backs, pompadours, and high-contrast fades.',
      maintenance: 'Every 1.5–2 weeks to keep the blend razor-sharp.',
      desc: 'A seamless transition from bald skin to length on top. Meticulously blended with multiple clipper guards and finished with a foil shaver for ultimate skin closeness.'
    },
    {
      name: 'Taper Fade',
      price: '$32',
      time: '35 min',
      recommendedFor: 'Gentlemen seeking a clean edge profile while maintaining bulk around the temples and back.',
      maintenance: 'Every 2–3 weeks to avoid neck hair overgrowth.',
      desc: 'Fades only at the sideburns and neckline. A smart, conservative choice that gives a crisp outline while preserving natural weight elsewhere.'
    },
    {
      name: 'Kids Haircut',
      price: '$20',
      time: '25 min',
      recommendedFor: 'Boys aged 12 and under who want to look sharp for school or special events.',
      maintenance: 'Every 4 weeks.',
      desc: 'A gentle, patient grooming experience. Custom styling tailored to younger hair textures, finished with a friendly workspace atmosphere.'
    },
    {
      name: 'Beard Trim & Sculpting',
      price: '$25',
      time: '20 min',
      recommendedFor: 'Bearded gentlemen seeking symmetrical cheek lines, fullness reduction, and mustache shaping.',
      maintenance: 'Every 2 weeks.',
      desc: 'Trimming length, fading cheeks, styling under the chin, and straight-razor detailing. We treat your beard with custom organic oils to seal hydration.'
    },
    {
      name: 'Royal Hot Towel Shave',
      price: '$40',
      time: '35 min',
      recommendedFor: 'Gentlemen looking for old-school straight-razor luxury or a clean face experience.',
      maintenance: 'As desired; ideal before major events or weekends.',
      desc: 'Traditional straight-razor shave with pre-shave oil massage, three steaming hot towels to open pores, warm lather, and cooling facial balm.'
    },
    {
      name: 'Hair Design & Patterns',
      price: '$15+',
      time: '15+ min',
      recommendedFor: 'Adding a creative, unique statement to a clean skin fade or crop.',
      maintenance: 'Fades out in 1–2 weeks.',
      desc: 'Freehand surgical lines, geometric patterns, or custom artwork created with a precise detail trimmer and detail razor.'
    },
    {
      name: 'Razor Line Up',
      price: '$15',
      time: '15 min',
      recommendedFor: 'Keeping the neck, sideburns, and forehead edges crisp between full haircuts.',
      maintenance: 'Every 1–1.5 weeks.',
      desc: 'A quick detailing service. We edge your hairline using clippers and straight-razor neck detailing without reducing bulk on top.'
    }
  ];

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": {
      "@type": "BarberShop",
      "name": "Razor Cuts Barbershop and Beauty Salon",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "5 S Alliance Dr #B",
        "addressLocality": "Goose Creek",
        "addressRegion": "SC",
        "postalCode": "29445",
        "addressCountry": "US"
      }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Barbershop Grooming Catalog",
      "itemListElement": expandedServices.map((service, _index) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.name,
          "description": service.desc
        },
        "priceSpecification": {
          "@type": "PriceSpecification",
          "price": service.price.replace('$', '').replace('+', ''),
          "priceCurrency": "USD"
        }
      }))
    }
  };

  return (
    <div className="page-fade-in">
      <SEO
        title="Services &amp; Starting Rates"
        description="Browse our comprehensive menu of premium grooming services in Goose Creek, SC: skin fades, kids cuts, hot towel shaves, beard styling, and razor lineups."
        schema={servicesSchema}
      />

      <PageHero
        title="Grooming Menu"
        pretitle="Grooming Catalog"
        subtitle="Every service is executed with a custom consultation, straight-razor detailing, and premium products."
      />

      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="services-list-grid stagger-children">
            {expandedServices.map((service, idx) => (
              <div key={idx} className="premium-service-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <span className="service-idx" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                
                <div className="service-card-header">
                  <div>
                    <h3>{service.name}</h3>
                    <span className="service-duration">
                      <Clock size={11} aria-hidden="true" /> {service.time}
                    </span>
                  </div>
                  <div className="service-price" style={{ fontSize: '1.8rem' }}>
                    {service.price}
                  </div>
                </div>

                <p className="service-details" style={{ fontSize: '0.88rem', flexGrow: 1 }}>
                  {service.desc}
                </p>

                <div style={{
                  borderTop: '1px solid var(--color-border-subtle)',
                  paddingTop: '1rem',
                  marginTop: '1.5rem',
                  marginBottom: '1.5rem'
                }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', margin: '0 0 0.5rem 0' }}>
                    <strong>Recommended For:</strong> {service.recommendedFor}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-accent-red)', margin: 0 }}>
                    <strong>Suggested Maintenance:</strong> {service.maintenance}
                  </p>
                </div>

                <a
                  href={BOOKSY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.78rem', padding: '0.85rem' }}
                >
                  <Calendar size={13} aria-hidden="true" /> Book on Booksy
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Services;

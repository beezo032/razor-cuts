import React, { useEffect } from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import CTASection from '../components/CTASection';
import { Calendar } from 'lucide-react';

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

const Team = () => {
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



  // ⚠️ PLACEHOLDER: Replace with actual barber profiles, photos, and Instagram links
  const expandedCrew = [
    {
      name: 'Marcus Vance',
      role: 'Founder & Master Barber',
      experience: '15+ Years',
      img: '/images/barber1.png',
      specialty: 'Traditional shaves, shear sculpts, and executive hair detailing.',
      favoriteStyle: 'Low Skin Taper with a textured contour.',
      philosophy: 'Grooming is not just about cutting off hair; it is about study, geometry, and reinforcing a client\'s self-respect.',
      instagram: '[ADD_INSTAGRAM_URL]',
      bio: 'Marcus started Razor Cuts to establish a standard of traditional straight-razor care in the Lowcountry. He spends his days refining styling techniques and educating clients on healthy beard care.'
    },
    {
      name: 'Sofia Russo',
      role: 'Lead Fade Specialist',
      experience: '8+ Years',
      img: '/images/barber2.png',
      specialty: 'High-contrast skin fades, textured crop crops, and design work.',
      favoriteStyle: 'Textured crop fade with a surgical detail line.',
      philosophy: 'Precision is everything. Half a millimeter makes the difference between a clean blend and an average haircut.',
      instagram: '[ADD_INSTAGRAM_URL]',
      bio: 'Sofia trained in Chicago and brings high-energy style to Berkeley County. She specializes in skin fades, beard fades, and modern texturing techniques for all hair types.'
    }
  ];

  const teamSchema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "mainEntity": {
      "@type": "ItemList",
      "name": "Razor Cuts Master Barbers",
      "numberOfItems": expandedCrew.length,
      "itemListElement": expandedCrew.map((barber, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Person",
          "name": barber.name,
          "jobTitle": barber.role,
          "image": barber.img,
          "description": barber.bio
        }
      }))
    }
  };

  return (
    <div className="page-fade-in">
      <SEO
        title="Meet Our Master Barbers"
        description="Get to know the master barbers at Razor Cuts in Goose Creek, SC. Learn about their experience, styling specialties, and professional philosophy."
        schema={teamSchema}
      />

      <PageHero
        title="Meet Our Barbers"
        pretitle="The Chairs"
        subtitle="Licensed professionals devoted to historical craftsmanship, clean fades, and community trust."
      />

      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="crew-grid stagger-children">
            {expandedCrew.map((barber, idx) => (
              <div key={idx} className="crew-card">
                <div className="crew-image-wrapper">
                  <img
                    src={barber.img}
                    alt={`${barber.name} - ${barber.role}`}
                    className="crew-img"
                    loading="lazy"
                    width="400"
                    height="500"
                  />
                  <div className="crew-social-overlay">
                    <a
                      href={barber.instagram.startsWith('[') ? '#' : barber.instagram}
                      className="crew-social-btn"
                      aria-label={`Follow ${barber.name} on Instagram`}
                      rel="noopener noreferrer"
                      {...(barber.instagram.startsWith('[') ? {} : { target: '_blank' })}
                    >
                      <Instagram size={15} aria-hidden="true" />
                      <span>View Instagram</span>
                    </a>
                  </div>
                </div>
                
                <div className="crew-details">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                    <h3 style={{ margin: 0 }}>{barber.name}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-heading)' }}>
                      {barber.experience} Exp
                    </span>
                  </div>
                  <span className="crew-title">{barber.role}</span>
                  <p className="crew-bio">{barber.bio}</p>
                  
                  <div style={{
                    borderTop: '1px solid var(--color-border-subtle)',
                    paddingTop: '1.25rem',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem'
                  }}>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                      <strong>Specialty:</strong> {barber.specialty}
                    </p>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                      <strong>Favorite Style:</strong> {barber.favoriteStyle}
                    </p>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', margin: 0, fontStyle: 'italic', borderLeft: '2.5px solid var(--color-accent-red)', paddingLeft: '0.65rem' }}>
                      &ldquo;{barber.philosophy}&rdquo;
                    </p>
                  </div>

                  <a
                    href={BOOKSY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary crew-book-btn"
                    style={{ gap: '0.5rem', justifyContent: 'center' }}
                  >
                    <Calendar size={13} aria-hidden="true" /> Book with {barber.name.split(' ')[0]}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Team;

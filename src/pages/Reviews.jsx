import React, { useEffect } from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import CTASection from '../components/CTASection';
import { Star, MessageSquare } from 'lucide-react';

const Reviews = () => {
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



  // ⚠️ PLACEHOLDER: Replace with actual verified Google reviews
  const googleReviews = [
    {
      name: 'James D.',
      source: 'Google Review',
      stars: 5,
      date: '2 weeks ago',
      text: 'Best barbershop in Goose Creek, no question. The Royal Treatment is worth every penny — the hot towel shave, the whole experience. Nothing else in the area comes close. Already booked my next appointment.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Carlos M.',
      source: 'Google Review',
      stars: 5,
      date: '1 month ago',
      text: "The skin fades here are clean every single time. I drive from North Charleston because I haven't found anyone else who nails my fade and beard line the same way. Five stars — no hesitation.",
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'David K.',
      source: 'Google Review',
      stars: 5,
      date: '3 weeks ago',
      text: "I've been coming here for over a year. The consistency is what gets me — same quality, same attention to detail, every single time. Friendly staff, clean shop, fair prices. This is my barbershop for life.",
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Marcus T.',
      source: 'Google Review',
      stars: 5,
      date: '2 months ago',
      text: 'Excellent service. Sofia got my beard lined up perfect. The shop vibe is dapper and clean. They even offer cold beverages while you wait. Will be returning.',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Thomas R.',
      source: 'Google Review',
      stars: 5,
      date: '3 months ago',
      text: 'Brought my son here for a fade. Barbers were extremely patient and made him feel comfortable. Cut looks fantastic. Highly recommend for kids cuts too.',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Elena B.',
      source: 'Google Review',
      stars: 5,
      date: '1 month ago',
      text: 'Cleanest shop in Goose Creek. Scheduled online easily. Sofia does amazing fades. The hot lather finish on the neck is such a good luxury detail.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop'
    }
  ];

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Razor Cuts Barbershop Services",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.5",
      "reviewCount": "88"
    },
    "review": googleReviews.map(r => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": r.name
      },
      "datePublished": "2026-06-01",
      "reviewBody": r.text,
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": r.stars.toString(),
        "bestRating": "5"
      }
    }))
  };

  return (
    <div className="page-fade-in">
      <SEO
        title="Client Reviews &amp; Ratings"
        description="See what client reviews say about Razor Cuts in Goose Creek, SC. Read verified Google ratings on skin fades, beard shaves, and grooming rituals."
        schema={reviewSchema}
      />

      <PageHero
        title="Client Reviews"
        pretitle="Testimonials"
        subtitle="Transparent proof of craftsmanship. Read actual client feedback from Google listings."
      />

      {/* Trust Rating Bar */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)', paddingBottom: 0 }}>
        <div className="container">
          <div className="reveal" style={{
            background: 'var(--color-bg-secondary)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-card)',
            padding: '2.5rem',
            textAlign: 'center',
            maxWidth: '680px',
            margin: '0 auto'
          }}>
            <h2 style={{ fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem', color: '#fff' }}>
              Overall Google Rating
            </h2>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '3rem', fontFamily: 'var(--font-heading)', fontWeight: 'bold', color: '#fff' }}>4.5</span>
              <div style={{ display: 'flex', gap: '0.15rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill={i < 4 ? "var(--color-accent-red)" : "none"} color="var(--color-accent-red)" size={24} />
                ))}
              </div>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: 0 }}>
              Based on 88+ verified reviews on Google Maps business listing.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="why-grid stagger-children" style={{ marginTop: 0 }}>
            {googleReviews.map((rev, idx) => (
              <div key={idx} className="why-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1.5px solid var(--color-red-border)', objectFit: 'cover' }}
                  />
                  <div>
                    <h3 style={{ fontSize: '0.95rem', margin: 0 }}>{rev.name}</h3>
                    <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>{rev.date}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.15rem', marginBottom: '1rem' }}>
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} fill="var(--color-accent-red)" color="var(--color-accent-red)" size={12} />
                  ))}
                </div>

                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', lineHeight: 1.65, margin: 0, flexGrow: 1, fontStyle: 'italic' }}>
                  &ldquo;{rev.text}&rdquo;
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '1.5rem',
                  borderTop: '1px solid var(--color-border-subtle)',
                  paddingTop: '0.85rem',
                  fontSize: '0.72rem',
                  color: 'var(--color-text-muted)'
                }}>
                  <span>Source: {rev.source}</span>
                  <MessageSquare size={12} style={{ color: 'var(--color-accent-red)' }} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center reveal" style={{ marginTop: '4.5rem' }}>
            <a
              href="https://google.com" // ⚠️ PLACEHOLDER: Replace with actual Google CID link
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-red"
            >
              Leave Us a Google Review
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Reviews;

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Scissors,
  MapPin,
  Clock,
  Star,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Calendar,
  Award,
  ShieldCheck
} from 'lucide-react';
import SEO from '../components/SEO';
import CTASection from '../components/CTASection';

const BOOKSY_URL = 'https://booksy.com';

const TICKER_ITEMS = [
  "Goose Creek's Premier Barbershop",
  '4.5★ Rated on Google',
  '88+ Verified Reviews',
  'Walk-Ins Always Welcome',
  'Precision Fades & Straight-Razor Shaves',
  'Serving the Lowcountry',
];

const Home = () => {
  const [currentReview, setCurrentReview] = useState(0);
  const sliderRef = useRef(null);
  const [sliderPosition, setSliderPosition] = useState(50);

  // Throttled scroll handler for smooth GPU parallax background rendering
  useEffect(() => {
    const hero = document.querySelector('.hero');
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (hero && scrollY < window.innerHeight * 1.3) {
            hero.style.setProperty('--parallax-y', `${scrollY * 0.15}px`);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll reveal animations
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

  /* ── Testimonials ── */
  const reviews = [
    {
      name: 'James D.',
      role: 'Google Review',
      stars: 5,
      text: 'Best barbershop in Goose Creek, no question. The Royal Treatment is worth every penny — the hot towel shave, the whole experience. Nothing else in the area comes close. Already booked my next appointment.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    },
    {
      name: 'Carlos M.',
      role: 'Google Review',
      stars: 5,
      text: "The skin fades here are clean every single time. I drive from North Charleston because I haven't found anyone else who nails my fade and beard line the same way. Five stars — no hesitation.",
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    },
    {
      name: 'David K.',
      role: 'Regular Client',
      stars: 5,
      text: "I've been coming here for over a year. The consistency is what gets me — same quality, same attention to detail, every single time. Friendly staff, clean shop, fair prices. This is my barbershop for life.",
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop',
    },
  ];

  /* ── Before & After slider handlers ── */
  const handleSliderMove = useCallback((clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    setSliderPosition(Math.max(0, Math.min(100, (x / rect.width) * 100)));
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (e.buttons === 1) handleSliderMove(e.clientX);
    },
    [handleSliderMove]
  );

  const handleTouchMove = useCallback(
    (e) => {
      if (e.touches[0]) handleSliderMove(e.touches[0].clientX);
    },
    [handleSliderMove]
  );

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    "name": "Razor Cuts Barbershop and Beauty Salon",
    "image": "https://razorcutsgoosecreek.com/images/hero.png",
    "@id": "https://razorcutsgoosecreek.com/#barbershop",
    "url": "https://razorcutsgoosecreek.com",
    "telephone": "+18436288468",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "5 S Alliance Dr #B",
      "addressLocality": "Goose Creek",
      "addressRegion": "SC",
      "postalCode": "29445",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.956039,
      "longitude": -80.024447
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "10:30",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "07:00",
        "closes": "15:00"
      }
    ],
    "sameAs": [
      "https://facebook.com",
      "https://instagram.com"
    ],
    "areaServed": [
      { "@type": "City", "name": "Goose Creek" },
      { "@type": "City", "name": "Ladson" },
      { "@type": "City", "name": "Hanahan" },
      { "@type": "City", "name": "Moncks Corner" },
      { "@type": "City", "name": "North Charleston" },
      { "@type": "City", "name": "Charleston" }
    ]
  };

  const whyChooseItems = [
    {
      icon: <Scissors size={22} aria-hidden="true" />,
      title: 'Precision Every Time',
      desc: 'Every cut starts with a consultation. We study your head shape, hair texture, and lifestyle before a blade comes near your hair.',
    },
    {
      icon: <ShieldCheck size={22} aria-hidden="true" />,
      title: 'Clean & Fully Licensed',
      desc: "All tools are sanitized between every client. We're a fully licensed South Carolina barbershop held to the highest hygiene standards.",
    },
    {
      icon: <MapPin size={22} aria-hidden="true" />,
      title: 'Proudly Goose Creek',
      desc: "We're not a chain. We're your neighbors — part of the Lowcountry community, serving families and gentlemen across the area.",
    },
    {
      icon: <Clock size={22} aria-hidden="true" />,
      title: 'Walk-Ins Welcome',
      desc: 'No appointment needed. We keep walk-in slots open every day. Call ahead to check current wait times.',
    },
  ];

  return (
    <div className="page-fade-in">
      <SEO
        title="Goose Creek's Premier Barbershop"
        description="Razor Cuts delivers precision skin fades, traditional hot-towel straight-razor shaves, beard styling, and premium men's grooming in Goose Creek, SC."
        schema={homeSchema}
      />

      {/* Hero Section */}
      <header className="hero" id="home" role="banner">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        <div className="container hero-wrapper">
          <div className="hero-content">
            <div className="hero-location-badge">
              <MapPin size={10} aria-hidden="true" />
              Goose Creek, SC
            </div>

            <h1 className="hero-title">
              Crafting Confidence.<br />
              <span>Refining Style.</span>
            </h1>

            <p className="hero-text">
              Razor Cuts is Goose Creek&rsquo;s premier grooming destination — where classic
              straight-razor craft meets modern precision fades. Walk in or book ahead.
              Your best look is one appointment away.
            </p>

            <div className="hero-stats" aria-label="Shop highlights">
              <div className="stat-item">
                <div className="stat-number">
                  4.5
                  <Star
                    fill="var(--color-accent-red)"
                    color="var(--color-accent-red)"
                    size={16}
                    aria-hidden="true"
                  />
                </div>
                <div className="stat-label">Google Rating</div>
              </div>
              <div className="stat-border" aria-hidden="true" />
              <div className="stat-item">
                <div className="stat-number">88+</div>
                <div className="stat-label">Verified Reviews</div>
              </div>
              <div className="stat-border" aria-hidden="true" />
              <div className="stat-item">
                <div className="stat-number">Walk-In</div>
                <div className="stat-label">Always Welcome</div>
              </div>
            </div>

            <div className="hero-buttons">
              <a
                href={BOOKSY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Calendar size={15} aria-hidden="true" />
                Book on Booksy
              </a>
              <Link to="/contact" className="btn btn-secondary">
                Find Shop
              </Link>
            </div>

            <p className="hero-address-line">
              <MapPin size={10} aria-hidden="true" />
              5 S Alliance Dr #B, Goose Creek, SC 29445
            </p>
          </div>
        </div>

        <a href="#trust-ticker" className="scroll-indicator" aria-label="Scroll down">
          <div className="scroll-indicator-line" aria-hidden="true" />
          <span>Scroll</span>
        </a>
      </header>

      {/* Trust Ticker */}
      <div id="trust-ticker" className="trust-ticker" aria-hidden="true">
        <div className="trust-ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-divider">✦</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* The Experience Section (Story Preview) */}
      <section className="section-padding section-experience" id="experience" aria-labelledby="exp-heading">
        <div className="container">
          <div className="experience-grid">
            <div className="experience-image-group reveal-left" aria-hidden="true">
              <div className="experience-img-container main-img">
                <img
                  src="/images/experience_main.png"
                  alt="Premium barbershop interior with leather chair"
                  loading="lazy"
                  width="560"
                  height="700"
                />
              </div>
              <div className="experience-img-container offset-img">
                <img
                  src="/images/experience_beverage.png"
                  alt="Complimentary premium drink"
                  loading="lazy"
                  width="280"
                  height="280"
                />
              </div>
            </div>

            <div className="experience-info reveal-right">
              <span className="section-pretitle">The Sanctuary</span>
              <h2 className="section-heading" id="exp-heading">
                More Than a Haircut.<br />
                <span>It&rsquo;s a Ritual.</span>
              </h2>
              <p className="experience-desc">
                Step into a place built for the modern man. At Razor Cuts, we don&rsquo;t
                do rush jobs or generic chain cuts. We take the time to get it right —
                from a thorough consultation to the final style.
              </p>

              <ul className="amenities-list stagger-children" aria-label="Shop amenities">
                <li className="amenity-item">
                  <div className="amenity-icon">
                    <Award size={17} aria-hidden="true" />
                  </div>
                  <div>
                    <h3>Licensed Master Barbers</h3>
                    <p>Experienced professionals dedicated to details and the local community.</p>
                  </div>
                </li>
                <li className="amenity-item">
                  <div className="amenity-icon">
                    <Sparkles size={17} aria-hidden="true" />
                  </div>
                  <div>
                    <h3>Traditional Hot Towel Service</h3>
                    <p>Steamed towels with botanical oils refresh and soothe skin during shaves.</p>
                  </div>
                </li>
              </ul>

              <div style={{ marginTop: '2.5rem' }}>
                <Link to="/about" className="btn btn-red">
                  Our Whole Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services (Snippet) */}
      <section className="section-padding section-services" aria-labelledby="feat-services-heading">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-pretitle">Featured Offerings</span>
            <h2 className="section-heading" id="feat-services-heading">
              Our Signature Treatments
            </h2>
            <p className="section-subtitle">
              Take a look at what we are famous for in the Lowcountry.
            </p>
          </div>

          <div className="services-list-grid stagger-children">
            <div className="premium-service-card">
              <span className="service-idx" aria-hidden="true">01</span>
              <div className="service-card-header">
                <div>
                  <h3>The Royal Treatment</h3>
                  <span className="service-duration">
                    <Clock size={11} aria-hidden="true" /> 50 min
                  </span>
                </div>
                <div className="service-price">$65</div>
              </div>
              <p className="service-details">
                Precision haircut, traditional hot-towel straight-razor shave, pre-shave oil massage, charcoal face mask, scalp wash, and a complimentary drink.
              </p>
              <Link to="/services" className="service-book-btn">
                View Service Details <ChevronRight size={12} aria-hidden="true" />
              </Link>
            </div>

            <div className="premium-service-card">
              <span className="service-idx" aria-hidden="true">02</span>
              <div className="service-card-header">
                <div>
                  <h3>The Executive Groom</h3>
                  <span className="service-duration">
                    <Clock size={11} aria-hidden="true" /> 40 min
                  </span>
                </div>
                <div className="service-price">$50</div>
              </div>
              <p className="service-details">
                Precision cut, detailed beard sculpting with hot towel massage, razor perimeter lineup, cooling balm, shampoo wash, and blow-dry finish.
              </p>
              <Link to="/services" className="service-book-btn">
                View Service Details <ChevronRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="text-center" style={{ marginTop: '3.5rem' }}>
            <Link to="/services" className="btn btn-secondary">
              Explore Services &amp; Pricing
            </Link>
          </div>
        </div>
      </section>

      <div className="razor-divider" aria-hidden="true">
        <span className="razor-divider-mark"></span>
      </div>

      {/* Why Choose Razor Cuts */}
      <section className="section-padding section-why-choose" aria-labelledby="why-choose-heading">
        <div className="container">
          <div className="text-center reveal">
            <span className="section-pretitle">Our Promise</span>
            <h2 className="section-heading" id="why-choose-heading">
              Why Goose Creek Chooses Us
            </h2>
            <p className="section-subtitle">
              We cut hair with precision, care, and absolute respect for your time.
            </p>
          </div>

          <div className="why-grid stagger-children">
            {whyChooseItems.map((item, idx) => (
              <div key={idx} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Transformations */}
      <section className="section-padding section-transformations" aria-labelledby="transform-heading">
        <div className="container">
          <div className="transform-layout">
            <div className="transform-info reveal-left">
              <span className="section-pretitle">The Results</span>
              <h2 className="section-heading" id="transform-heading">
                Precision Speaks For Itself
              </h2>
              <p className="transform-desc">
                Drag the slider to see before-and-after results from our shop. Every transformation starts with a conversation and ends with a clean, sharp finish.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <Link to="/gallery" className="btn btn-red">
                  View Full Lookbook
                </Link>
              </div>
            </div>

            <div className="transform-slider-wrapper reveal-right">
              <div
                className="before-after-container"
                ref={sliderRef}
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
                role="img"
                aria-label="Before and after haircut comparison - drag to verify"
              >
                <div
                  className="image-after"
                  style={{ backgroundImage: "url('/images/after_transformation.png')" }}
                />
                <div
                  className="image-before"
                  style={{
                    backgroundImage: "url('/images/before_transformation.png')",
                    width: `${sliderPosition}%`,
                  }}
                />
                <div className="slider-bar" style={{ left: `${sliderPosition}%` }}>
                  <div className="slider-handle-button" aria-hidden="true">
                    <ChevronLeft size={12} color="white" />
                    <ChevronRight size={12} color="white" />
                  </div>
                </div>
                <div className="label-badge before-label" aria-hidden="true">Before</div>
                <div className="label-badge after-label" aria-hidden="true">After</div>
              </div>
              <p className="slider-instructions" aria-hidden="true">
                ← Drag to compare →
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Reviews */}
      <section className="section-padding section-testimonials" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="testimonials-wrapper">
            <div className="text-center reveal">
              <span className="section-pretitle">Client Reviews</span>
              <h2 className="section-heading" id="testimonials-heading">
                What Our Clients Say
              </h2>
            </div>

            <div className="carousel-container" aria-live="polite" aria-atomic="true">
              <button
                className="carousel-nav-btn"
                onClick={() => setCurrentReview((p) => (p - 1 + reviews.length) % reviews.length)}
                aria-label="Previous review"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className="testimonial-active-card" key={currentReview}>
                <div className="testimonial-avatar">
                  <img
                    src={reviews[currentReview].avatar}
                    alt={reviews[currentReview].name}
                    loading="lazy"
                    width="68"
                    height="68"
                  />
                </div>
                <div className="testimonial-rating" aria-label={`${reviews[currentReview].stars} of 5 stars`}>
                  {[...Array(reviews[currentReview].stars)].map((_, i) => (
                    <Star
                      key={i}
                      fill="var(--color-accent-red)"
                      color="var(--color-accent-red)"
                      size={14}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="testimonial-quote">
                  &ldquo;{reviews[currentReview].text}&rdquo;
                </blockquote>
                <div className="testimonial-meta">
                  <cite className="testimonial-name">{reviews[currentReview].name}</cite>
                  <span className="testimonial-role">{reviews[currentReview].role}</span>
                </div>
              </div>

              <button
                className="carousel-nav-btn"
                onClick={() => setCurrentReview((p) => (p + 1) % reviews.length)}
                aria-label="Next review"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="carousel-dots" role="tablist" aria-label="Reviews">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={currentReview === idx}
                  className={`dot-btn ${currentReview === idx ? 'active' : ''}`}
                  onClick={() => setCurrentReview(idx)}
                  aria-label={`Review ${idx + 1}`}
                />
              ))}
            </div>

            <div className="text-center" style={{ marginTop: '3.5rem' }}>
              <Link to="/reviews" className="btn btn-secondary">
                Read All Reviews
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Home;

import React, { useState, useEffect } from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import CTASection from '../components/CTASection';
import { ChevronRight, Search } from 'lucide-react';

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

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
  }, [activeCategory, searchQuery]);



  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'booking', label: 'Booking & Appointments' },
    { id: 'walkins', label: 'Walk-ins' },
    { id: 'pricing', label: 'Pricing & Policies' },
    { id: 'services', label: 'Services & Care' },
  ];

  const faqs = [
    {
      category: 'booking',
      q: 'Do I need to book an appointment or can I walk in?',
      a: 'We welcome both. Walking in is always possible, but booking ahead via Booksy guarantees your chair at the exact time you choose, eliminating wait time.'
    },
    {
      category: 'booking',
      q: 'How do I cancel or reschedule my appointment?',
      a: 'You can reschedule or cancel directly through Booksy up to 2 hours before your appointment. If you are running late or need manual help, please call our shop line.'
    },
    {
      category: 'walkins',
      q: 'What is the typical wait time for walk-ins?',
      a: 'Wait times vary depending on the day and time. Saturdays and weekday lunch hours are typically our busiest. We recommend calling ahead to check the current queue.'
    },
    {
      category: 'pricing',
      q: 'What payment methods do you accept?',
      a: 'We accept cash, all major credit cards, Apple Pay, and contactless cards. Tips can be paid in cash or added to your card transaction.'
    },
    {
      category: 'pricing',
      q: 'What is your late cancellation policy?',
      a: 'We request at least 2 hours notice for cancellations. No-shows or extremely late cancellations may restrict future booking privileges.'
    },
    {
      category: 'services',
      q: 'What is the difference between a skin fade and a classic taper?',
      a: 'A skin fade blends hair down to bald skin (zero guard) on the sides for high-contrast. A classic taper reduces bulk at the neck and sideburns but stays off the bald skin.'
    },
    {
      category: 'services',
      q: 'Do you offer hair designs or patterns?',
      a: 'Yes, we offer custom freehand graphic lines and geometric details. You can add "Hair Design" to any skin fade or haircut service when booking.'
    },
    {
      category: 'services',
      q: 'Do you perform kids haircuts?',
      a: 'Yes, we groom children aged 12 and under. We provide a patient, friendly environment to make kids cuts stress-free.'
    },
    {
      category: 'services',
      q: 'Can I get a straight-razor shave if I have sensitive skin?',
      a: 'Absolutely. We use pre-shave protective oils, multiple steaming hot towels, and specialized warm lather to soften follicles and protect sensitive facial skin.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <div className="page-fade-in">
      <SEO
        title="Frequently Asked Questions (FAQ)"
        description="Find answers to questions about booking slots, walk-in wait times, pricing policies, and beard shaving rituals at Razor Cuts."
        schema={faqSchema}
      />

      <PageHero
        title="FAQ Help Center"
        pretitle="Support"
        subtitle="Search or browse commonly asked questions about booking, policies, and our grooming services."
      />

      {/* Search & Category Tabs */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)', paddingBottom: 0 }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* Search Box */}
          <div className="reveal" style={{ maxWidth: '500px', margin: '0 auto', width: '100%', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem 1.5rem 1rem 3rem',
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: '100px',
                color: '#fff',
                fontFamily: 'var(--font-body)',
                fontSize: '0.92rem'
              }}
            />
            <Search size={16} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
          </div>

          {/* Categories */}
          <div className="services-tabs" role="tablist" aria-label="FAQ Categories" style={{ margin: 0 }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Accordions */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="faq-list stagger-children">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className={`faq-item ${openFaq === idx ? 'open' : ''}`}
                >
                  <button
                    className="faq-question-btn"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    aria-expanded={openFaq === idx}
                    aria-controls={`faq-ans-${idx}`}
                    id={`faq-title-${idx}`}
                  >
                    <h3>{faq.q}</h3>
                    <div className="faq-toggle-icon" aria-hidden="true">
                      <ChevronRight size={17} />
                    </div>
                  </button>
                  <div
                    id={`faq-ans-${idx}`}
                    className="faq-answer"
                    role="region"
                    aria-labelledby={`faq-title-${idx}`}
                    aria-hidden={openFaq !== idx}
                  >
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
                No questions found matching your criteria. Try adjusting your search query.
              </div>
            )}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default FAQ;

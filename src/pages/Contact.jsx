import React, { useState, useEffect } from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import { MapPin, Phone, Clock, Navigation, Calendar, ShieldCheck, HelpCircle } from 'lucide-react';

const BOOKSY_URL = 'https://booksy.com';
const DIRECTIONS_URL = 'https://maps.google.com/maps?daddr=5+S+Alliance+Dr+%23+B,+Goose+Creek,+SC+29445';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'The Royal Treatment ($65)',
    barber: 'Any Available (Fastest)',
    date: '',
    time: '',
    message: '',
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect form backend
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 6000);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'The Royal Treatment ($65)',
      barber: 'Any Available (Fastest)',
      date: '',
      time: '',
      message: '',
    });
  };



  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "BarberShop",
      "name": "Razor Cuts Barbershop and Beauty Salon",
      "telephone": "+18436288468",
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

  return (
    <div className="page-fade-in">
      <SEO
        title="Contact Us &amp; Booking Hours"
        description="Get coordinates, map directions, contact numbers, and parking details for Razor Cuts Barbershop in Goose Creek, SC. Submit appointment requests."
        schema={contactSchema}
      />

      <PageHero
        title="Get in Touch"
        pretitle="Coordinates"
        subtitle="Call our master barbers, get driving directions, check parking details, or request an appointment."
      />

      {/* Main Info Columns */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="booking-form-wrapper">
            
            {/* Info Panel */}
            <div className="booking-form-info reveal-left">
              <span className="section-pretitle">Info Panel</span>
              <h2 className="section-heading">Contact Channels</h2>
              <p>We are conveniently situated at the Alliance business park in Goose Creek.</p>

              <div className="booking-quick-contacts">
                <div className="quick-contact-item">
                  <Phone size={15} className="red-text" aria-hidden="true" />
                  <div>
                    <span>Phone Call</span>
                    <strong><a href="tel:+18436288468">(843) 628-8468</a></strong>
                  </div>
                </div>

                <div className="quick-contact-item">
                  <MapPin size={15} className="red-text" aria-hidden="true" />
                  <div>
                    <span>Address</span>
                    <strong>5 S Alliance Dr #B, Goose Creek, SC</strong>
                  </div>
                </div>

                <div className="quick-contact-item">
                  <Clock size={15} className="red-text" aria-hidden="true" />
                  <div>
                    <span>Hours</span>
                    <strong>Mon–Fri 10:30–6 | Sat 7–3</strong>
                  </div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#fff', marginBottom: '0.5rem' }}>
                  Parking Info
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.6 }}>
                  Free, spacious parking is available directly in front of Suite B. You can easily find spots at any hour of the day.
                </p>
              </div>

              <div className="booksy-badge-box">
                <a
                  href={BOOKSY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  <Calendar size={14} aria-hidden="true" /> Book Instantly via Booksy
                </a>
              </div>
            </div>

            {/* Form */}
            <form
              className="booking-form reveal-right"
              onSubmit={handleSubmit}
              aria-label="Contact and appointment request form"
              noValidate
            >
              {submitSuccess && (
                <div className="success-message" role="alert" aria-live="polite">
                  <ShieldCheck size={16} aria-hidden="true" />
                  Request received! We&rsquo;ll reach out shortly to confirm.
                </div>
              )}

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="(843) 555-0123"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  autoComplete="email"
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="service">Service</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option>The Royal Treatment ($65)</option>
                    <option>The Executive Groom ($50)</option>
                    <option>Classic Dapper Cut ($30)</option>
                    <option>Precision Skin Fade ($35)</option>
                    <option>Royal Straight-Razor Shave ($40)</option>
                    <option>Beard Sculpt &amp; Lineup ($25)</option>
                    <option>Add-On Only ($10–$15)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="barber">Preferred Barber</label>
                  <select
                    id="barber"
                    name="barber"
                    value={formData.barber}
                    onChange={handleChange}
                  >
                    <option>Any Available (Fastest)</option>
                    <option>Marcus Vance</option>
                  </select>
                </div>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Preferred Time *</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Notes or Special Requests</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Tell us what you need..."
                />
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                Submit Request
              </button>
            </form>

          </div>
        </div>
      </section>

      <div className="razor-divider" aria-hidden="true">
        <span className="razor-divider-mark"></span>
      </div>

      {/* Map Block */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-secondary)', borderTop: '1px solid var(--color-border-subtle)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <div className="container">
          <div className="location-wrapper">
            <div className="contact-info-panel reveal-left">
              <span className="section-pretitle">Map Coordinates</span>
              <h2 className="section-heading">Find Our Entry</h2>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                We are located at 5 S Alliance Dr #B in Goose Creek, SC. If you are coming from I-26, take exit 203 for College Park Road toward Ladson. Click below for directions.
              </p>
              <div className="location-action-btns">
                <a href="tel:+18436288468" className="btn btn-primary">
                  <Phone size={14} aria-hidden="true" /> Call Now
                </a>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Navigation size={14} aria-hidden="true" /> Get Directions
                </a>
              </div>
            </div>

            <div className="map-panel reveal-right">
              <iframe
                title="Razor Cuts Barbershop — 5 S Alliance Dr #B, Goose Creek, SC 29445"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.8872283995834!2d-80.02444658481488!3d32.95603898091807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88fe6250a256ab5f%3A0xc34cc42a8b9f71c4!2s5%20S%20Alliance%20Dr%20%23%20B%2C%20Goose%20Creek%2C%20SC%2029445!5e0!3m2!1sen!2sus!4v1684945327051!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Contact Questions */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="text-center reveal">
            <span className="section-pretitle">Quick Help</span>
            <h2 className="section-heading">Contact FAQs</h2>
          </div>

          <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '3rem' }}>
            <div style={{ backgroundColor: 'var(--color-bg-secondary)', border: '1px solid var(--color-border-subtle)', padding: '2rem', borderRadius: 'var(--radius-card)' }}>
              <h3 style={{ fontSize: '0.98rem', display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#fff', margin: '0 0 0.85rem 0' }}>
                <HelpCircle size={15} style={{ color: 'var(--color-accent-red)' }} /> Where exactly is Suite B?
              </h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>
                We are in the commercial suites at 5 S Alliance Dr. If you see the main sign for Alliance Dr business units, turn in and drive halfway down. Suite B has a prominent Razor Cuts sign.
              </p>
            </div>

            <div style={{ backgroundColor: 'var(--color-bg-secondary)', border: '1px solid var(--color-border-subtle)', padding: '2rem', borderRadius: 'var(--radius-card)' }}>
              <h3 style={{ fontSize: '0.98rem', display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#fff', margin: '0 0 0.85rem 0' }}>
                <HelpCircle size={15} style={{ color: 'var(--color-accent-red)' }} /> Can I call to schedule for today?
              </h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>
                Yes, you can call us directly to check same-day availability. However, Booksy will show you all open chairs and times instantly, which is generally faster.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

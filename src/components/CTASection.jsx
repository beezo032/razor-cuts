import React, { useEffect } from 'react';
import { Phone, Navigation, Calendar, MapPin } from 'lucide-react';

const BOOKSY_URL = 'https://booksy.com';
const DIRECTIONS_URL = 'https://maps.google.com/maps?daddr=5+S+Alliance+Dr+%23+B,+Goose+Creek,+SC+29445';

const CTASection = ({ title = "Your Chair Is Waiting.", subtitle = "Walk in or book ahead — we're open Monday through Saturday and ready to deliver your best look, every time." }) => {
  
  // Set up scroll reveals locally in case page loads dynamically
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

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="final-cta-section" aria-labelledby="final-cta-heading">
      <div className="container">
        <div className="final-cta-inner text-center reveal">
          <span className="section-pretitle" style={{ justifyContent: 'center' }}>
            Ready?
          </span>
          <h2 className="section-heading" id="final-cta-heading">
            {title}
          </h2>
          <p className="final-cta-desc">
            {subtitle}
          </p>
          <div className="final-cta-actions">
            <a href="tel:+18436288468" className="btn btn-primary">
              <Phone size={14} aria-hidden="true" />
              Call (843) 628-8468
            </a>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Navigation size={14} aria-hidden="true" />
              Get Directions
            </a>
            <a
              href={BOOKSY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-red"
            >
              <Calendar size={14} aria-hidden="true" />
              Book on Booksy
            </a>
          </div>
          <p className="final-cta-address">
            <MapPin size={10} aria-hidden="true" />
            5 S Alliance Dr #B, Goose Creek, SC 29445
            &nbsp;&middot;&nbsp; Mon–Fri 10:30 AM–6 PM
            &nbsp;&middot;&nbsp; Sat 7–3 PM
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

import React from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';

const Privacy = () => {


  return (
    <div className="page-fade-in">
      <SEO
        title="Privacy Policy"
        description="Read the privacy policy for Razor Cuts Barbershop and Beauty Salon in Goose Creek, SC. Learn how we handle appointment details and customer logs."
      />

      <PageHero
        title="Privacy Policy"
        pretitle="Legal"
        subtitle="This privacy policy explains how Razor Cuts Barbershop handles customer contact details and transaction logs."
      />

      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container" style={{ maxWidth: '800px', color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
          
          <h2 style={{ color: '#fff', fontSize: '1.25rem', marginTop: 0, marginBottom: '1rem' }}>
            1. Information Collection
          </h2>
          <p style={{ marginBottom: '2rem' }}>
            We collect personal information that you voluntarily submit to us when booking appointments, either through our online Booksy reservation link or via our manual website submission forms. This information may include your full name, email address, telephone contact number, selected grooming services, and specific styling requests.
          </p>

          <h2 style={{ color: '#fff', fontSize: '1.25rem', marginTop: 0, marginBottom: '1rem' }}>
            2. How We Use Your Details
          </h2>
          <p style={{ marginBottom: '2rem' }}>
            Your contact information is strictly used to schedule, verify, modify, or send alerts regarding your appointments. We do not sell, rent, trade, or distribute your email or phone logs to any external third-party advertising companies.
          </p>

          <h2 style={{ color: '#fff', fontSize: '1.25rem', marginTop: 0, marginBottom: '1rem' }}>
            3. Third-Party Integrations
          </h2>
          <p style={{ marginBottom: '2rem' }}>
            Our online scheduling links route through Booksy. Booksy operates under its own legal terms and privacy frameworks. We suggest reviewing their privacy policy to understand how they encrypt and store card details or account logs.
          </p>

          <h2 style={{ color: '#fff', fontSize: '1.25rem', marginTop: 0, marginBottom: '1rem' }}>
            4. Policy Updates
          </h2>
          <p style={{ margin: 0 }}>
            We reserve the right to modify this privacy policy statement at any time. Any changes will be published here with an updated revision date.
          </p>
          
        </div>
      </section>
    </div>
  );
};

export default Privacy;

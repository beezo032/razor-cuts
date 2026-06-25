import React, { useState } from 'react';
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Menu,
  ChevronRight,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Haircut',
    date: '',
    time: '',
    message: ''
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Appointment Request Submitted:', formData);
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
    // Reset form
    setFormData({
      name: '', phone: '', email: '', service: 'Haircut', date: '', time: '', message: ''
    });
  };

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-brand">
            <Scissors size={24} className="text-red" />
            Razor<span>Cuts</span>
          </div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#reviews">Reviews</a>
            <a href="#location">Location</a>
          </div>
          <a href="#book" className="btn btn-primary nav-cta">Book Now</a>
          <button className="mobile-menu-btn" style={{display: 'none'}} aria-label="Open mobile menu">
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <span className="hero-subtitle">Your Local Goose Creek Barbershop</span>
            <h1 className="hero-title">Fresh Cuts. <br/><span>Clean Fades.</span></h1>
            <p className="hero-text">
              Trusted by the Goose Creek community for professional grooming, family-friendly service, and sharp results. Walk-ins welcome, appointments preferred.
            </p>
            <div className="hero-badge" style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '50px', marginBottom: '2rem'}}>
              <Star fill="var(--color-accent-gold)" color="var(--color-accent-gold)" size={18} />
              <span style={{fontWeight: '600'}}>4.5 Stars</span>
              <span style={{color: 'var(--color-text-secondary)'}}>| 88 Reviews</span>
            </div>
            <div className="hero-buttons">
              <a href="https://booksy.com" target="_blank" rel="noreferrer" className="btn btn-primary">Book on Booksy</a>
              <a href="#book" className="btn btn-secondary">Request Appt</a>
            </div>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section className="section-padding" id="services">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Grooming Done Right</h2>
            <p className="section-subtitle">From classic scissor cuts to modern skin fades, our experienced team ensures you always leave looking your best.</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <Scissors className="service-icon" size={40} />
              <h3 className="service-title">Haircuts & Fades</h3>
              <p className="service-desc">Clean, consistent, and tailored to you. Whether it's a tight fade or a classic trim, we take pride in every detail.</p>
            </div>
            <div className="service-card">
              <CheckCircle2 className="service-icon" size={40} />
              <h3 className="service-title">Beard Grooming</h3>
              <p className="service-desc">Sharp lines and perfectly blended trims. Let our barbers maintain your beard for a clean, professional look.</p>
            </div>
            <div className="service-card">
              <Star className="service-icon" size={40} />
              <h3 className="service-title">Kids & Family Cuts</h3>
              <p className="service-desc">A welcoming environment for all ages. We ensure the little ones get a great cut in a comfortable setting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section section-padding" id="pricing">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Service Menu</h2>
            <p className="section-subtitle">Premium service at competitive local prices.</p>
          </div>

          <div className="pricing-grid">
            <div>
              <div className="pricing-item">
                <div className="pricing-info">
                  <h4>Men's Haircut</h4>
                  <p>Includes consultation, cut, and style.</p>
                </div>
                <div className="pricing-price">$30</div>
              </div>
              <div className="pricing-item">
                <div className="pricing-info">
                  <h4>Skin Fade</h4>
                  <p>Zero fade with precise blending.</p>
                </div>
                <div className="pricing-price">$35</div>
              </div>
              <div className="pricing-item">
                <div className="pricing-info">
                  <h4>Kids Cut</h4>
                  <p>For children 12 and under.</p>
                </div>
                <div className="pricing-price">$25</div>
              </div>
            </div>
            <div>
              <div className="pricing-item">
                <div className="pricing-info">
                  <h4>Beard Trim & Lineup</h4>
                  <p>Sculpting, straight razor edge.</p>
                </div>
                <div className="pricing-price">$20</div>
              </div>
              <div className="pricing-item">
                <div className="pricing-info">
                  <h4>Haircut & Beard Combo</h4>
                  <p>The full grooming package.</p>
                </div>
                <div className="pricing-price">$45</div>
              </div>
              <div className="pricing-item">
                <div className="pricing-info">
                  <h4>Beauty Services</h4>
                  <p>Call for consultation & pricing.</p>
                </div>
                <div className="pricing-price">Varies</div>
              </div>
            </div>
          </div>
          
          <div className="text-center" style={{marginTop: '3rem'}}>
            <a href="#book" className="btn btn-gold">Schedule Your Visit <ChevronRight size={18} style={{verticalAlign: 'middle', marginLeft: '5px'}}/></a>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding" id="gallery">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">The Work</h2>
            <p className="section-subtitle">Check out some of our recent cuts and shop atmosphere.</p>
          </div>

          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="/images/gallery1.png" alt="Sharp men's fade" />
              <div className="gallery-overlay">
                <h4 style={{color: 'white', fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '1px'}}>Precision Fade</h4>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/images/gallery2.png" alt="Straight razor shave" />
              <div className="gallery-overlay">
                <h4 style={{color: 'white', fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '1px'}}>Straight Razor Detail</h4>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/images/gallery3.png" alt="Barbershop Interior" />
              <div className="gallery-overlay">
                <h4 style={{color: 'white', fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '1px'}}>The Shop</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews-section section-padding" id="reviews">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Trusted by Goose Creek</h2>
            <p className="section-subtitle">Rated 4.5 Stars by 88+ satisfied clients in our local community.</p>
          </div>

          <div className="reviews-grid">
            <div className="review-card">
              <div className="stars">
                <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
              </div>
              <p className="review-text">"Found my new go-to spot in Goose Creek. The fade was flawless, the shop is incredibly clean, and they made me feel right at home."</p>
              <div className="review-author">— Local Customer Demo</div>
            </div>
            <div className="review-card">
              <div className="stars">
                <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
              </div>
              <p className="review-text">"Took my son here for a kid's cut and the barber was fantastic. Patient, professional, and the haircut looks great. Highly recommend."</p>
              <div className="review-author">— Local Parent Demo</div>
            </div>
            <div className="review-card">
              <div className="stars">
                <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
              </div>
              <p className="review-text">"Getting an appointment was super easy. They lined up my beard perfectly. Great atmosphere and even better service."</p>
              <div className="review-author">— Local Professional Demo</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding" id="team">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Meet The Team</h2>
            <p className="section-subtitle">Experienced professionals dedicated to their craft.</p>
          </div>

          <div className="team-grid">
            <div className="team-card">
              <img src="/images/barber1.png" alt="Portrait of Marcus, Master Barber" className="team-img" />
              <h3 className="team-name">Marcus</h3>
              <p className="team-role">Master Barber</p>
            </div>
            <div className="team-card" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-bg-secondary)', borderRadius: '4px', border: '1px dashed rgba(255,255,255,0.2)', aspectRatio: '3/4'}}>
               <div className="text-center">
                 <h3 className="team-name" style={{color: 'var(--color-text-secondary)'}}>Your Barber Here</h3>
                 <p className="team-role" style={{color: 'var(--color-text-muted)'}}>Join Our Team</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="section-padding" id="book" style={{backgroundColor: 'var(--color-bg-primary)'}}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Request an Appointment</h2>
            <p className="section-subtitle">Fill out the form below and we'll confirm your spot. Rather book directly? <a href="https://booksy.com" target="_blank" rel="noreferrer" style={{color: 'var(--color-accent-red)', textDecoration: 'underline'}}>Book on Booksy</a>.</p>
          </div>
          
          <form className="booking-form" onSubmit={handleSubmit} style={{maxWidth: '800px', margin: '0 auto'}}>
            {submitSuccess && (
              <div className="success-message" style={{backgroundColor: 'rgba(46, 204, 113, 0.2)', color: '#2ecc71', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem', textAlign: 'center', border: '1px solid #2ecc71'}}>
                Your appointment request has been received! We will contact you shortly to confirm.
              </div>
            )}
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="(843) 555-0123" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email (Optional)</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="service">Service</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange}>
                  <option>Haircut</option>
                  <option>Skin Fade</option>
                  <option>Beard Trim</option>
                  <option>Haircut & Beard</option>
                  <option>Kids Cut</option>
                  <option>Other / Beauty Salon</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="date">Preferred Date</label>
                <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="time">Preferred Time</label>
                <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} required />
              </div>
              <div className="form-group full-width">
                <label htmlFor="message">Message / Special Requests</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Any specific barber or style requests?"></textarea>
              </div>
            </div>
            <div className="text-center" style={{marginTop: '2rem'}}>
              <button type="submit" className="btn btn-primary" style={{width: '100%', maxWidth: '300px'}}>Submit Request</button>
            </div>
          </form>
        </div>
      </section>

      {/* Location Section */}
      <section className="location-section section-padding" id="location">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Visit Us</h2>
          </div>

          <div className="location-content">
            <div className="contact-card">
              <h3 style={{fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: '2rem', color: 'var(--color-accent-gold)'}}>Razor Cuts</h3>
              
              <div className="contact-item">
                <MapPin className="contact-icon" size={28} />
                <div className="contact-text">
                  <h4>Location</h4>
                  <p>5 S Alliance Dr # B<br/>Goose Creek, SC 29445</p>
                </div>
              </div>

              <div className="contact-item">
                <Phone className="contact-icon" size={28} />
                <div className="contact-text">
                  <h4>Phone</h4>
                  <p><a href="tel:+18436288468" style={{transition: 'color 0.2s'}} onMouseOver={(e) => e.target.style.color = 'var(--color-accent-red)'} onMouseOut={(e) => e.target.style.color = 'inherit'}>(843) 628-8468</a></p>
                </div>
              </div>

              <div className="contact-item">
                <Clock className="contact-icon" size={28} />
                <div className="contact-text" style={{width: '100%'}}>
                  <h4>Hours</h4>
                  <div className="hours-list">
                    <div className="hours-item">
                      <span>Mon - Fri</span>
                      <span>10:30 AM - 6:00 PM</span>
                    </div>
                    <div className="hours-item">
                      <span>Saturday</span>
                      <span>7:00 AM - 3:00 PM</span>
                    </div>
                    <div className="hours-item">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-container">
              {/* Fallback for iframe map to keep it simple, or an actual iframe */}
               <iframe 
                title="Google Maps Location for Razor Cuts"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.8872283995834!2d-80.02444658481488!3d32.95603898091807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88fe6250a256ab5f%3A0xc34cc42a8b9f71c4!2s5%20S%20Alliance%20Dr%20%23%20B%2C%20Goose%20Creek%2C%20SC%2029445!5e0!3m2!1sen!2sus!4v1684945327051!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{border:0, borderRadius: '4px'}} 
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding text-center" style={{background: 'linear-gradient(to right, #111, #1a1a1a)'}}>
        <div className="container">
          <h2 className="section-title" style={{fontSize: '3rem', marginBottom: '1.5rem'}}>Time for a Fresh Cut?</h2>
          <p className="section-subtitle" style={{margin: '0 auto 2.5rem', color: 'var(--color-text-primary)'}}>Join the growing number of Goose Creek locals who trust us with their look. Walk-ins are always welcome, or skip the wait by booking ahead.</p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap'}}>
            <a href="https://booksy.com" target="_blank" rel="noreferrer" className="btn btn-primary" style={{padding: '1.2rem 3rem', fontSize: '1.2rem'}}>Book on Booksy</a>
            <a href="#book" className="btn btn-secondary" style={{padding: '1.2rem 3rem', fontSize: '1.2rem'}}>Request Appt</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">Razor<span>Cuts</span></div>
            <p style={{color: 'var(--color-text-secondary)', maxWidth: '400px', textAlign: 'center'}}>
              Premium barbershop and beauty salon in Goose Creek, SC.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon" aria-label="Follow us on Instagram" style={{fontFamily: 'var(--font-heading)'}}>IG</a>
              <a href="#" className="social-icon" aria-label="Follow us on Facebook" style={{fontFamily: 'var(--font-heading)'}}>FB</a>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Razor Cuts Barbershop and Beauty Salon. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="mobile-sticky-cta">
        <a href="tel:+18436288468" className="mobile-cta-btn mobile-cta-call">
          <Phone size={18} /> Call Shop
        </a>
        <a href="https://booksy.com" target="_blank" rel="noreferrer" className="mobile-cta-btn mobile-cta-book">
          <Calendar size={18} /> Booksy
        </a>
      </div>
    </div>
  );
}

export default App;

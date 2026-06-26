import React, { useState, useEffect, useRef } from 'react';
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Check,
  Sparkles,
  Calendar,
  User,
  Award,
  ShieldCheck,
  HelpCircle,
  TrendingUp,
  Beer,
  Bookmark
} from 'lucide-react';
import './App.css';

// Custom Instagram SVG component to avoid version discrepancies in lucide-react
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

function App() {
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Sticky Nav style state
  const [isScrolled, setIsScrolled] = useState(false);

  // Pricing tabs category state
  const [pricingCategory, setPricingCategory] = useState('signature');

  // Testimonials Carousel state
  const [currentReview, setCurrentReview] = useState(0);

  // FAQ Accordion state
  const [openFaq, setOpenFaq] = useState(null);

  // Before & After comparison slider state
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef(null);

  // Gallery image zoom modal state
  const [activeImage, setActiveImage] = useState(null);

  // Contact/Appointment booking request form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Signature Cut & Style',
    barber: 'Any Barber',
    date: '',
    time: '',
    message: ''
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Navbar scrolling handler
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Form submit handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Premium Appointment Request Submitted:', formData);
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
    // Reset form
    setFormData({
      name: '', phone: '', email: '', service: 'Signature Cut & Style', barber: 'Any Barber', date: '', time: '', message: ''
    });
  };

  // Testimonial Navigation
  const reviews = [
    {
      name: "James Donaldson",
      role: "Verified Executive Client",
      stars: 5,
      text: "The Royal Treatment is worth every single penny. It's not just a haircut; it's a 45-minute decompression session. The hot towel shave, the premium whiskey, and Marcus's execution are unmatched.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "Carlos Mendez",
      role: "Local Customer",
      stars: 5,
      text: "Sofia is an absolute maestro with the shears. Her skin fades are flawless, and she takes the time to line up my beard with surgical precision. The atmosphere is upscale, masculine, and welcoming.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "David Kincaid",
      role: "Loyalty Club Member",
      stars: 5,
      text: "Bright, clean, and styled perfectly. I've been a Dapper Club member for six months now, and booking is always seamless. They genuinely make you feel like family the moment you step through the door.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
    }
  ];

  const handleNextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const handlePrevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Before & After slider mouse/touch drag handlers
  const handleSliderMove = (clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e) => {
    if (e.buttons === 1) { // Drag on click
      handleSliderMove(e.clientX);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  // Services Catalog
  const services = {
    signature: [
      { name: "The Royal Treatment", price: "$65", time: "50 min", desc: "Signature haircut, traditional hot towel straight-razor face shave, pre-shave oil massage, exfoliating charcoal face mask, hair wash, scalp massage, and a premium complimentary beverage." },
      { name: "The Executive Groom", price: "$50", time: "40 min", desc: "Precision haircut, detailed beard sculpting with hot towel massage, razor perimeter lineup, post-shave skin cooling balm, shampoo wash, and blow dry styling." }
    ],
    cuts: [
      { name: "Classic Dapper Cut", price: "$30", time: "30 min", desc: "Consultation, precision shear/clipper cut tailored to your head structure, warm lather neck shave, scalp wash, and premium pomade style finish." },
      { name: "Precision Skin Fade", price: "$35", time: "40 min", desc: "High-contrast skin fade (zero/bald fade), custom texturizing, outline shave, wash, and style with artisanal matte clay." },
      { name: "Buzz Cut & Lineup", price: "$22", time: "20 min", desc: "Single-guard clipper trim, precise sideburn & neckline razor edging, warm lather neck clean-up." }
    ],
    shaves: [
      { name: "Royal Straight-Razor Shave", price: "$40", time: "35 min", desc: "Traditional straight-razor shave, layers of pre-shave oils, three steaming hot towels, rich warm shaving lather, and a cooling face massage." },
      { name: "Beard Sculpting & Lining", price: "$25", time: "20 min", desc: "Beard shape-up and volume reduction, faded cheeks, straight-razor detailing, and conditioning with organic beard oil." }
    ],
    addons: [
      { name: "Deep Pore Black Mask", price: "$15", time: "15 min", desc: "Exfoliating peel-off black mask to remove impurities and blackheads around nose and forehead." },
      { name: "Artisanal Charcoal Scrub", price: "$10", time: "10 min", desc: "Relaxing facial massage with volcanic charcoal scrub to remove dead skin cells." },
      { name: "Detail Waxing (Nose/Ears)", price: "$10", time: "10 min", desc: "Gentle and fast hot wax grooming for nostrils and outer ear canals." }
    ]
  };

  // Barber Crew Profiles
  const crew = [
    {
      name: "Marcus Vance",
      role: "Founder & Master Barber",
      bio: "With over 15 years in traditional grooming, Marcus specializes in high-end scissor sculpting and classic straight-razor rituals. He believes in preserving the old-school heritage of the barbershop.",
      img: "/images/barber1.png",
      specialty: "Straight-Razor Shaves & Classic Scissor Cuts",
      instagram: "#"
    },
    {
      name: "Sofia Russo",
      role: "Lead Fade Specialist",
      bio: "Sofia is a certified fade virtuoso with 8+ years of experience in high-contrast skin fades, textured crops, and intricate hair design. Her sharp attention to detail has earned her a loyal Charleston following.",
      img: "/images/barber2.png",
      specialty: "Skin Fades, Crop Cuts & Modern Hair Design",
      instagram: "#"
    }
  ];

  // Gallery catalog
  const galleryImages = [
    { id: 1, title: "High Fade Crop", category: "fades", src: "/images/gallery1.png" },
    { id: 2, title: "Classic Straight Razor Shave", category: "shaves", src: "/images/gallery2.png" },
    { id: 3, title: "Premium Shop Lounge", category: "vibe", src: "/images/gallery3.png" },
    { id: 4, title: "Modern Slick Back Fade", category: "fades", src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop" },
    { id: 5, title: "Beard Sculpting", category: "beards", src: "https://images.unsplash.com/photo-1593702295094-aec22597af65?q=80&w=600&auto=format&fit=crop" },
    { id: 6, title: "Hot Towel Prep", category: "shaves", src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop" }
  ];

  // VIP Club Memberships
  const memberships = [
    {
      name: "The Fade Pass",
      price: "$60",
      period: "month",
      desc: "Perfect for keeping your fade sharp all month long without the scheduling hassle.",
      benefits: [
        "2 Precision Skin Fades or Haircuts",
        "Priority online booking window",
        "10% off all retail styling products",
        "Complimentary hot lather neck cleanups"
      ],
      popular: false
    },
    {
      name: "The Dapper Club",
      price: "$90",
      period: "month",
      desc: "Our most popular program, designed for gentlemen who expect the full ritual.",
      benefits: [
        "2 Signature Haircuts & Beard Trims",
        "Unlimited hot towel treatments",
        "1 Complimentary styling product per month",
        "1 Guest pass voucher per quarter",
        "Exclusive priority booking privileges"
      ],
      popular: true
    },
    {
      name: "The Royal Executive",
      price: "$160",
      period: "month",
      desc: "The ultimate luxury treatment. Your own slot, scheduled, whenever you need it.",
      benefits: [
        "Unlimited Haircuts & Straight Razor Shaves",
        "Weekly lineup/perimeter cleanups",
        "Private VIP cabinet for your favorite spirit",
        "15% off all retail and grooming tools",
        "Invites to private after-hours shop tastings"
      ],
      popular: false
    }
  ];

  // FAQ Accordion Data
  const faqs = [
    {
      q: "Do you accept walk-ins, or is it appointment only?",
      a: "We welcome walk-ins based on our barbers' availability, but we highly recommend booking an appointment online. Our digital booking guarantees you sit in the chair exactly on time without waiting, keeping your schedule clean."
    },
    {
      q: "What is your cancellation and late policy?",
      a: "We request a minimum of 2 hours notice for cancellations or rescheduling. This allows us to offer the slot to another client. Arriving more than 10 minutes late may result in rescheduling your appointment to ensure we do not run late for the next client."
    },
    {
      q: "What products do you use and sell in the shop?",
      a: "We curate the finest masculine styling clays, pomades, beard balms, and oils. We exclusively stock premium lines including Layrite, Reuzel, and Suavecito, all of which are available for purchase in-shop to help you maintain your style at home."
    },
    {
      q: "Can I book a specific barber for my appointment?",
      a: "Absolutely! You can choose Marcus, Sofia, or our 'Any Barber' option during checkout on Booksy or via our inline request form. Each barber's profile and specialties are listed on our site to help you decide."
    },
    {
      q: "Do you offer services beyond haircuts, like waxing or face masks?",
      a: "Yes! We offer a full suite of grooming upgrades including charcoal face peels, facial scrubs, and nose/ear waxing. You can add these on when booking your signature cut or shave."
    }
  ];

  // Mock Instagram Feed
  const instagramFeed = [
    { id: 1, likes: "142", comments: "12", src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=350&auto=format&fit=crop", link: "#" },
    { id: 2, likes: "89", comments: "4", src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=350&auto=format&fit=crop", link: "#" },
    { id: 3, likes: "204", comments: "18", src: "https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?q=80&w=350&auto=format&fit=crop", link: "#" },
    { id: 4, likes: "312", comments: "26", src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=350&auto=format&fit=crop", link: "#" }
  ];

  return (
    <div className="app-container">
      {/* Header / Navbar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-content">
          <a href="#home" className="nav-brand">
            <Scissors size={22} className="logo-icon" />
            Razor<span>Cuts</span>
          </a>
          
          <div className="nav-links">
            <a href="#experience">The Experience</a>
            <a href="#services">Menu</a>
            <a href="#transformations">Transformations</a>
            <a href="#team">Barbers</a>
            <a href="#gallery">Gallery</a>
            <a href="#memberships">VIP Club</a>
            <a href="#location">Visit Us</a>
          </div>

          <div className="nav-actions">
            <a href="https://booksy.com" target="_blank" rel="noreferrer" className="btn-nav">Book Chair</a>
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation menu">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="nav-brand">
            <Scissors size={22} className="logo-icon" />
            Razor<span>Cuts</span>
          </div>
          <button className="close-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close navigation menu">
            <X size={24} />
          </button>
        </div>
        <div className="drawer-links">
          <a href="#experience" onClick={() => setMobileMenuOpen(false)}>The Experience</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Menu & Services</a>
          <a href="#transformations" onClick={() => setMobileMenuOpen(false)}>Transformations</a>
          <a href="#team" onClick={() => setMobileMenuOpen(false)}>Meet the Crew</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Lookbook Gallery</a>
          <a href="#memberships" onClick={() => setMobileMenuOpen(false)}>VIP Memberships</a>
          <a href="#location" onClick={() => setMobileMenuOpen(false)}>Location & Hours</a>
          <a href="#book" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary" style={{marginTop: '2rem'}}>Request Appt</a>
        </div>
      </div>

      {/* Hero Section */}
      <header className="hero" id="home">
        <div className="container hero-wrapper">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} className="gold-text" />
              <span>Sleek Fades & Classic Straight Razor Shaves</span>
            </div>
            <h1 className="hero-title">
              Crafting Confidence.<br />
              <span>Refining Style.</span>
            </h1>
            <p className="hero-text">
              Welcome to Goose Creek's premier grooming ritual. We combine the classic artistry of straight-razor shaves with modern, sharp skin fades. Sit back, enjoy a complimentary beverage, and let our master craftsmen redefine your look.
            </p>
            
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">4.5<Star fill="var(--color-accent-gold)" color="var(--color-accent-gold)" size={16} className="inline-star" /></div>
                <div className="stat-label">Google Rating</div>
              </div>
              <div className="stat-border"></div>
              <div className="stat-item">
                <div className="stat-number">88+</div>
                <div className="stat-label">Verified Reviews</div>
              </div>
              <div className="stat-border"></div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Masculine Sanctuary</div>
              </div>
            </div>

            <div className="hero-buttons">
              <a href="https://booksy.com" target="_blank" rel="noreferrer" className="btn btn-primary">
                Book Instantly on Booksy
              </a>
              <a href="#services" className="btn btn-secondary">
                View Service Menu
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* The Experience Section (Shop Culture & Story) */}
      <section className="section-padding section-experience" id="experience">
        <div className="container">
          <div className="experience-grid">
            <div className="experience-image-group">
              <div className="experience-img-container main-img">
                <img src="/images/gallery3.png" alt="Premium barbershop leather chair and station" />
              </div>
              <div className="experience-img-container offset-img">
                <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400&auto=format&fit=crop" alt="Pouring beverage for a guest in the barbershop" />
              </div>
            </div>
            
            <div className="experience-info">
              <span className="section-pretitle">The Sanctuary</span>
              <h2 className="section-heading">More Than Just a Haircut. <br /><span>It's a Ritual.</span></h2>
              <p className="experience-desc">
                Step into a place designed specifically for the modern man. At Razor Cuts, we reject the rush of generic discount hair salons. We believe grooming is a craft that requires time, attention to detail, and a relaxed state of mind.
              </p>
              
              <div className="amenities-list">
                <div className="amenity-item">
                  <div className="amenity-icon">
                    <Beer size={20} />
                  </div>
                  <div>
                    <h4>Complimentary Refreshment Bar</h4>
                    <p>Enjoy premium coffee, premium spirits, or local craft cold beer with any service.</p>
                  </div>
                </div>
                
                <div className="amenity-item">
                  <div className="amenity-icon">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h4>Traditional Hot Towel Infusion</h4>
                    <p>Melt away stress with steamed towels infused with essential oils prior to shave or trim.</p>
                  </div>
                </div>

                <div className="amenity-item">
                  <div className="amenity-icon">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4>Master Craftsmen Only</h4>
                    <p>Our chairs are held exclusively by highly experienced, licensed master barbers.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Pricing Menu */}
      <section className="section-padding section-services" id="services">
        <div className="container">
          <div className="text-center">
            <span className="section-pretitle">The Service Menu</span>
            <h2 className="section-heading">Premium Grooming Options</h2>
            <p className="section-subtitle">Every service is crafted with high-end tools, straight-razor finishes, and post-style consulting.</p>
          </div>

          <div className="services-tabs">
            <button className={`tab-btn ${pricingCategory === 'signature' ? 'active' : ''}`} onClick={() => setPricingCategory('signature')}>
              Signature Rituals
            </button>
            <button className={`tab-btn ${pricingCategory === 'cuts' ? 'active' : ''}`} onClick={() => setPricingCategory('cuts')}>
              Cuts & Fades
            </button>
            <button className={`tab-btn ${pricingCategory === 'shaves' ? 'active' : ''}`} onClick={() => setPricingCategory('shaves')}>
              Beards & Shaves
            </button>
            <button className={`tab-btn ${pricingCategory === 'addons' ? 'active' : ''}`} onClick={() => setPricingCategory('addons')}>
              Add-Ons
            </button>
          </div>

          <div className="services-list-container">
            <div className="services-list-grid">
              {services[pricingCategory].map((service, idx) => (
                <div key={idx} className="premium-service-card">
                  <div className="service-card-header">
                    <div>
                      <h3>{service.name}</h3>
                      <span className="service-duration"><Clock size={14} /> {service.time}</span>
                    </div>
                    <div className="service-price">{service.price}</div>
                  </div>
                  <p className="service-details">{service.desc}</p>
                  <a href="https://booksy.com" target="_blank" rel="noreferrer" className="service-book-btn">
                    Book Service <ChevronRight size={14} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center menu-cta-box">
            <p>Not sure what to choose? We recommend <strong>The Royal Treatment</strong> for the ultimate reboot.</p>
            <a href="#book" className="btn btn-gold">Request Custom Time Slot</a>
          </div>
        </div>
      </section>

      {/* Before & After Interactive Transformations */}
      <section className="section-padding section-transformations" id="transformations">
        <div className="container">
          <div className="transform-layout">
            <div className="transform-info">
              <span className="section-pretitle">The Transformations</span>
              <h2 className="section-heading">Precision Speaks For Itself</h2>
              <p className="transform-desc">
                Drag the interactive slider to see how our grooming artists restore structure, sharp lines, and clean gradients. Our barbers craft style designed specifically to accent your facial bone structure and head shape.
              </p>
              <div className="transform-points">
                <div className="point-item">
                  <Check size={16} className="gold-text" />
                  <span>Surgically sharp razor lineups</span>
                </div>
                <div className="point-item">
                  <Check size={16} className="gold-text" />
                  <span>Consistent skin fading without harsh lines</span>
                </div>
                <div className="point-item">
                  <Check size={16} className="gold-text" />
                  <span>Bespoke beard trimming and sculpting</span>
                </div>
              </div>
            </div>

            <div className="transform-slider-wrapper">
              <div 
                className="before-after-container" 
                ref={sliderRef}
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
              >
                {/* After image (background) */}
                <div 
                  className="image-after" 
                  style={{ backgroundImage: "url('/images/after_transformation.png')" }} 
                />
                
                {/* Before image (revealing overlay) */}
                <div 
                  className="image-before" 
                  style={{ 
                    backgroundImage: "url('/images/before_transformation.png')",
                    width: `${sliderPosition}%` 
                  }} 
                />
                
                {/* Interactive bar separator handle */}
                <div 
                  className="slider-bar" 
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="slider-handle-button">
                    <ChevronLeft size={16} color="var(--color-bg-primary)" />
                    <ChevronRight size={16} color="var(--color-bg-primary)" />
                  </div>
                </div>

                <div className="label-badge before-label">Before</div>
                <div className="label-badge after-label">After</div>
              </div>
              <div className="slider-instructions">
                <span>← Hold and drag to compare →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Crew Section */}
      <section className="section-padding section-team" id="team">
        <div className="container">
          <div className="text-center">
            <span className="section-pretitle">The Artists</span>
            <h2 className="section-heading">Meet Our Master Barbers</h2>
            <p className="section-subtitle">Passionate craftsmen who take pride in hair geometry, customer care, and classic grooming culture.</p>
          </div>

          <div className="crew-grid">
            {crew.map((barber, idx) => (
              <div key={idx} className="crew-card">
                <div className="crew-image-wrapper">
                  <img src={barber.img} alt={`Master barber portrait of ${barber.name}`} className="crew-img" />
                  <div className="crew-social-overlay">
                    <a href={barber.instagram} className="crew-social-btn" aria-label={`Follow ${barber.name} on Instagram`}>
                      <Instagram size={20} />
                      <span>@{barber.name.split(' ')[0].toLowerCase()}_cuts</span>
                    </a>
                  </div>
                </div>
                <div className="crew-details">
                  <h3>{barber.name}</h3>
                  <span className="crew-title">{barber.role}</span>
                  <p className="crew-bio">{barber.bio}</p>
                  <div className="crew-specialty">
                    <strong>Specialty:</strong> {barber.specialty}
                  </div>
                  <a href="https://booksy.com" target="_blank" rel="noreferrer" className="btn btn-secondary crew-book-btn">Book With {barber.name.split(' ')[0]}</a>
                </div>
              </div>
            ))}

            {/* Join the Team Block */}
            <div className="crew-card join-crew-card">
              <div className="join-crew-content">
                <div className="join-icon-box">
                  <Scissors size={40} className="gold-text" />
                </div>
                <h3>Join The Crew</h3>
                <p>We are always on the lookout for talented, licensed barbers who live and breathe grooming excellence. We offer competitive commissions, a premium atmosphere, and a massive loyal clientele.</p>
                <div className="crew-benefits">
                  <span>✓ High-End Commission Rates</span>
                  <span>✓ Walk-ins Provided Daily</span>
                  <span>✓ Modern Upscale Facility</span>
                </div>
                <a href="tel:+18436288468" className="btn btn-gold">Apply Today</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lookbook Gallery with Lightbox */}
      <section className="section-padding section-gallery" id="gallery">
        <div className="container">
          <div className="text-center">
            <span className="section-pretitle">The Lookbook</span>
            <h2 className="section-heading">Grooming Masterpieces</h2>
            <p className="section-subtitle">Real cuts, sharp clean fades, and classic straight razor finishes executed in our shop.</p>
          </div>

          <div className="lookbook-grid">
            {galleryImages.map((image) => (
              <div key={image.id} className="lookbook-item" onClick={() => setActiveImage(image.src)}>
                <img src={image.src} alt={image.title} className="lookbook-img" />
                <div className="lookbook-overlay">
                  <div className="lookbook-info">
                    <h4>{image.title}</h4>
                    <span>View Detail</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {activeImage && (
            <div className="lightbox-modal" onClick={() => setActiveImage(null)}>
              <button className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close image modal">
                <X size={32} />
              </button>
              <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                <img src={activeImage} alt="Enlarged haircut preview" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* VIP Loyalty Memberships */}
      <section className="section-padding section-memberships" id="memberships">
        <div className="container">
          <div className="text-center">
            <span className="section-pretitle">Loyalty Programs</span>
            <h2 className="section-heading">The Executive Grooming Clubs</h2>
            <p className="section-subtitle">Lock in your fresh look year-round. Save money, secure priority booking, and gain access to members-only perks.</p>
          </div>

          <div className="memberships-grid">
            {memberships.map((membership, idx) => (
              <div key={idx} className={`membership-card ${membership.popular ? 'popular' : ''}`}>
                {membership.popular && (
                  <div className="popular-badge">
                    <Sparkles size={12} /> Most Popular
                  </div>
                )}
                <h3 className="membership-name">{membership.name}</h3>
                <div className="membership-price-box">
                  <span className="currency">$</span>
                  <span className="price">{membership.price.replace('$', '')}</span>
                  <span className="period">/{membership.period}</span>
                </div>
                <p className="membership-desc">{membership.desc}</p>
                
                <div className="membership-divider"></div>
                
                <ul className="membership-benefits">
                  {membership.benefits.map((benefit, i) => (
                    <li key={i}>
                      <Check size={16} className="check-icon" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <a href="#book" className={`btn ${membership.popular ? 'btn-gold' : 'btn-secondary'} membership-btn`}>
                  Subscribe Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Integration */}
      <section className="section-padding section-instagram" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="text-center">
            <span className="section-pretitle">Social Community</span>
            <h2 className="section-heading">Follow The Ritual</h2>
            <p className="section-subtitle">Join our Goose Creek community on Instagram. Tag us in your fresh look to be featured! <strong>@RazorCutsGC</strong></p>
          </div>

          <div className="instagram-grid">
            {instagramFeed.map((post) => (
              <a href={post.link} key={post.id} className="instagram-item">
                <img src={post.src} alt="Razor Cuts Instagram snapshot" />
                <div className="instagram-overlay">
                  <div className="instagram-metrics">
                    <span><Star fill="white" size={16} /> {post.likes}</span>
                    <span><Instagram size={16} /> Comment</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '3rem' }}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Instagram size={20} /> Join @RazorCutsGC
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="section-padding section-testimonials" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div className="testimonials-wrapper">
            <div className="testimonial-header text-center">
              <span className="section-pretitle">Client Love</span>
              <h2 className="section-heading">Trusted By Gentlemen</h2>
            </div>

            <div className="carousel-container">
              <button className="carousel-nav-btn prev" onClick={handlePrevReview} aria-label="Previous review">
                <ChevronLeft size={24} />
              </button>
              
              <div className="testimonial-active-card">
                <div className="testimonial-avatar">
                  <img src={reviews[currentReview].avatar} alt={reviews[currentReview].name} />
                </div>
                <div className="testimonial-rating">
                  {[...Array(reviews[currentReview].stars)].map((_, i) => (
                    <Star key={i} fill="var(--color-accent-gold)" color="var(--color-accent-gold)" size={18} />
                  ))}
                </div>
                <p className="testimonial-quote">"{reviews[currentReview].text}"</p>
                <div className="testimonial-meta">
                  <h4>{reviews[currentReview].name}</h4>
                  <span>{reviews[currentReview].role}</span>
                </div>
              </div>

              <button className="carousel-nav-btn next" onClick={handleNextReview} aria-label="Next review">
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="carousel-dots">
              {reviews.map((_, idx) => (
                <button 
                  key={idx} 
                  className={`dot-btn ${currentReview === idx ? 'active' : ''}`}
                  onClick={() => setCurrentReview(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="section-padding section-faq" id="faq">
        <div className="container">
          <div className="text-center">
            <span className="section-pretitle">Got Questions?</span>
            <h2 className="section-heading">Frequently Asked Questions</h2>
            <p className="section-subtitle">Everything you need to know about booking, our safety rituals, and grooming options.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`faq-item ${openFaq === idx ? 'open' : ''}`}>
                <button className="faq-question-btn" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                  <h3>{faq.q}</h3>
                  <div className="faq-toggle-icon">
                    {openFaq === idx ? <X size={20} /> : <ChevronRight size={20} />}
                  </div>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Request Form */}
      <section className="section-padding section-booking-form" id="book">
        <div className="container">
          <div className="booking-form-wrapper">
            <div className="booking-form-info">
              <span className="section-pretitle">Instant Booking</span>
              <h2 className="section-heading">Ready For a Fresh Cut?</h2>
              <p>
                We highly recommend booking directly via Booksy for instant slot verification. However, if you have a special request or want to book an off-hours group session, submit this request and we'll confirm with you within 1 hour.
              </p>
              
              <div className="booking-quick-contacts">
                <div className="quick-contact-item">
                  <Phone size={18} className="gold-text" />
                  <div>
                    <span>Call Shop Direct</span>
                    <strong><a href="tel:+18436288468">(843) 628-8468</a></strong>
                  </div>
                </div>
                <div className="quick-contact-item">
                  <MapPin size={18} className="gold-text" />
                  <div>
                    <span>Visit Us</span>
                    <strong>5 S Alliance Dr # B, Goose Creek</strong>
                  </div>
                </div>
              </div>

              <div className="booksy-badge-box">
                <a href="https://booksy.com" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%' }}>
                  <Calendar size={18} style={{ marginRight: '8px' }} /> Go to Booksy Platform
                </a>
              </div>
            </div>

            <form className="booking-form" onSubmit={handleSubmit}>
              {submitSuccess && (
                <div className="success-message">
                  <ShieldCheck size={20} style={{ marginRight: '8px' }} /> 
                  Your request has been received! We will text you shortly to confirm.
                </div>
              )}
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Marcus Vance" />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="(843) 555-0123" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@dapper.com" />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="service">Select Service</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange}>
                    <option>The Royal Treatment ($65)</option>
                    <option>The Executive Groom ($50)</option>
                    <option>Classic Dapper Cut ($30)</option>
                    <option>Precision Skin Fade ($35)</option>
                    <option>Royal Straight-Razor Shave ($40)</option>
                    <option>Beard Sculpting & Lining ($25)</option>
                    <option>Detail Grooming Add-On ($10-$15)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="barber">Select Barber</label>
                  <select id="barber" name="barber" value={formData.barber} onChange={handleChange}>
                    <option>Any Barber (Fastest)</option>
                    <option>Marcus Vance (Master)</option>
                    <option>Sofia Russo (Fade Specialist)</option>
                  </select>
                </div>
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date</label>
                  <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Preferred Time</label>
                  <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Special Notes / Style Requests</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="3" placeholder="Let us know if you want a particular fade level or shave preferences..."></textarea>
              </div>

              <button type="submit" className="btn btn-gold submit-btn" style={{ width: '100%' }}>Submit Appointment Request</button>
            </form>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="location-section section-padding" id="location">
        <div className="container">
          <div className="location-wrapper">
            <div className="contact-info-panel">
              <span className="section-pretitle">The Coordinates</span>
              <h2 className="section-heading">Come Sit In Our Chair</h2>
              
              <div className="location-details-list">
                <div className="location-detail-card-item">
                  <MapPin className="gold-text" size={24} />
                  <div>
                    <h4>Find Us At</h4>
                    <p>5 S Alliance Dr # B<br/>Goose Creek, SC 29445</p>
                  </div>
                </div>

                <div className="location-detail-card-item">
                  <Phone className="gold-text" size={24} />
                  <div>
                    <h4>Speak with Us</h4>
                    <p><a href="tel:+18436288468" className="hover-underline">(843) 628-8468</a></p>
                  </div>
                </div>

                <div className="location-detail-card-item">
                  <Clock className="gold-text" size={24} />
                  <div>
                    <h4>Open Hours</h4>
                    <div className="hours-grid-display">
                      <div className="hours-row">
                        <span>Monday - Friday</span>
                        <strong>10:30 AM - 6:00 PM</strong>
                      </div>
                      <div className="hours-row">
                        <span>Saturday</span>
                        <strong>7:00 AM - 3:00 PM</strong>
                      </div>
                      <div className="hours-row">
                        <span>Sunday</span>
                        <strong className="closed-text">Closed</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-panel">
              <iframe 
                title="Google Maps Location for Razor Cuts"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.8872283995834!2d-80.02444658481488!3d32.95603898091807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88fe6250a256ab5f%3A0xc34cc42a8b9f71c4!2s5%20S%20Alliance%20Dr%20%23%20B%2C%20Goose%20Creek%2C%20SC%2029445!5e0!3m2!1sen!2sus!4v1684945327051!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '350px' }} 
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-column brand-col">
            <div className="footer-brand">
              <Scissors size={20} className="logo-icon" />
              Razor<span>Cuts</span>
            </div>
            <p className="footer-about-text">
              We provide precision, craft-focused grooming rituals for modern gentlemen. Our sanctuary is located in the heart of Goose Creek, SC.
            </p>
            <div className="footer-social-links">
              <a href="#" aria-label="Facebook Profile" className="social-circle"><Clock size={16} /></a>
              <a href="#" aria-label="Instagram Profile" className="social-circle"><Instagram size={16} /></a>
            </div>
          </div>

          <div className="footer-column links-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#experience">The Experience</a></li>
              <li><a href="#services">Grooming Menu</a></li>
              <li><a href="#transformations">Transformations</a></li>
              <li><a href="#team">Meet The Crew</a></li>
              <li><a href="#gallery">Lookbook Gallery</a></li>
            </ul>
          </div>

          <div className="footer-column links-col">
            <h4>Loyalty & Support</h4>
            <ul>
              <li><a href="#memberships">VIP Memberships</a></li>
              <li><a href="#faq">Frequently Asked Questions</a></li>
              <li><a href="#book">Appointment Booking</a></li>
              <li><a href="tel:+18436288468">Direct Phone Line</a></li>
            </ul>
          </div>

          <div className="footer-column address-col">
            <h4>Our Sanctuary</h4>
            <p>
              5 S Alliance Dr # B<br />
              Goose Creek, SC 29445
            </p>
            <p className="footer-phone-number">
              (843) 628-8468
            </p>
          </div>
        </div>
        
        <div className="footer-copyright-banner">
          <div className="container copyright-content">
            <p>&copy; {new Date().getFullYear()} Razor Cuts Barbershop and Beauty Salon. All rights reserved.</p>
            <p className="agency-credit">Crafted by <a href="https://github.com/beezo032/brightpath-web-studio" target="_blank" rel="noreferrer">Brightpath Web Studio</a></p>
          </div>
        </div>
      </footer>

      {/* Floating Action Booking Widget (Desktop) */}
      <a href="https://booksy.com" target="_blank" rel="noreferrer" className="desktop-floating-cta" aria-label="Book appointment online">
        <Calendar size={20} />
        <span>Book Chair</span>
      </a>

      {/* Mobile Sticky CTA Bar */}
      <div className="mobile-sticky-cta">
        <a href="tel:+18436288468" className="mobile-cta-btn mobile-cta-call">
          <Phone size={16} /> Call Shop
        </a>
        <a href="https://booksy.com" target="_blank" rel="noreferrer" className="mobile-cta-btn mobile-cta-book">
          <Calendar size={16} /> Book on Booksy
        </a>
      </div>
    </div>
  );
}

export default App;

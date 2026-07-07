import React, { useState, useEffect } from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import CTASection from '../components/CTASection';
import { X } from 'lucide-react';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeImage, setActiveImage] = useState(null);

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
  }, [activeFilter]); // Trigger animations again when filter shifts

  // Close lightbox on Escape key
  useEffect(() => {
    if (!activeImage) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveImage(null);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeImage]);



  const galleryImages = [
    { id: 1, title: 'High Fade Crop', category: 'fades', src: '/images/gallery1.png' },
    { id: 2, title: 'Classic Straight Razor Shave', category: 'classic', src: '/images/gallery2.png' },
    { id: 3, title: 'Premium Shop Lounge', category: 'classic', src: '/images/gallery3.png' },
    {
      id: 4,
      title: 'Modern Slick Back Fade',
      category: 'fades',
      src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop'
    },
    { id: 5, title: 'Beard Sculpting', category: 'beards', src: '/images/beard_sculpting.png' },
    { id: 6, title: 'Hot Towel Prep', category: 'classic', src: '/images/hot_towel_prep.png' },
    {
      id: 7,
      title: 'Clean Taper & Beard Lineup',
      category: 'beards',
      src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 8,
      title: 'Kids Low Fade',
      category: 'kids',
      src: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 9,
      title: 'Custom Graphic Design Lines',
      category: 'designs',
      src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const filteredImages = activeFilter === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeFilter);

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Razor Cuts Barbershop Lookbook",
    "description": "Visual portfolio of skin fades, beard shaves, kids cuts, and hair designs in Goose Creek, SC.",
    "image": galleryImages.map(img => img.src)
  };

  return (
    <div className="page-fade-in">
      <SEO
        title="Grooming Lookbook &amp; Hair Styles"
        description="Explore the Razor Cuts barbershop lookbook. Filter cuts by fades, classic trims, beard sculpting, graphics, and kids hairstyles."
        schema={gallerySchema}
      />

      <PageHero
        title="The Lookbook"
        pretitle="Portfolio"
        subtitle="Explore verified craft from our master barbers. Filter categories to find your next signature style."
      />

      {/* Filter Tabs */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)', paddingBottom: 0 }}>
        <div className="container">
          <div className="services-tabs" role="tablist" aria-label="Lookbook categories" style={{ margin: 0 }}>
            {[
              { key: 'all', label: 'All Cuts' },
              { key: 'fades', label: 'Skin Fades' },
              { key: 'beards', label: 'Beards & Shaves' },
              { key: 'classic', label: 'Classic Cuts' },
              { key: 'kids', label: 'Kids' },
              { key: 'designs', label: 'Designs' },
            ].map(({ key, label }) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeFilter === key}
                className={`tab-btn ${activeFilter === key ? 'active' : ''}`}
                onClick={() => setActiveFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Asymmetric Grid */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="lookbook-grid stagger-children" role="list" aria-label="Haircut gallery">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="lookbook-item"
                role="listitem"
                onClick={() => setActiveImage(image.src)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveImage(image.src);
                  }
                }}
                tabIndex={0}
                aria-label={`${image.title} - click to enlarge`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="lookbook-img"
                  loading="lazy"
                  width="400"
                  height="400"
                />
                <div className="lookbook-overlay" aria-hidden="true">
                  <div className="lookbook-info">
                    <h4>{image.title}</h4>
                    <span>Tap to expand</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal */}
          {activeImage && (
            <div
              className="lightbox-modal"
              onClick={() => setActiveImage(null)}
              role="dialog"
              aria-modal="true"
              aria-label="Enlarged image"
            >
              <button
                className="lightbox-close"
                onClick={() => setActiveImage(null)}
                aria-label="Close image viewer (Escape)"
              >
                <X size={24} aria-hidden="true" />
              </button>
              <div
                className="lightbox-content"
                onClick={(e) => e.stopPropagation()}
              >
                <img src={activeImage} alt="Enlarged haircut detail" />
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Gallery;

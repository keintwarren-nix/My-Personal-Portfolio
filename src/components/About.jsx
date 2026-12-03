import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Compass,
  Expand,
  GraduationCap,
  MapPin,
  Palette,
  Search,
  Target,
  X,
} from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';
import { assets } from '../lib/assets';
import './About.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FACT_ICONS = [MapPin, GraduationCap, Target, Search];

const ABOUT_PILLARS = [
  {
    icon: Code2,
    title: 'Full-Stack Web',
    copy: 'Building responsive web apps with React.js, Spring Boot, Node.js, PostgreSQL, and Supabase.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Security',
    copy: 'Hands-on with AWS Foundations, deployment workflows, Linux (Kali), and Active Directory.',
  },
  {
    icon: Palette,
    title: 'UI/UX & Growth',
    copy: 'Designing clear interfaces in Figma and Canva while staying hardworking and eager to learn.',
  },
];

export function About() {
  const sectionRef = useRef(null);
  const lightboxCloseRef = useRef(null);
  const {
    data: { profile },
    reducedMotion,
  } = usePortfolio();

  const photos = profile.gallery || [];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [brokenIds, setBrokenIds] = useState({});

  const activePhoto = photos[activePhotoIndex] || null;

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.about-photo-mask',
        { clipPath: 'inset(0 100% 0 0 round 18px)' },
        {
          clipPath: 'inset(0 0% 0 0 round 18px)',
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-photo-mask',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.to('.about-parallax-layer', {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.from('.about-fact-card, .about-pillar-card', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.about-facts-grid',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Let Esc and Arrow keys navigate the enlarged photo lightbox
  useEffect(() => {
    if (!lightboxOpen || photos.length === 0) return undefined;
    lightboxCloseRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActivePhotoIndex((prev) => (prev + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActivePhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, photos.length]);

  const goPrev = () => {
    if (photos.length === 0) return;
    setActivePhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (photos.length === 0) return;
    setActivePhotoIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <section id="about" ref={sectionRef} className="about section" aria-labelledby="about-heading">
      {/* Scenic lighthouse sunset backdrop from Assets/about me background.png */}
      <div className="about-bg-layer" aria-hidden="true">
        <img
          src={assets.about.background}
          alt=""
          width={1600}
          height={900}
          loading="lazy"
          className="about-bg-img"
        />
        <div className="about-bg-scrim" />
      </div>

      {/* Subtle compass watermark in bottom-left */}
      <div className="about-compass-watermark" aria-hidden="true">
        <Compass size={260} strokeWidth={1} />
      </div>

      <div className="container">
        <div className="about-layout">
          {/* Left Column: Gold-accented Photo Gallery */}
          <div className="about-visual-col">
            <div className="about-gallery-wrap about-parallax-layer">
              {/* Diagonal accent slashes top-left */}
              <div className="about-corner-slashes" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <div className="about-photo-mask">
                {activePhoto && !brokenIds[activePhoto.id] ? (
                  <img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    width={520}
                    height={600}
                    loading="lazy"
                    className="about-photo-img"
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [activePhoto.id]: true }))
                    }
                  />
                ) : (
                  <div className="about-photo-fallback" aria-label="Portrait placeholder">
                    <span>{profile.monogram}</span>
                  </div>
                )}

                {photos.length > 1 && (
                  <div className="about-gallery-controls">
                    <button
                      type="button"
                      className="about-gallery-arrow"
                      onClick={goPrev}
                      aria-label="Previous photo"
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      className="about-gallery-expand"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`View larger photo (${activePhoto?.label || 'Gallery'})`}
                    >
                      <Expand size={15} aria-hidden="true" />
                      <span>
                        {activePhotoIndex + 1} / {photos.length}
                      </span>
                    </button>

                    <button
                      type="button"
                      className="about-gallery-arrow"
                      onClick={goNext}
                      aria-label="Next photo"
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {photos.length > 1 && (
                <div className="about-thumbs" role="group" aria-label="My photo gallery">
                  {photos.map((photo, idx) => {
                    const isSelected = idx === activePhotoIndex;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        className={`about-thumb${isSelected ? ' is-selected' : ''}`}
                        aria-label={`Show photo ${idx + 1}: ${photo.label}`}
                        aria-pressed={isSelected}
                        onClick={() => setActivePhotoIndex(idx)}
                      >
                        {!brokenIds[photo.id] ? (
                          <img
                            src={photo.src}
                            alt=""
                            width={72}
                            height={72}
                            loading="lazy"
                            onError={() =>
                              setBrokenIds((prev) => ({ ...prev, [photo.id]: true }))
                            }
                          />
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Get To Know Me + Bio + Quick Facts + Focus Cards */}
          <div className="about-body-col">
            <header className="about-heading-block">
              <div className="about-eyebrow-rule">
                <span className="about-rule-line" aria-hidden="true" />
                <span className="about-eyebrow-text">GET TO KNOW ME</span>
                <span className="about-rule-line" aria-hidden="true" />
              </div>

              <h2 id="about-heading" className="about-display-title">
                <span>ABOUT</span> <span className="is-accent">ME</span>
              </h2>

              <p className="about-bio-copy">{profile.bio}</p>
            </header>

            <div className="about-facts-grid">
              {profile.aboutFacts.map((fact, idx) => {
                const Icon = FACT_ICONS[idx % FACT_ICONS.length];
                return (
                  <article key={fact.label} className="about-fact-card">
                    <div className="about-fact-icon" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="about-fact-label">{fact.label}</h3>
                      <p className="about-fact-value">{fact.value}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="about-skills-divider">
              <span className="about-rule-line" aria-hidden="true" />
              <span className="about-eyebrow-text">SKILLS</span>
              <span className="about-rule-line" aria-hidden="true" />
            </div>

            <div className="about-pillars-grid" aria-label="Strengths and focus">
              {ABOUT_PILLARS.map((pillar) => {
                const PillarIcon = pillar.icon;
                return (
                  <article key={pillar.title} className="about-pillar-card">
                    <div className="about-pillar-head">
                      <span className="about-pillar-icon" aria-hidden="true">
                        <PillarIcon size={16} />
                      </span>
                      <h3>{pillar.title}</h3>
                    </div>
                    <p>{pillar.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom gold hairline & star divider */}
        <div className="about-bottom-rule" aria-hidden="true">
          <span className="about-bottom-line" />
          <span className="about-bottom-star">✦</span>
          <span className="about-bottom-line" />
        </div>
      </div>

      {/* Lightbox modal for browsing photos full-size */}
      {lightboxOpen && activePhoto && (
        <div
          className="about-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo gallery: ${activePhoto.label}`}
          onClick={() => setLightboxOpen(false)}
        >
          <div className="about-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <div className="about-lightbox__bar">
              <span>
                {activePhoto.label} ({activePhotoIndex + 1} of {photos.length})
              </span>
              <button
                ref={lightboxCloseRef}
                type="button"
                className="about-lightbox__close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photo viewer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="about-lightbox__stage">
              <button
                type="button"
                className="about-lightbox__nav"
                onClick={goPrev}
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <img src={activePhoto.src} alt={activePhoto.alt} className="about-lightbox__img" />
              <button
                type="button"
                className="about-lightbox__nav"
                onClick={goNext}
                aria-label="Next photo"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Download, Github, Mail } from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';
import { Particles } from './Particles';
import './Hero.css';

gsap.registerPlugin(useGSAP);

export function Hero() {
  const containerRef = useRef(null);
  const {
    data: { profile },
    reducedMotion,
  } = usePortfolio();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(profile.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Cycle through role titles with a typewriter effect
  useEffect(() => {
    if (reducedMotion) {
      setTypedText(profile.roles[0]);
      return undefined;
    }

    const currentRole = profile.roles[roleIndex];
    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && typedText === currentRole) {
      delay = 1750;
    } else if (isDeleting && typedText === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % profile.roles.length);
      } else if (isDeleting) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, reducedMotion, profile.roles]);

  // Intro zoom, staggered name words, and large fused portrait reveal
  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-zoom-stage', {
        scale: 0.96,
        opacity: 0,
        duration: 0.65,
        clearProps: 'transform',
      })
        .from(
          '.hero-kinetic-word',
          {
            y: 34,
            opacity: 0,
            duration: 0.55,
            stagger: 0.07,
            clearProps: 'transform',
          },
          '-=0.35'
        )
        .fromTo(
          '.hero-portrait-mask',
          { clipPath: 'circle(0% at 58% 48%)', scale: 0.96, opacity: 0 },
          {
            clipPath: 'circle(90% at 58% 48%)',
            scale: 1,
            opacity: 1,
            duration: 0.95,
            ease: 'power2.out',
            clearProps: 'transform,clipPath',
          },
          '-=0.45'
        )
        .from(
          '.hero-stagger',
          {
            y: 16,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            clearProps: 'transform',
          },
          '-=0.55'
        );
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  const nameWords = profile.name.split(' ');
  const firstWords = nameWords.slice(0, -1);
  const lastWord = nameWords[nameWords.length - 1];

  return (
    <section id="home" ref={containerRef} className="hero section" aria-labelledby="hero-heading">
      <div className="hero-ambient-glow" aria-hidden="true" />
      <Particles />

      {/* Full-bleed Hero visual stage on desktop (stacks normally on mobile/tablet) */}
      <div className="hero-portrait-stage hero-portrait-stage--desktop">
        <div className="hero-portrait-mask">
          {!imgError && profile.avatar ? (
            <img
              src={profile.avatar}
              alt={profile.avatarAlt}
              width={1200}
              height={900}
              className="hero-portrait-img"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="hero-portrait-fallback" role="img" aria-label={profile.avatarAlt}>
              <span>{profile.monogram}</span>
            </div>
          )}
        </div>
      </div>

      <div className="container hero-zoom-stage">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow hero-stagger">PORTFOLIO · CIT-U · BSIT</span>

            <h1 id="hero-heading" className="hero-title">
              <span className="sr-only">{profile.name}</span>
              <span aria-hidden="true" className="hero-title-lines">
                <span className="hero-kinetic-line">
                  {firstWords.map((word, index) => (
                    <span key={`${word}-${index}`} className="hero-kinetic-word">
                      {word}
                    </span>
                  ))}
                </span>
                <span className="hero-kinetic-line">
                  <span className="hero-kinetic-word is-italic-accent">{lastWord}</span>
                </span>
              </span>
            </h1>

            <p className="hero-role-line hero-stagger">
              <span className="hero-role-prefix">{profile.title} · </span>
              <span className="hero-typewriter" aria-live="polite">
                {typedText}
              </span>
              {!reducedMotion && <span className="hero-cursor" aria-hidden="true" />}
            </p>

            <p className="hero-bio hero-stagger">{profile.bio}</p>

            <div className="hero-cta-row hero-stagger">
              <a href="#projects" className="hero-outline-pill light-sweep">
                <span>View Projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-primary light-sweep">
                <Mail size={16} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-links hero-stagger" aria-label="Profile links">
              <a
                href={profile.links.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-link-chip"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub (@{profile.githubUsername})</span>
              </a>

              <a
                href={profile.links.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                download={profile.links.resume.filename}
                className="hero-link-chip"
              >
                <Download size={15} aria-hidden="true" />
                <span>{profile.links.resume.label}</span>
              </a>
            </div>
          </div>

          {/* Mobile/tablet portrait inside the flow */}
          <div className="hero-portrait-stage hero-portrait-stage--mobile">
            <div className="hero-portrait-mask">
              {!imgError && profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.avatarAlt}
                  width={1200}
                  height={900}
                  className="hero-portrait-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="hero-portrait-fallback" role="img" aria-label={profile.avatarAlt}>
                  <span>{profile.monogram}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="hero-editorial-footer hero-stagger">
          <span>{profile.location.toUpperCase()}</span>
          <span>OPEN TO INTERNSHIP</span>
        </div>
      </div>
    </section>
  );
}

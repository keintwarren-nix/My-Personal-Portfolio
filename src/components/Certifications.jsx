import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { RotateCw, ShieldCheck } from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';
import './Certifications.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Certifications() {
  const sectionRef = useRef(null);
  const {
    data: { certifications },
    reducedMotion,
  } = usePortfolio();
  const [flippedIds, setFlippedIds] = useState({});
  const [logoErrors, setLogoErrors] = useState({});

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from('.cert-card-wrap', {
        scale: 0.94,
        y: 20,
        opacity: 0,
        duration: 0.42,
        stagger: 0.05,
        ease: 'back.out(1.2)',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.certs-grid',
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const toggleFlip = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="certifications section"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Continuous Learning</span>
          <h2 id="certifications-heading" className="section-title">
            Certifications
          </h2>
          <p className="section-subtitle">
            Ordered newest first. Select any certificate card to flip and inspect details.
          </p>
        </div>

        <div className="certs-grid">
          {certifications.map((cert) => {
            const isFlipped = Boolean(flippedIds[cert.id]);
            const hasLogo = Boolean(cert.logo) && !logoErrors[cert.id];

            return (
              <div key={cert.id} className="cert-card-wrap">
                <button
                  type="button"
                  className={`cert-card${isFlipped ? ' is-flipped' : ''}${
                    reducedMotion ? ' is-reduced' : ''
                  }`}
                  aria-pressed={isFlipped}
                  aria-label={`${cert.title} — ${cert.issuer}, ${cert.date}. Press to ${
                    isFlipped ? 'show summary' : 'flip for details'
                  }`}
                  onClick={() => toggleFlip(cert.id)}
                >
                  <div className="cert-card__inner">
                    {/* Front */}
                    <div className="cert-face cert-face--front">
                      <div className="cert-top-row">
                        <div className="cert-logo-box">
                          {hasLogo ? (
                            <img
                              src={cert.logo}
                              alt={cert.logoAlt}
                              width={40}
                              height={40}
                              loading="lazy"
                              className="cert-logo-img"
                              onError={() =>
                                setLogoErrors((prev) => ({ ...prev, [cert.id]: true }))
                              }
                            />
                          ) : (
                            <ShieldCheck size={24} aria-hidden="true" className="cert-logo-fallback" />
                          )}
                        </div>
                        <span className="cert-date">{cert.date}</span>
                      </div>

                      <div className="cert-front-body">
                        <h3 className="cert-title">{cert.title}</h3>
                        <p className="cert-issuer">
                          {cert.todo ? (
                            <span className="todo-badge">{cert.issuer}</span>
                          ) : (
                            cert.issuer
                          )}
                        </p>
                      </div>

                      <div className="cert-flip-hint">
                        <RotateCw size={14} aria-hidden="true" />
                        <span>Flip for details</span>
                      </div>
                    </div>

                    {/* Back */}
                    <div className="cert-face cert-face--back">
                      <div className="cert-top-row">
                        <span className="cert-category-pill">{cert.category}</span>
                        <span className="cert-date">{cert.date}</span>
                      </div>
                      <h3 className="cert-title cert-title--back">{cert.title}</h3>
                      <p className="cert-details-text">{cert.details}</p>
                      <div className="cert-flip-hint">
                        <RotateCw size={14} aria-hidden="true" />
                        <span>Flip back</span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

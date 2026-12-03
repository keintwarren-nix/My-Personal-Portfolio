import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';
import './Education.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Education() {
  const sectionRef = useRef(null);
  const {
    data: { education },
    reducedMotion,
    refreshScrollLayout,
  } = usePortfolio();
  const [expandedId, setExpandedId] = useState(education[0]?.id ?? null);

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from('.timeline-line-progress', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.timeline-list',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.timeline-item', {
        x: -18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.timeline-list',
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const toggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
    refreshScrollLayout();
  };

  return (
    <section
      id="education"
      ref={sectionRef}
      className="education section"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
        </div>

        <div className="timeline-wrap">
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-line-progress" />
          </div>

          <ol className="timeline-list">
            {education.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <li key={item.id} className="timeline-item">
                  <span className="timeline-node" aria-hidden="true">
                    <GraduationCap size={16} />
                  </span>

                  <div className="timeline-card">
                    <div className="timeline-card__head">
                      <div>
                        <span className="timeline-period">{item.period}</span>
                        <h3 className="timeline-school">{item.institution}</h3>
                        <p className="timeline-program">{item.program}</p>
                      </div>

                      <div className="timeline-actions">
                        {item.honors && (
                          <span className="timeline-honors">
                            <Award size={14} aria-hidden="true" />
                            <span>{item.honors}</span>
                          </span>
                        )}
                        <button
                          type="button"
                          className="timeline-toggle"
                          aria-expanded={isOpen}
                          aria-controls={`edu-details-${item.id}`}
                          onClick={() => toggleItem(item.id)}
                        >
                          <span>{isOpen ? 'Less' : 'Details'}</span>
                          {isOpen ? (
                            <ChevronUp size={16} aria-hidden="true" />
                          ) : (
                            <ChevronDown size={16} aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div
                      id={`edu-details-${item.id}`}
                      className="timeline-details"
                      hidden={!isOpen}
                    >
                      <ul>
                        {item.details.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

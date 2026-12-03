import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronDown, ChevronUp, Code2, Cloud, Database, Layers, Shield, Wrench } from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';
import './Skills.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CATEGORY_ICONS = {
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  cloud: Cloud,
  security: Shield,
  tools: Wrench,
};

export function Skills() {
  const sectionRef = useRef(null);
  const {
    data: { skillCategories, coreCompetencies },
    reducedMotion,
    refreshScrollLayout,
  } = usePortfolio();
  const [showCompetencyDetails, setShowCompetencyDetails] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from('.skill-card', {
        scale: 0.95,
        y: 22,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'back.out(1.2)',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.skill-chip', {
        scale: 0.9,
        opacity: 0,
        duration: 0.3,
        stagger: 0.03,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const handleToggleDetails = () => {
    setShowCompetencyDetails((prev) => !prev);
    refreshScrollLayout();
  };

  return (
    <section id="skills" ref={sectionRef} className="skills section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Toolkit</span>
          <h2 id="skills-heading" className="section-title">
            Skills &amp; Core Competencies
          </h2>
          <p className="section-subtitle">
            Organized by domain without arbitrary percentage bars — just the languages, frameworks,
            cloud platforms, and security tools I actively work with.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <article key={category.id} className="skill-card">
                <div className="skill-card__head">
                  <div className="skill-card__morph-badge" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="skill-card__title">{category.title}</h3>
                </div>
                <ul className="skill-chip-list" aria-label={category.title}>
                  {category.items.map((item) => (
                    <li key={item} className="skill-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Extra breakdown hidden until the user clicks to expand */}
        <div className="competencies-panel">
          <div className="competencies-header">
            <div>
              <h3 className="competencies-title">Core Competencies</h3>
              <p className="competencies-sub">
                High-level areas of strength across software, data, cloud, security, and design.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline competencies-toggle"
              aria-expanded={showCompetencyDetails}
              aria-controls="core-competencies-details"
              onClick={handleToggleDetails}
            >
              <span>{showCompetencyDetails ? 'Hide details' : 'Explore competencies'}</span>
              {showCompetencyDetails ? (
                <ChevronUp size={17} aria-hidden="true" />
              ) : (
                <ChevronDown size={17} aria-hidden="true" />
              )}
            </button>
          </div>

          <ul className="competency-chips" aria-label="Core competency domains">
            {coreCompetencies.map((comp) => (
              <li key={comp.id} className="competency-chip">
                {comp.title}
              </li>
            ))}
          </ul>

          <div
            id="core-competencies-details"
            className={`competencies-details${showCompetencyDetails ? ' is-open' : ''}`}
            hidden={!showCompetencyDetails}
          >
            <div className="competencies-detail-grid">
              {coreCompetencies.map((comp) => (
                <div key={comp.id} className="competency-detail-card">
                  <h4>{comp.title}</h4>
                  <p>{comp.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { usePortfolio } from '../core/PortfolioContext';
import { animate, killTweens } from '../lib/animate';
import { ProjectCard } from './ProjectCard';
import { ProjectDetail } from './ProjectDetail';
import './Projects.css';

gsap.registerPlugin(useGSAP);

export function ProjectGallery() {
  const {
    data: { projects },
    reducedMotion,
    refreshScrollLayout,
  } = usePortfolio();

  const sectionRef = useRef(null);
  const demoRef = useRef(null);
  const cardRefs = useRef([]);
  const slideRefs = useRef([]);
  const contentRef = useRef(null);
  const maskRef = useRef(null);
  const closeBtnRef = useRef(null);

  const isAnimating = useRef(false);
  const gsapCtxRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(null);

  // Set up GSAP context and clean it up if the gallery unmounts
  useGSAP(
    () => {
      gsapCtxRef.current = gsap.context(() => {}, demoRef);
      return () => {
        gsapCtxRef.current?.revert();
      };
    },
    { scope: demoRef }
  );

  const runInContext = useCallback((fn) => {
    if (gsapCtxRef.current) {
      return gsapCtxRef.current.add(fn);
    }
    return fn();
  }, []);

  const closeProject = useCallback(async () => {
    if (isAnimating.current || activeIndex === null) return;
    isAnimating.current = true;

    const prevIndex = activeIndex;
    const dur = reducedMotion ? 0 : 0.32;
    const detailEl = contentRef.current;
    const neighborCards = cardRefs.current.filter((_, idx) => idx !== prevIndex);
    const activeSlide = slideRefs.current[prevIndex];

    try {
      const staggerTargets = detailEl ? detailEl.querySelectorAll('.detail-stagger') : [];
      killTweens([detailEl, ...staggerTargets, ...neighborCards, activeSlide]);

      // Slide the details panel out first
      if (detailEl && dur > 0) {
        await animate(detailEl, dur * 0.75, {
          opacity: 0,
          y: 12,
          ease: 'power2.in',
        });
      }

      // Bring the other cards and active dot back to normal together
      await Promise.all([
        animate(neighborCards, dur, {
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }),
        activeSlide
          ? animate(activeSlide, dur * 0.7, {
              scale: 1,
              ease: 'power2.out',
              clearProps: 'transform',
            })
          : Promise.resolve(),
      ]);

      setActiveIndex(null);
      refreshScrollLayout();

      // Put keyboard focus back on the card that opened it
      window.requestAnimationFrame(() => {
        cardRefs.current[prevIndex]?.focus();
      });
    } finally {
      isAnimating.current = false;
    }
  }, [activeIndex, reducedMotion, refreshScrollLayout]);

  const openProject = useCallback(
    async (index) => {
      if (isAnimating.current) return;

      // Clicking the card that's already open closes it
      if (activeIndex === index) {
        await closeProject();
        return;
      }

      isAnimating.current = true;
      const dur = reducedMotion ? 0 : 0.42;

      try {
        const allCards = cardRefs.current.filter(Boolean);
        killTweens(allCards);

        setActiveIndex(index);

        // Wait one frame so React puts #project-content-${index} on the page first
        await new Promise((resolve) => window.requestAnimationFrame(resolve));

        await runInContext(async () => {
          const neighborCards = cardRefs.current.filter((_, idx) => idx !== index);
          const activeCard = cardRefs.current[index];
          const activeSlide = slideRefs.current[index];
          const inactiveSlides = slideRefs.current.filter((_, idx) => idx !== index);
          const detailEl = contentRef.current;
          const maskEl = maskRef.current;

          if (detailEl) {
            gsap.set(detailEl, { opacity: 0, y: dur === 0 ? 0 : 18 });
          }
          if (maskEl && dur > 0) {
            gsap.set(maskEl, { clipPath: 'inset(0% 100% 0% 0% round 16px)' });
          }

          // Shrink other cards, spotlight the chosen one, pop the dot, and open the image mask
          await Promise.all([
            animate(neighborCards, dur, {
              opacity: 0.48,
              scale: 0.96,
              ease: 'power2.out',
            }),
            activeCard
              ? animate(activeCard, dur, {
                  opacity: 1,
                  scale: 1,
                  ease: 'power2.out',
                })
              : Promise.resolve(),
            activeSlide
              ? animate(activeSlide, dur * 0.85, {
                  scale: 1.18,
                  ease: 'back.out(1.6)',
                })
              : Promise.resolve(),
            animate(inactiveSlides, dur * 0.6, {
              scale: 1,
              ease: 'power2.out',
            }),
            maskEl
              ? animate(maskEl, dur * 1.15, {
                  clipPath: 'inset(0% 0% 0% 0% round 16px)',
                  ease: 'power3.out',
                })
              : Promise.resolve(),
          ]);

          // Fade in the panel, then stagger the text and chips inside
          if (detailEl) {
            await animate(detailEl, dur * 0.75, {
              opacity: 1,
              y: 0,
              ease: 'power2.out',
            });

            const staggerEls = detailEl.querySelectorAll('.detail-stagger');
            if (staggerEls.length > 0 && dur > 0) {
              gsap.fromTo(
                staggerEls,
                { y: 12, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.34,
                  stagger: 0.03,
                  ease: 'power2.out',
                  clearProps: 'transform',
                }
              );
            }
          }
        });

        refreshScrollLayout();

        // Send keyboard focus into the opened panel
        window.requestAnimationFrame(() => {
          closeBtnRef.current?.focus();
        });
      } finally {
        isAnimating.current = false;
      }
    },
    [activeIndex, closeProject, reducedMotion, runInContext, refreshScrollLayout]
  );

  // Close with Esc
  useEffect(() => {
    if (activeIndex === null) return undefined;
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeProject();
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [activeIndex, closeProject]);

  const activeProject = activeIndex !== null ? projects[activeIndex] : null;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects section"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Work</span>
          <h2 id="projects-heading" className="section-title">
            Selected Projects
          </h2>
          <p className="section-subtitle">
            Select any card below to open the Timed Card Opening view — check out the cipher
            mini-games, SmartTrav&apos;s goals, and tech stacks.
          </p>
        </div>

        <div id="demo" ref={demoRef} className="projects-stage">
          <div className="projects-gallery" role="list" aria-label="Featured projects">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isActive={activeIndex === index}
                hasActiveSelection={activeIndex !== null}
                onSelect={openProject}
                cardRef={(el) => {
                  cardRefs.current[index] = el;
                }}
              />
            ))}
          </div>

          {/* Slide dots built from the projects array */}
          <div className="slide-controls">
            <div
              id="slide-numbers"
              className="slide-numbers"
              role="group"
              aria-label="Project slide indicators"
            >
              {projects.map((project, index) => {
                const isSelected = activeIndex === index;
                return (
                  <button
                    key={project.id}
                    type="button"
                    id={`slide-item-${index}`}
                    ref={(el) => {
                      slideRefs.current[index] = el;
                    }}
                    className={`item${isSelected ? ' is-active' : ''}`}
                    aria-label={`Select project ${index + 1}: ${project.title}`}
                    aria-pressed={isSelected}
                    onClick={() => openProject(index)}
                  >
                    <span className="sr-only">{project.title}</span>
                  </button>
                );
              })}
            </div>
            <span className="slide-hint">
              {activeProject
                ? `Viewing 0${activeIndex + 1} / 0${projects.length} — Press Esc to close`
                : `Click or press Enter on any of the ${projects.length} cards to expand`}
            </span>
          </div>

          {activeProject && (
            <ProjectDetail
              project={activeProject}
              index={activeIndex}
              onClose={closeProject}
              contentRef={contentRef}
              maskRef={maskRef}
              closeBtnRef={closeBtnRef}
            />
          )}
        </div>
      </div>
    </section>
  );
}

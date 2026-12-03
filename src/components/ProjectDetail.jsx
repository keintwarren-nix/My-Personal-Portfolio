import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ExternalLink, Github, Info, Layers, Target, X } from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';

export function ProjectDetail({
  project,
  index,
  onClose,
  contentRef,
  maskRef,
  closeBtnRef,
}) {
  const { reducedMotion } = usePortfolio();
  const [activeShot, setActiveShot] = useState(0);
  const [imgError, setImgError] = useState(false);
  const goalsRef = useRef(null);

  useEffect(() => {
    setActiveShot(0);
    setImgError(false);
  }, [project.id]);

  // Roll SmartTrav's goal numbers up from zero when opened
  useEffect(() => {
    if (!project.goals || !goalsRef.current || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const counters = goalsRef.current.querySelectorAll('.goal-count');
      counters.forEach((el) => {
        const raw = el.getAttribute('data-target') || '0';
        const match = raw.match(/^([+-]?)(\d+)(.*)$/);
        if (!match) return;
        const prefix = match[1];
        const targetVal = Number(match[2]);
        const suffix = match[3];
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, goalsRef);

    return () => ctx.revert();
  }, [project.id, project.goals, reducedMotion]);

  const currentShot = project.images?.[activeShot] || null;

  return (
    <div
      id={`project-content-${index}`}
      ref={contentRef}
      className="project-detail"
      role="region"
      aria-labelledby={`project-detail-title-${index}`}
    >
      <div className="project-detail__header detail-stagger">
        <div className="project-detail__heading-group">
          <span className="project-detail__eyebrow">
            0{index + 1} · {project.category}
          </span>
          <h3 id={`project-detail-title-${index}`} className="project-detail__title">
            {project.title}
          </h3>
          <p className="project-detail__tagline">{project.tagline}</p>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          className="project-detail__close"
          onClick={onClose}
          aria-label={`Close ${project.title} details`}
        >
          <X size={20} aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      <div className="project-detail__grid">
        {/* Preview screenshot or fallback card */}
        <div className="project-detail__media-col">
          <div ref={maskRef} className="project-detail__mask">
            {currentShot && !imgError ? (
              <img
                src={currentShot.src}
                alt={currentShot.alt}
                width={800}
                height={480}
                loading="lazy"
                className="project-detail__img"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="project-detail__fallback">
                <Layers size={34} aria-hidden="true" />
                <p className="project-detail__fallback-title">
                  {project.isPlaceholderProject ? 'Details Coming Soon' : `${project.title} Preview`}
                </p>
                <span className="todo-badge">
                  TODO: Add {project.id}-1.png screenshot
                </span>
              </div>
            )}
          </div>

          {project.images && project.images.length > 1 && (
            <div className="project-detail__thumbs" role="group" aria-label="Project screenshots">
              {project.images.map((shot, shotIdx) => (
                <button
                  key={shot.caption}
                  type="button"
                  className={`project-detail__thumb${activeShot === shotIdx ? ' is-selected' : ''}`}
                  onClick={() => {
                    setActiveShot(shotIdx);
                    setImgError(false);
                  }}
                >
                  {shot.caption}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Project summary, goals, tech chips, and links */}
        <div className="project-detail__info-col">
          <div className="project-detail__meta-row detail-stagger">
            <div className="project-detail__meta-item">
              <span className="meta-label">Status</span>
              <span className="meta-value">{project.status}</span>
            </div>
            <div className="project-detail__meta-item">
              <span className="meta-label">Role</span>
              <span className="meta-value">{project.role}</span>
            </div>
          </div>

          <p className="project-detail__context detail-stagger">
            <Info size={16} aria-hidden="true" />
            <span>{project.context}</span>
          </p>

          <p className="project-detail__desc detail-stagger">{project.description}</p>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="project-detail__highlights detail-stagger">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          {project.goals && project.goals.length > 0 && (
            <div ref={goalsRef} className="project-detail__goals detail-stagger">
              <div className="goals-heading">
                <Target size={16} aria-hidden="true" />
                <span>Project Goals (Targets, not measured results)</span>
              </div>
              <div className="goals-grid">
                {project.goals.map((goal) => (
                  <div key={goal.label} className="goal-card">
                    <span className="goal-count" data-target={goal.value}>
                      {goal.value}
                    </span>
                    <span className="goal-label">{goal.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="project-detail__tech detail-stagger">
            <span className="meta-label">Technology Stack</span>
            <ul className="project-detail__tech-list" aria-label="Technologies used">
              {project.tech.map((tech) => (
                <li key={tech} className="project-tech-chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {(project.repoUrl || project.liveUrl) && (
            <div className="project-detail__links detail-stagger">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary light-sweep"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

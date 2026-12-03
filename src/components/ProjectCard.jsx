import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Lock, MapPin, Sparkles } from 'lucide-react';

const FALLBACK_ICONS = {
  cipherquest: Lock,
  smarttrav: MapPin,
  aquahaven: Sparkles,
  photoflex: FolderGit2,
};

export function ProjectCard({
  project,
  index,
  isActive,
  hasActiveSelection,
  onSelect,
  cardRef,
}) {
  const [imgError, setImgError] = useState(false);
  const coverImage = project.images?.[0] || null;
  const FallbackIcon = FALLBACK_ICONS[project.id] || FolderGit2;

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(index);
    }
  };

  return (
    <article
      id={`project-card-${index}`}
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      aria-controls={`project-content-${index}`}
      className={`project-card light-sweep${isActive ? ' is-active' : ''}${
        hasActiveSelection && !isActive ? ' is-neighbor' : ''
      }${project.isPlaceholderProject ? ' is-placeholder' : ''}`}
      onClick={() => onSelect(index)}
      onKeyDown={handleKeyDown}
    >
      <div className="project-card__media">
        {coverImage && !imgError ? (
          <img
            src={coverImage.src}
            alt={coverImage.alt}
            width={640}
            height={400}
            loading="lazy"
            className="project-card__img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="project-card__fallback" aria-label={`${project.title} preview placeholder`}>
            <div className="project-card__fallback-grid" aria-hidden="true" />
            <div className="project-card__fallback-badge">
              <FallbackIcon size={26} aria-hidden="true" />
              <span>{project.isPlaceholderProject ? 'Details Coming Soon' : 'Screenshot TODO'}</span>
            </div>
          </div>
        )}
        <div className="project-card__scrim" aria-hidden="true" />
      </div>

      <div className="project-card__overlay">
        <div className="project-card__meta">
          <span className="project-card__index">0{index + 1}</span>
          <span className="project-card__category">{project.category}</span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__tagline">{project.tagline}</p>

        <div className="project-card__cta">
          <span>{isActive ? 'Viewing details' : 'Open presentation'}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

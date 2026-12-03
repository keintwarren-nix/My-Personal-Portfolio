import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, GitFork, Star } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { usePortfolio } from '../core/PortfolioContext';
import { fetchGithubRepos } from '../lib/github';
import './GithubRepos.css';

export function GithubRepos() {
  const { refreshScrollLayout } = usePortfolio();
  const [sectionRef, isVisible] = useInView();

  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRepos = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchGithubRepos();
      setRepos(result.repos);
    } finally {
      setLoading(false);
      refreshScrollLayout();
    }
  }, [refreshScrollLayout]);

  useEffect(() => {
    loadRepos();
  }, [loadRepos]);

  return (
    <section
      id="github"
      ref={sectionRef}
      className={`github-section section reveal-fade${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="github-heading"
    >
      <div className="container">
        <div className="section-header github-header-row">
          <div>
            <span className="section-eyebrow">Open Source &amp; Repositories</span>
            <h2 id="github-heading" className="section-title">
              GitHub Repositories
            </h2>
            <p className="section-subtitle">
              Selected project repositories across Java games and full-stack web apps, fetched via
              the GitHub REST API and cached per session.
            </p>
          </div>
        </div>

        {loading && (
          <div className="github-grid" aria-busy="true" aria-label="Loading repositories">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="repo-skeleton" aria-hidden="true">
                <div className="skeleton-line skeleton-title" />
                <div className="skeleton-line skeleton-desc" />
                <div className="skeleton-line skeleton-desc short" />
                <div className="skeleton-line skeleton-meta" />
              </div>
            ))}
          </div>
        )}

        {!loading && repos.length > 0 && (
          <div className="github-grid">
            {repos.map((repo) => (
              <article key={repo.id} className="repo-card">
                <div>
                  <div className="repo-card__top">
                    <h3 className="repo-card__name">
                      <a href={repo.url} target="_blank" rel="noopener noreferrer">
                        <span>{repo.name}</span>
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    </h3>
                    <span className="repo-card__lang">{repo.language}</span>
                  </div>
                  <span className="repo-card__slug">{repo.repoSlug}</span>
                </div>

                <p className="repo-card__desc">{repo.description}</p>

                <div className="repo-card__footer">
                  <div className="repo-card__stats">
                    <span title="Stars">
                      <Star size={14} aria-hidden="true" />
                      <span>{repo.stars}</span>
                    </span>
                    <span title="Forks">
                      <GitFork size={14} aria-hidden="true" />
                      <span>{repo.forks}</span>
                    </span>
                  </div>
                  {repo.updatedAt ? (
                    <time dateTime={repo.updatedAt} className="repo-card__date">
                      Updated {new Date(repo.updatedAt).toLocaleDateString()}
                    </time>
                  ) : (
                    <span className="repo-card__date">GitHub Repository</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

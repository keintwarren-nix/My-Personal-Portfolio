import { ArrowUp, Github, Mail } from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';
import './Footer.css';

export function Footer() {
  const {
    data: { profile },
  } = usePortfolio();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-peak-banner">
          <div>
            <span className="footer-eyebrow">Mata Technologies — Skills Showcase Challenge</span>
            <h2 className="footer-heading">Thank you for exploring my work.</h2>
            <p className="footer-copy">
              Built with React, Vite, GSAP, and strict 60/30/10 accessible color design.
            </p>
          </div>
          <a href="#home" className="btn btn-primary light-sweep" aria-label="Back to top">
            <ArrowUp size={17} aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </div>

        <div className="footer-bottom">
          <p className="footer-legal">
            &copy; {year} {profile.name}. Crafted in {profile.location}.
          </p>

          <div className="footer-links">
            <a
              href={profile.links.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a href={`mailto:${profile.email}`} className="footer-link">
              <Mail size={16} aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

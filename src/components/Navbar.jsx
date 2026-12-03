import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';
import { ThemeToggle } from './ThemeToggle';
import './Navbar.css';

export function Navbar() {
  const {
    data: { profile, navItems },
    activeSection,
  } = usePortfolio();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const drawerRef = useRef(null);

  // Keep Contact as the sharp right-side CTA on desktop
  const desktopLinks = navItems.filter((item) => item.id !== 'contact');

  // Let Esc close the mobile drawer and keep Tab inside it while open
  useEffect(() => {
    if (!menuOpen) return undefined;

    const drawer = drawerRef.current;
    const focusables = drawer
      ? Array.from(drawer.querySelectorAll('a[href], button:not([disabled])'))
      : [];

    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#home" className="nav-brand" aria-label={`${profile.name} — Home`}>
          <span className="nav-brand__dot" aria-hidden="true" />
          <span className="nav-brand__text">{profile.shortName.toUpperCase()}</span>
        </a>

        <div className="nav-right-group">
          <nav className="nav-desktop" aria-label="Primary navigation">
            <ul className="nav-list">
              {desktopLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <a
              href="#contact"
              className={`nav-cta light-sweep${
                activeSection === 'contact' ? ' is-active-cta' : ''
              }`}
            >
              Contact
            </a>
            <button
              ref={toggleBtnRef}
              type="button"
              className="nav-hamburger"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        className={`nav-mobile-drawer${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="nav-mobile-list">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-mobile-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

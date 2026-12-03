import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';

gsap.registerPlugin(ScrollTrigger);

const PortfolioContext = createContext(null);

// Single app provider tying together theme, motion settings, active section, and layout sync
export function PortfolioProvider({ children }) {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState('home');

  // Keep track of which section is currently in view for the navbar
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sections = portfolioData.navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Recalculate scroll triggers whenever an accordion, panel, or repo list changes page height
  const refreshScrollLayout = useCallback(() => {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const value = useMemo(
    () => ({
      data: portfolioData,
      theme,
      toggleTheme,
      reducedMotion,
      activeSection,
      refreshScrollLayout,
    }),
    [theme, toggleTheme, reducedMotion, activeSection, refreshScrollLayout]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}

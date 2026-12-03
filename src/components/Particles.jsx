import { useEffect, useRef } from 'react';
import { usePortfolio } from '../core/PortfolioContext';

// Soft floating gold particles in the hero; pauses when offscreen or tab is hidden
export function Particles() {
  const canvasRef = useRef(null);
  const { reducedMotion } = usePortfolio();

  useEffect(() => {
    if (reducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = 0;
    let isOffscreen = false;
    let isTabHidden = document.hidden;
    let width = 0;
    let height = 0;
    let particles = [];

    const createParticles = () => {
      const count = window.innerWidth < 768 ? 14 : 32;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + 1.1,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        alpha: Math.random() * 0.45 + 0.18,
      }));
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 560;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const renderFrame = () => {
      if (isOffscreen || isTabHidden) {
        animationId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 167, 36, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(247, 167, 36, ${(1 - dist / 115) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(renderFrame);
    };

    const startIfReady = () => {
      if (!isOffscreen && !isTabHidden && !animationId) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isOffscreen = !entries[0]?.isIntersecting;
              startIfReady();
            },
            { threshold: 0.05 }
          )
        : null;

    const handleVisibility = () => {
      isTabHidden = document.hidden;
      startIfReady();
    };

    resize();
    if (observer) observer.observe(canvas);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    startIfReady();

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}

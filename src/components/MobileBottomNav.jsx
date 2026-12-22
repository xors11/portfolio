import { useEffect, useState } from 'react';
import { site } from '../data/site';

const OBSERVED_IDS = ['hero', 'about', 'work', 'milestones', 'experience', 'toolkit', 'contact'];

export function MobileBottomNav({ menuOpen = false }) {
  const [pastHero, setPastHero] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Sync with Lightbox open/close events anywhere on the page
  useEffect(() => {
    const onLightbox = (e) => setLightboxOpen(Boolean(e.detail));
    window.addEventListener('lightboxchange', onLightbox);
    return () => window.removeEventListener('lightboxchange', onLightbox);
  }, []);

  // Track when user has scrolled past the Hero
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        // Show bottom bar once less than ~35% of the hero remains visible
        setPastHero(!entry.isIntersecting || entry.intersectionRatio < 0.35);
      },
      { threshold: [0, 0.35, 0.6] }
    );

    heroObserver.observe(heroEl);
    return () => heroObserver.disconnect();
  }, []);

  // Track whichever section occupies the middle band of the viewport
  useEffect(() => {
    const elements = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length === 0) return;
        const id = visible[0].target.id;

        if (id === 'hero') {
          setActiveId('');
        } else if (id === 'toolkit') {
          setActiveId('experience');
        } else {
          setActiveId(id);
        }
      },
      {
        rootMargin: '-40% 0px -40% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isVisible = pastHero && !menuOpen && !lightboxOpen;
  const activeIndex = site.mobileNav.findIndex((item) => item.id === activeId);
  const hasActive = activeIndex !== -1;

  const handleTap = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerOffset = 64;
    const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);

    window.scrollTo({
      top: y,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });

    // Update URL hash cleanly without jumping
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
    setActiveId(id);
  };

  return (
    <nav
      aria-label="Sections"
      aria-hidden={!isVisible}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg transition-transform duration-[400ms] ease-poster motion-reduce:transition-none md:hidden ${
        isVisible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="relative grid h-[56px] w-full grid-cols-5">
        {/* Sliding 2px orange active indicator along the top edge (transform only) */}
        <span
          aria-hidden="true"
          style={{
            transform: hasActive
              ? `translate3d(${activeIndex * 100}%, 0, 0)`
              : 'translate3d(0, 0, 0)',
          }}
          className={`pointer-events-none absolute left-0 top-[-1px] h-[2px] w-1/5 bg-accent transition-transform duration-300 ease-poster motion-reduce:transition-none ${
            hasActive ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {site.mobileNav.map((item) => {
          const isActive = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? 'true' : undefined}
              tabIndex={isVisible ? 0 : -1}
              onClick={(e) => handleTap(e, item.id)}
              className={`flex h-full min-h-[44px] w-full items-center justify-center whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.06em] transition-colors active:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                isActive ? 'text-ink' : 'text-muted'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

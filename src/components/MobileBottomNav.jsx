import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { site } from '../data/site';

const OBSERVED_IDS = ['hero', 'about', 'work', 'milestones', 'experience', 'toolkit', 'contact'];

export function MobileBottomNav({ menuOpen = false }) {
  const [pastHero, setPastHero] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [indicator, setIndicator] = useState({ x: 0, width: 0 });
  const linkRefs = useRef({});
  const rowRef = useRef(null);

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

  // Measure active link so the 2px orange bar aligns accurately under variable-width labels (e.g. Milestones)
  useLayoutEffect(() => {
    const update = () => {
      const el = activeId ? linkRefs.current[activeId] : null;
      if (!el) return;
      setIndicator({ x: el.offsetLeft, width: el.offsetWidth });
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [activeId, isVisible]);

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
      <div ref={rowRef} className="relative flex h-[56px] w-full items-stretch justify-between px-1">
        {/* Sliding 2px orange active indicator along the top edge */}
        <span
          aria-hidden="true"
          style={{
            width: `${indicator.width}px`,
            transform: `translate3d(${indicator.x}px, 0, 0)`,
          }}
          className={`pointer-events-none absolute left-0 top-[-1px] h-[2px] bg-accent transition-transform duration-300 ease-poster motion-reduce:transition-none ${
            hasActive && indicator.width > 0 ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {site.mobileNav.map((item) => {
          const isActive = item.id === activeId;
          return (
            <a
              key={item.id}
              ref={(node) => {
                if (node) linkRefs.current[item.id] = node;
              }}
              href={`#${item.id}`}
              aria-current={isActive ? 'true' : undefined}
              tabIndex={isVisible ? 0 : -1}
              onClick={(e) => handleTap(e, item.id)}
              className={`flex h-full min-h-[44px] items-center justify-center whitespace-nowrap px-2 font-mono text-[11px] uppercase tracking-[0.04em] transition-colors min-[390px]:text-[12px] min-[390px]:tracking-[0.06em] active:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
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

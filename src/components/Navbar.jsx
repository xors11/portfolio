import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { site } from '../data/site';

export function Navbar({ activeSection, onNavigate }) {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const overlayRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (menuOpen) {
        setHidden(false);
        return;
      }
      if (y > 120 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y < 80) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      const items = overlay.querySelectorAll('[data-menu-item]');
      gsap.set(overlay, { pointerEvents: 'auto' });
      gsap.to(overlay, { opacity: 1, duration: 0.25, ease: 'power2.out' });
      gsap.fromTo(
        items,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          delay: 0.06,
          ease: 'power4.out',
        }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => gsap.set(overlay, { pointerEvents: 'none' }),
      });
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLink = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-poster ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLink('hero');
            }}
            className="font-display text-xl font-bold tracking-[-0.04em] text-ink transition-colors hover:text-accent"
          >
            {site.wordmark}
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {site.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(item.id);
                  }}
                  className={`u-link gap-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors hover:text-accent ${
                    isActive ? 'text-ink' : 'text-muted'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}

            <a
              href={site.resumeUrl}
              download={site.resumeDownloadName}
              className="btn-glass font-mono text-xs uppercase tracking-[0.12em]"
            >
              <span>Resume</span>
              <span aria-hidden="true" className="text-accent">↓</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="font-mono text-xs uppercase tracking-[0.14em] text-ink md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {/* Mobile full-screen overlay menu */}
      <div
        ref={overlayRef}
        aria-hidden={!menuOpen}
        style={{ opacity: 0, pointerEvents: 'none' }}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pb-12 pt-28 md:hidden"
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {site.nav.map((item, idx) => (
            <div key={item.id} className="overflow-hidden border-b border-line py-3.5">
              <a
                data-menu-item
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.id);
                }}
                className="flex items-baseline justify-between"
              >
                <span className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-accent">0{idx + 1}</span>
              </a>
            </div>
          ))}
          <div className="overflow-hidden border-b border-line py-4">
            <a
              data-menu-item
              href={site.resumeUrl}
              download={site.resumeDownloadName}
              className="btn-glass w-full justify-between py-3.5 font-mono text-xs uppercase tracking-[0.14em]"
            >
              <span>Download Resume</span>
              <span aria-hidden="true" className="text-accent">PDF ↓</span>
            </a>
          </div>
        </nav>

        <div className="space-y-1 font-mono text-xs text-muted">
          <p>{site.location}, India</p>
          <a href={`mailto:${site.email}`} className="text-ink">
            {site.email}
          </a>
        </div>
      </div>
    </>
  );
}

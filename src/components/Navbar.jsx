import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { site } from '../data/site';

export function Navbar({ activeSection, onNavigate, onMenuOpenChange }) {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const overlayRef = useRef(null);
  const toggleBtnRef = useRef(null);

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

  // Mobile overlay animation + focus trap + Escape close + body scroll lock
  useEffect(() => {
    onMenuOpenChange?.(menuOpen);
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (menuOpen) {
      const prevOverflow = document.body.style.overflow;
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
          duration: 0.55,
          stagger: 0.05,
          delay: 0.05,
          ease: 'power4.out',
        }
      );

      // Focus first link inside overlay
      const firstLink = overlay.querySelector('a, button');
      requestAnimationFrame(() => firstLink?.focus());

      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setMenuOpen(false);
          toggleBtnRef.current?.focus();
          return;
        }
        if (e.key === 'Tab') {
          const focusables = [
            toggleBtnRef.current,
            ...Array.from(overlay.querySelectorAll('a, button')),
          ].filter(Boolean);
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    document.body.style.overflow = '';
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => gsap.set(overlay, { pointerEvents: 'none' }),
    });
  }, [menuOpen, onMenuOpenChange]);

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
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLink('hero');
            }}
            className="inline-flex min-h-[44px] items-center font-display text-xl font-bold tracking-[-0.04em] text-ink transition-colors hover:text-accent"
          >
            {site.wordmark}
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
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

          {/* Clean >=44x44px "Menu" text button on mobile & tablet (<1024px) */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end font-mono text-xs uppercase tracking-[0.14em] text-ink lg:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {/* Mobile & tablet full-screen overlay menu (100svh) */}
      <div
        id="mobile-nav-overlay"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        aria-label="Navigation menu"
        style={{
          opacity: 0,
          pointerEvents: 'none',
          paddingTop: 'calc(5rem + 1.5rem + env(safe-area-inset-top))',
          paddingBottom: 'calc(2.5rem + env(safe-area-inset-bottom))',
        }}
        className="fixed inset-0 z-40 flex h-[100svh] flex-col justify-between bg-bg px-5 md:px-10 lg:hidden"
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {site.nav.map((item, idx) => (
            <div key={item.id} className="overflow-hidden border-b border-line">
              <a
                data-menu-item
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.id);
                }}
                className="flex min-h-[60px] items-baseline justify-between py-3"
              >
                <span className="font-display text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-accent">0{idx + 1}</span>
              </a>
            </div>
          ))}
        </nav>

        <div className="space-y-6">
          <div className="overflow-hidden">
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

          <div
            data-menu-item
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.12em] text-muted"
          >
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-ink"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

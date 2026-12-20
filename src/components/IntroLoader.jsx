import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const SESSION_KEY = 'mt_contact_sheet_intro';

export function IntroLoader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });

  const wipeRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    const wipe = wipeRef.current;
    const counter = counterRef.current;
    if (!wipe || !counter) {
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';
    const proxy = { n: 0 };

    // Total sequence ~1.8s: 000 -> 100 in 1.15s, wipe up in 0.65s
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem(SESSION_KEY, '1');
        document.body.style.overflow = '';
        setVisible(false);
        requestAnimationFrame(() => onComplete());
      },
    });

    tl.to(proxy, {
      n: 100,
      duration: 1.15,
      ease: 'power2.inOut',
      onUpdate: () => {
        counter.textContent = String(Math.round(proxy.n)).padStart(3, '0');
      },
    }).to(wipe, {
      yPercent: -100,
      duration: 0.65,
      ease: 'power4.inOut',
    });

    return () => {
      document.body.style.overflow = '';
      tl.kill();
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={wipeRef}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[120] flex flex-col justify-between bg-bg p-6 md:p-10 will-change-transform"
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-muted">
        <span>trilok.</span>
        <span>00 / Contact Sheet</span>
      </div>

      <div className="flex items-end justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          Mabbu Trilok
        </span>
        <span
          ref={counterRef}
          className="tnum font-display text-[clamp(4rem,16vw,12rem)] font-bold leading-[0.85] tracking-[-0.04em] text-ink"
        >
          000
        </span>
      </div>
    </div>
  );
}

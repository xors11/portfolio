import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { marqueeTools, toolkitCategories } from '../data/toolkit';

gsap.registerPlugin(ScrollTrigger);

export function Toolkit() {
  const trackRef = useRef(null);

  // Slow solid-type marquee that speeds up when scrolling
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isMobile = window.innerWidth < 1024;
      let xPercent = 0;
      let dir = -1;
      let boost = 0;

      const st = isMobile
        ? null
        : ScrollTrigger.create({
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
              const v = self.getVelocity();
              if (Math.abs(v) > 25) {
                dir = v > 0 ? -1 : 1;
                boost = Math.min(Math.abs(v) / 420, 4.2);
              }
            },
          });

      const tick = () => {
        const baseSpeed = isMobile ? 0.01 : 0.022;
        const step = baseSpeed + boost * 0.055;
        boost *= 0.92;
        xPercent += step * dir;
        if (xPercent <= -50) xPercent += 50;
        if (xPercent >= 0) xPercent -= 50;
        gsap.set(track, { xPercent, force3D: true });
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        st?.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const repeated = [...marqueeTools, ...marqueeTools];

  return (
    <section
      id="toolkit"
      className="border-t border-line bg-bg pb-24 pt-14 overflow-x-clip lg:pb-28 lg:pt-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-5 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">06</span> / Toolkit
        </div>

        <h2 className="mb-10 font-display text-section font-bold text-ink md:mb-12">
          My toolkit.
        </h2>

        {/* Six plain-text categories — no logos, bars, or chips */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {toolkitCategories.map((cat) => (
            <div key={cat.title} className="border-t border-line pt-5">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted lg:mb-4">
                {cat.title}
              </h3>
              {/* Wrapped inline line on mobile, clean list on desktop */}
              <p className="text-[16px] leading-[1.7] text-ink lg:hidden">
                {cat.items.join(' · ')}
              </p>
              <ul className="hidden space-y-1.5 text-base leading-relaxed text-ink lg:block">
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Large solid-type marquee (height-capped & slower on mobile) */}
      <div
        aria-hidden="true"
        className="mt-16 overflow-hidden border-y border-line py-5 lg:mt-24 lg:py-10 select-none"
      >
        <div ref={trackRef} className="flex w-max items-center will-change-transform">
          {repeated.map((tool, idx) => (
            <span
              key={`${tool}-${idx}`}
              className="whitespace-nowrap pr-8 font-display text-[clamp(2rem,9vw,3rem)] font-bold leading-none tracking-[-0.04em] text-ink lg:pr-16 lg:text-[clamp(2.75rem,7vw,6.5rem)]"
            >
              {tool}
              <span className="ml-8 text-accent lg:ml-16">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

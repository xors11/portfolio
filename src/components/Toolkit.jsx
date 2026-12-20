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
      let xPercent = 0;
      let dir = -1;
      let boost = 0;

      const st = ScrollTrigger.create({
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
        const step = 0.022 + boost * 0.055;
        boost *= 0.92;
        xPercent += step * dir;
        if (xPercent <= -50) xPercent += 50;
        if (xPercent >= 0) xPercent -= 50;
        gsap.set(track, { xPercent });
      };

      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        st.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const repeated = [...marqueeTools, ...marqueeTools];

  return (
    <section id="toolkit" className="sec-pad border-t border-line bg-bg overflow-x-clip">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">06</span> / Toolkit
        </div>

        <h2 className="mb-14 font-display text-section font-bold text-ink md:mb-20">
          My toolkit.
        </h2>

        {/* Six plain-text categories — no logos, bars, or chips */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {toolkitCategories.map((cat) => (
            <div key={cat.title} className="border-t border-line pt-5">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {cat.title}
              </h3>
              <ul className="space-y-1.5 text-base leading-relaxed text-ink">
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Large solid-type scroll-reactive marquee */}
      <div
        aria-hidden="true"
        className="mt-20 overflow-hidden border-y border-line py-7 md:mt-24 md:py-10 select-none"
      >
        <div ref={trackRef} className="flex w-max items-center will-change-transform">
          {repeated.map((tool, idx) => (
            <span
              key={`${tool}-${idx}`}
              className="whitespace-nowrap pr-10 font-display text-[clamp(2.75rem,7vw,6.5rem)] font-bold leading-none tracking-[-0.04em] text-ink md:pr-16"
            >
              {tool}
              <span className="ml-10 text-accent md:ml-16">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

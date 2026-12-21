import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { site } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef(null);
  const paraRef = useRef(null);
  const statsRef = useRef(null);

  const words = site.aboutText.split(' ');

  // Scrubbed word-by-word opacity reveal (muted -> bright)
  useEffect(() => {
    const para = paraRef.current;
    if (!para) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const wordEls = para.querySelectorAll('[data-word]');
      gsap.fromTo(
        wordEls,
        { opacity: 0.24 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: para,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  // Huge counting stats on scroll entry — always lands on exact final target (e.g. ₹15,000)
  useLayoutEffect(() => {
    const wrap = statsRef.current;
    if (!wrap) return;

    const nums = Array.from(wrap.querySelectorAll('[data-stat-num]'));
    const formatVal = (el, val) => {
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      return `${prefix}${Math.round(val).toLocaleString('en-IN')}${suffix}`;
    };

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      nums.forEach((el) => {
        const target = Number(el.dataset.target);
        const proxy = { v: 0 };

        el.textContent = formatVal(el, 0);
        gsap.to(proxy, {
          v: target,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 95%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = formatVal(el, proxy.v);
          },
          onComplete: () => {
            el.textContent = formatVal(el, target);
          },
        });
      });
    });

    // Guarantee exact value if animation is skipped or reverted
    return () => {
      mm.revert();
      nums.forEach((el) => {
        el.textContent = formatVal(el, Number(el.dataset.target));
      });
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="sec-pad border-t border-line bg-bg px-5 md:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span>
            <span className="text-accent">01</span> / About
          </span>
          <span>Profile</span>
        </div>

        {/* Large scrubbed paragraph */}
        <p
          ref={paraRef}
          className="max-w-[34ch] font-display text-[1.125rem] font-medium leading-[1.6] text-ink md:max-w-[38ch] md:text-statement md:leading-[1.35]"
        >
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} data-word className="inline-block mr-[0.28em]">
              {word}
            </span>
          ))}
        </p>

        {/* Four huge facts in one row separated by thin lines */}
        <div
          ref={statsRef}
          className="mt-16 grid grid-cols-2 border-y border-line md:mt-20 md:grid-cols-4"
        >
          {site.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col justify-center px-4 py-8 sm:px-6 md:px-7 md:py-12 ${
                idx % 2 === 1 ? 'border-l border-line' : ''
              } ${
                idx >= 2 ? 'border-t border-line md:border-l md:border-t-0' : ''
              }`}
            >
              <span
                data-stat-num
                data-target={stat.value}
                data-prefix={stat.prefix}
                data-suffix={stat.suffix}
                className="tnum block whitespace-nowrap font-display text-[clamp(2rem,4.2vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink"
              >
                {stat.prefix}
                {stat.value.toLocaleString('en-IN')}
                {stat.suffix}
              </span>
              <span className="mt-3 block font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Education line in mono */}
        <p className="mt-8 font-mono text-xs leading-relaxed text-muted md:text-[13px]">
          {site.education}
        </p>
      </div>
    </section>
  );
}

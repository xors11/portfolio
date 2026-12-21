import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { achievements, achievementsHeader } from '../data/achievements';
import { Lightbox } from './Lightbox';

gsap.registerPlugin(ScrollTrigger);

function PhotoCaption({ item, className = '', alignRight = false }) {
  const resultSize = item.resultLarge
    ? 'text-[clamp(2.75rem,6.4vw,6rem)] leading-[0.96]'
    : 'text-[clamp(2rem,4.5vw,4rem)] leading-[1]';

  return (
    <figcaption
      data-caption-block
      className={`w-full ${alignRight ? 'md:flex md:flex-col md:items-end md:text-right' : ''} ${className}`}
    >
      {/* Thin 1px #2A2A2A line drawing in above caption */}
      <div
        data-caption-rule
        aria-hidden="true"
        className="mb-5 h-px w-full origin-left bg-line will-change-transform"
      />

      {/* 1. Event label: JetBrains Mono 12-13px uppercase */}
      <p
        data-cap-label
        className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted md:text-[13px]"
      >
        {item.eventLabel}
      </p>

      {/* 2. Result: largest text, Space Grotesk 600, #FF6B35 */}
      <div className="mask-pad mt-3 overflow-hidden">
        <p
          data-cap-result
          className={`font-display font-semibold tracking-[-0.03em] text-accent ${resultSize}`}
        >
          {item.result}
        </p>
      </div>

      {/* 3. Headline: Space Grotesk 500, #F4F1EA, max-w 30ch */}
      <p
        data-cap-headline
        className="mt-3 max-w-[30ch] font-display text-[1.125rem] font-medium leading-[1.3] tracking-[-0.02em] text-ink md:text-[clamp(1.125rem,1.6vw,1.5rem)]"
      >
        {item.headline}
      </p>

      {/* 4. Optional description: Manrope 16px, #B5B2AA, max-w 44ch */}
      {item.description && (
        <p
          data-cap-desc
          className="mt-2.5 max-w-[44ch] font-body text-[16px] leading-[1.55] text-muted"
        >
          {item.description}
        </p>
      )}
    </figcaption>
  );
}

export function Milestones() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const [iit, ide, samartha, raghu] = achievements;

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    // DESKTOP (>= 1024px)
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      // Scene 1: IIT Bombay slow scale 1.08 -> 1
      const s1Img = root.querySelector('[data-s1-img]');
      const s1Wrap = root.querySelector('[data-s1-wrap]');
      if (s1Img && s1Wrap) {
        gsap.fromTo(
          s1Img,
          { scale: 1.08, force3D: true },
          {
            scale: 1,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: s1Wrap,
              start: 'top bottom',
              end: 'center center',
              scrub: 0.35,
            },
          }
        );
      }

      // Scene 2: IDE Bootcamp left-to-right clip-path wipe
      const s2Trigger = root.querySelector('[data-s2-trigger]');
      const s2Wipe = root.querySelector('[data-s2-wipe]');
      if (s2Trigger && s2Wipe) {
        gsap.fromTo(
          s2Wipe,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power4.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: s2Trigger,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      // Scene 3: Samartha slow horizontal parallax (~3% total shift)
      const s3Img = root.querySelector('[data-s3-img]');
      const s3Wrap = root.querySelector('[data-s3-wrap]');
      if (s3Img && s3Wrap) {
        gsap.fromTo(
          s3Img,
          { xPercent: -1.5, scale: 1.06, force3D: true },
          {
            xPercent: 1.5,
            scale: 1.06,
            force3D: true,
            ease: 'none',
            scrollTrigger: {
              trigger: s3Wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
            },
          }
        );
      }

      // Scene 4: Raghu clip-path wipe from bottom
      const s4Trigger = root.querySelector('[data-s4-trigger]');
      const s4Wipe = root.querySelector('[data-s4-wipe]');
      if (s4Trigger && s4Wipe) {
        gsap.fromTo(
          s4Wipe,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'power4.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: s4Trigger,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      // Section header mask reveal (desktop)
      root.querySelectorAll('[data-head-mask]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 108, force3D: true },
          {
            yPercent: 0,
            force3D: true,
            duration: 0.9,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      // Caption reveals: rule + label first -> result slides out of mask -> headline follows 0.15s later
      root.querySelectorAll('[data-caption-block]').forEach((block) => {
        const rule = block.querySelector('[data-caption-rule]');
        const label = block.querySelector('[data-cap-label]');
        const result = block.querySelector('[data-cap-result]');
        const headline = block.querySelector('[data-cap-headline]');
        const desc = block.querySelector('[data-cap-desc]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: block,
            start: 'top 90%',
            once: true,
          },
        });

        if (rule) {
          tl.fromTo(
            rule,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.65, ease: 'power3.out' },
            0
          );
        }
        if (label) {
          tl.fromTo(
            label,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
            0.05
          );
        }
        if (result) {
          tl.fromTo(
            result,
            { yPercent: 108, opacity: 0, force3D: true },
            { yPercent: 0, opacity: 1, force3D: true, duration: 0.8, ease: 'power4.out' },
            0.16
          );
        }
        if (headline) {
          tl.fromTo(
            headline,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
            0.31
          );
        }
        if (desc) {
          tl.fromTo(
            desc,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
            0.4
          );
        }
      });
    });

    // MOBILE & TABLET (< 1024px): crisp heading mask + caption text choreography + photo fade-ups (no parallax)
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      root.querySelectorAll('[data-head-mask]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 108, force3D: true },
          {
            yPercent: 0,
            force3D: true,
            duration: 0.85,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll('[data-mob-fade]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24, force3D: true },
          {
            opacity: 1,
            y: 0,
            force3D: true,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll('[data-caption-block]').forEach((block) => {
        const rule = block.querySelector('[data-caption-rule]');
        const label = block.querySelector('[data-cap-label]');
        const result = block.querySelector('[data-cap-result]');
        const headline = block.querySelector('[data-cap-headline]');
        const desc = block.querySelector('[data-cap-desc]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: block,
            start: 'top 92%',
            once: true,
          },
        });

        if (rule) tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: 'power3.out' }, 0);
        if (label) tl.fromTo(label, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.05);
        if (result) tl.fromTo(result, { yPercent: 108, opacity: 0, force3D: true }, { yPercent: 0, opacity: 1, force3D: true, duration: 0.72, ease: 'power4.out' }, 0.14);
        if (headline) tl.fromTo(headline, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.28);
        if (desc) tl.fromTo(desc, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.36);
      });
    });

    return () => mm.revert();
  }, []);

  const openPhoto = (idx, e) => {
    triggerRef.current = e.currentTarget;
    setLightboxIdx(idx);
  };

  return (
    <section
      id="milestones"
      ref={sectionRef}
      className="border-t border-line bg-bg px-5 py-16 lg:px-10 lg:py-24"
    >
      {/* Header (tightened vertical padding by ~30%) */}
      <div className="mx-auto mb-10 max-w-[1440px] md:mb-12">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {achievementsHeader.index} / {achievementsHeader.label}
        </p>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-poster font-bold text-ink">
            <span className="mask-pad block overflow-hidden">
              <span data-head-mask className="block">
                {achievementsHeader.heading}
              </span>
            </span>
          </h2>
          <p className="max-w-xs text-base leading-relaxed text-muted lg:pb-4">
            {achievementsHeader.subtitle}
          </p>
        </div>
      </div>

      {/* SCENE 1 — IIT Bombay: centered, max 1400px wide, native 16:9 */}
      <figure data-s1-wrap data-mob-fade className="mx-auto w-full max-w-[1400px]">
        <button
          type="button"
          onClick={(e) => openPhoto(0, e)}
          aria-label={`Open photograph: ${iit.title}`}
          className={`photo-view-cursor group block w-full overflow-hidden bg-panel text-left [transform:translateZ(0)] ${iit.aspectClass}`}
        >
          <div className="h-full w-full transition-transform duration-[800ms] ease-poster group-hover:scale-[1.03]">
            <img
              data-s1-img
              src={iit.src}
              srcSet={iit.srcSet}
              sizes={iit.sizes}
              alt={iit.alt}
              width={iit.width}
              height={iit.height}
              loading={iit.loading}
              decoding="async"
              className="block h-full w-full [backface-visibility:hidden] will-change-transform"
            />
          </div>
        </button>

        <PhotoCaption item={iit} className="mt-6" />
      </figure>

      {/* Space + single thin line (32px on mobile, 12vh on desktop) */}
      <div className="mx-auto my-8 max-w-[1440px] lg:my-[12vh]">
        <hr className="border-t border-line" />
      </div>

      {/* SCENE 2 — IDE Bootcamp: photo ~60% of row width (max 1200px) matching caption weight */}
      <figure
        data-s2-trigger
        data-mob-fade
        className="mx-auto flex max-w-[1520px] flex-col gap-6 md:flex-row md:items-end md:gap-10"
      >
        <div className="w-full md:w-[60%] md:max-w-[1200px] md:shrink-0">
          <div
            data-s2-wipe
            className={`w-full overflow-hidden bg-panel [transform:translateZ(0)] ${ide.aspectClass}`}
          >
            <button
              type="button"
              onClick={(e) => openPhoto(1, e)}
              aria-label={`Open photograph: ${ide.title}`}
              className="photo-view-cursor group block h-full w-full text-left"
            >
              <img
                src={ide.src}
                srcSet={ide.srcSet}
                sizes={ide.sizes}
                alt={ide.alt}
                width={ide.width}
                height={ide.height}
                loading={ide.loading}
                decoding="async"
                className="block h-full w-full [backface-visibility:hidden] transition-transform duration-[800ms] ease-poster group-hover:scale-[1.03]"
              />
            </button>
          </div>
        </div>

        <PhotoCaption item={ide} className="md:flex-1" />
      </figure>

      {/* Space + single thin line (32px on mobile, 12vh on desktop) */}
      <div className="mx-auto my-8 max-w-[1440px] lg:my-[12vh]">
        <hr className="border-t border-line" />
      </div>

      {/* SCENE 3 — Samartha: wide cinematic band (max 1500px), natural 2.24:1 */}
      <figure data-s3-wrap data-mob-fade className="mx-auto w-full max-w-[1500px]">
        <div
          className={`w-full overflow-hidden bg-panel [transform:translateZ(0)] ${samartha.aspectClass}`}
        >
          <button
            type="button"
            onClick={(e) => openPhoto(2, e)}
            aria-label={`Open photograph: ${samartha.title}`}
            className="photo-view-cursor group block h-full w-full text-left"
          >
            <div className="h-full w-full transition-transform duration-[800ms] ease-poster group-hover:scale-[1.03]">
              <img
                data-s3-img
                src={samartha.src}
                srcSet={samartha.srcSet}
                sizes={samartha.sizes}
                alt={samartha.alt}
                width={samartha.width}
                height={samartha.height}
                loading={samartha.loading}
                decoding="async"
                className="block h-full w-full [backface-visibility:hidden] will-change-transform"
              />
            </div>
          </button>
        </div>

        <PhotoCaption item={samartha} className="mt-6" alignRight />
      </figure>

      {/* Space + single thin line (32px on mobile, 12vh on desktop) */}
      <div className="mx-auto my-8 max-w-[1440px] lg:my-[12vh]">
        <hr className="border-t border-line" />
      </div>

      {/* SCENE 4 — Raghu: balanced spread with giant "04" + caption left, photo (max 720px) right */}
      <figure
        data-s4-trigger
        data-mob-fade
        className="mx-auto flex max-w-[1440px] flex-col-reverse gap-6 md:flex-row md:items-stretch md:justify-between md:gap-12"
      >
        <div className="flex flex-col justify-between md:flex-1">
          <div className="hidden md:block">
            <span className="block font-display text-[clamp(5rem,11vw,10rem)] font-bold leading-[0.82] tracking-[-0.05em] text-ink">
              {raghu.number}
            </span>
          </div>

          <PhotoCaption item={raghu} className="md:mt-auto" />
        </div>

        <div className="w-full md:w-[56%] md:max-w-[720px] md:shrink-0">
          <div
            data-s4-wipe
            className={`w-full overflow-hidden bg-panel [transform:translateZ(0)] ${raghu.aspectClass}`}
          >
            <button
              type="button"
              onClick={(e) => openPhoto(3, e)}
              aria-label={`Open photograph: ${raghu.title}`}
              className="photo-view-cursor group block h-full w-full text-left"
            >
              <img
                src={raghu.src}
                srcSet={raghu.srcSet}
                sizes={raghu.sizes}
                alt={raghu.alt}
                width={raghu.width}
                height={raghu.height}
                loading={raghu.loading}
                decoding="async"
                className="block h-full w-full [backface-visibility:hidden] transition-transform duration-[800ms] ease-poster group-hover:scale-[1.03]"
              />
            </button>
          </div>
        </div>
      </figure>

      <Lightbox
        items={achievements}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
        returnFocusRef={triggerRef}
      />
    </section>
  );
}

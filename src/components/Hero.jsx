import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { site } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

export function Hero({ ready, onExploreWork }) {
  const sectionRef = useRef(null);
  const nameWrapRef = useRef(null);
  const photoWrapRef = useRef(null);
  const photoWipeRef = useRef(null);
  const photoImgRef = useRef(null);
  const playedRef = useRef(false);

  // Set starting positions immediately before paint to prevent flash
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(section.querySelectorAll('[data-hero-line]'), {
        yPercent: 112,
        force3D: true,
      });
      gsap.set(section.querySelectorAll('[data-hero-sub]'), {
        opacity: 0,
        y: 16,
        force3D: true,
      });
      if (photoWipeRef.current) {
        gsap.set(photoWipeRef.current, { clipPath: 'inset(100% 0% 0% 0%)' });
      }
      if (photoImgRef.current) {
        gsap.set(photoImgRef.current, { scale: 1.12, force3D: true });
      }
    });

    return () => mm.revert();
  }, []);

  // Load entrance: name lines start 0.2s earlier than portrait wipe
  useLayoutEffect(() => {
    if (!ready || playedRef.current) return;
    const section = sectionRef.current;
    if (!section) return;
    playedRef.current = true;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(section.querySelectorAll('[data-hero-line]'), {
        yPercent: 0,
        force3D: true,
        duration: 1.1,
        stagger: 0.08,
        ease: 'power4.out',
      });

      gsap.to(section.querySelectorAll('[data-hero-sub]'), {
        opacity: 1,
        y: 0,
        force3D: true,
        duration: 0.75,
        stagger: 0.05,
        delay: 0.22,
        ease: 'power3.out',
      });

      if (photoWipeRef.current) {
        gsap.to(photoWipeRef.current, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.3,
          delay: 0.2,
          ease: 'power4.out',
          clearProps: 'clipPath',
        });
      }

      if (photoImgRef.current) {
        gsap.to(photoImgRef.current, {
          scale: 1,
          force3D: true,
          duration: 1.3,
          delay: 0.2,
          ease: 'power4.out',
        });
      }
    });

    return () => mm.revert();
  }, [ready]);

  // Desktop-only scroll depth (>= 1024px); zero parallax on mobile/tablet
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const nameWrap = nameWrapRef.current;
    const photoWrap = photoWrapRef.current;
    if (!section || !nameWrap || !photoWrap) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to(nameWrap, {
        yPercent: -22,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.35,
        },
      });

      gsap.to(photoWrap, {
        yPercent: -8,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.35,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative grid min-h-[100svh] items-start overflow-x-clip bg-bg px-5 pb-10 pt-[calc(5rem+1.25rem+env(safe-area-inset-top))] lg:items-center lg:px-10 lg:pb-8 lg:pt-[calc(5rem+2rem)]"
    >
      {/* Mobile single-column stack / Desktop asymmetric 1.08fr-auto grid (tight gap, slight Trilok. overlap) */}
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-10 lg:grid-cols-[1.08fr_auto] lg:items-center lg:gap-0">
        {/* LEFT COLUMN */}
        <div ref={nameWrapRef} className="relative z-20 will-change-transform">
          <p
            data-hero-sub
            className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted"
          >
            Hello, I&apos;m
          </p>

          <h1 className="font-display text-[clamp(3.25rem,18vw,5.25rem)] font-bold leading-[0.88] tracking-[-0.04em] text-ink lg:text-[clamp(3.5rem,min(12.2vw,21svh),11.5rem)]">
            <span className="mask-pad block overflow-hidden">
              <span data-hero-line className="block will-change-transform">
                {site.firstName}
              </span>
            </span>
            <span className="mask-pad block overflow-hidden lg:pr-8">
              <span data-hero-line className="block will-change-transform">
                {site.lastName}
              </span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-6 text-[18px] font-medium leading-[1.35] text-ink lg:text-[20px]"
          >
            {site.heroSubtitle}
          </p>

          <p
            data-hero-sub
            className="mt-4 max-w-[44ch] text-base leading-[1.6] text-muted"
          >
            {site.heroIntro}
          </p>

          <div
            data-hero-sub
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-10"
          >
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onExploreWork();
              }}
              className="u-link inline-flex min-h-[44px] items-center text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              Explore my work ↗
            </a>
            <a
              href={site.resumeUrl}
              download={site.resumeDownloadName}
              className="btn-glass font-mono text-xs uppercase tracking-[0.12em]"
            >
              <span>Resume</span>
              <span aria-hidden="true" className="text-accent">↓</span>
            </a>

            {/* Desktop inline socials (hidden on mobile where they sit under portrait) */}
            <span aria-hidden="true" className="hidden h-4 w-px bg-line lg:inline-block" />
            <div className="hidden flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.1em] text-muted lg:flex">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-link transition-colors hover:text-accent"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* PORTRAIT: Mobile 72vw / Desktop 30-34vw (max 560px, 2:3 ratio, capped to viewport height) */}
        <div className="flex flex-col items-center lg:-ml-16 lg:items-end xl:-ml-20">
          <figure
            ref={photoWrapRef}
            className="relative z-10 w-[72vw] max-w-[360px] will-change-transform lg:w-[min(32vw,560px,calc(78svh*2/3))] lg:max-w-[560px]"
          >
            <div
              ref={photoWipeRef}
              className="border border-line bg-bg [transform:translateZ(0)]"
              style={{
                maskImage:
                  'linear-gradient(to bottom, #000 0%, #000 75%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, #000 0%, #000 75%, transparent 100%)',
              }}
            >
              <div className="aspect-[2/3] w-full overflow-hidden">
                <img
                  ref={photoImgRef}
                  src={site.portrait.src}
                  srcSet={site.portrait.srcSet}
                  sizes={site.portrait.sizes}
                  alt={site.portrait.alt}
                  width={site.portrait.width}
                  height={site.portrait.height}
                  fetchPriority="high"
                  decoding="async"
                  className="block h-full w-full object-cover object-[50%_25%] [backface-visibility:hidden] will-change-transform"
                />
              </div>
            </div>

            <figcaption
              data-hero-sub
              className="mt-3 text-center font-mono text-[12px] text-muted lg:text-right"
            >
              {site.portrait.caption}
            </figcaption>
          </figure>

          {/* Mobile/Tablet social links row directly under the portrait */}
          <div
            data-hero-sub
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-muted lg:hidden"
          >
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-muted active:text-accent"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-left Scroll indicator (desktop only) */}
      <a
        data-hero-sub
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="u-link absolute bottom-6 left-10 z-20 hidden font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent lg:inline-flex"
      >
        Scroll ↓
      </a>
    </section>
  );
}

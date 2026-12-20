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
        gsap.set(photoImgRef.current, { scale: 1.15, force3D: true });
      }
    });

    return () => mm.revert();
  }, []);

  // Load entrance: name lines start 0.2s earlier than portrait wipe (1.4s, scale 1.15 -> 1)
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
        duration: 1.2,
        stagger: 0.08,
        ease: 'power4.out',
      });

      gsap.to(section.querySelectorAll('[data-hero-sub]'), {
        opacity: 1,
        y: 0,
        force3D: true,
        duration: 0.8,
        stagger: 0.06,
        delay: 0.24,
        ease: 'power3.out',
      });

      if (photoWipeRef.current) {
        gsap.to(photoWipeRef.current, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.4,
          delay: 0.2,
          ease: 'power4.out',
          clearProps: 'clipPath',
        });
      }

      if (photoImgRef.current) {
        gsap.to(photoImgRef.current, {
          scale: 1,
          force3D: true,
          duration: 1.4,
          delay: 0.2,
          ease: 'power4.out',
        });
      }
    });

    return () => mm.revert();
  }, [ready]);

  // Desktop scroll depth: photo moves slowly upward (-8%), name moves faster (-22%)
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const nameWrap = nameWrapRef.current;
    const photoWrap = photoWrapRef.current;
    if (!section || !nameWrap || !photoWrap) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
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
      className="relative grid min-h-[100svh] items-center overflow-x-clip bg-bg px-5 pb-8 pt-[calc(5rem+1.5rem)] md:px-10 md:pb-8 md:pt-[calc(5rem+2rem)]"
    >
      {/* Centered two-column asymmetric grid (1.3fr / 1fr on desktop) */}
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 md:grid-cols-[1.3fr_1fr] md:gap-0">
        {/* LEFT COLUMN: stacked top to bottom, vertically centered */}
        <div ref={nameWrapRef} className="relative z-20 will-change-transform">
          <p
            data-hero-sub
            className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted"
          >
            Hello, I&apos;m
          </p>

          <h1 className="font-display text-[clamp(3.5rem,min(13vw,22svh),12rem)] font-bold leading-[0.88] tracking-[-0.04em] text-ink md:-mr-16 lg:-mr-24">
            <span className="mask-pad block overflow-hidden">
              <span data-hero-line className="block will-change-transform">
                {site.firstName}
              </span>
            </span>
            <span className="mask-pad block overflow-hidden">
              <span data-hero-line className="block will-change-transform">
                {site.lastName}
              </span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-6 text-[18px] font-medium leading-[1.35] text-ink md:text-[20px]"
          >
            {site.heroSubtitle}
          </p>

          <p
            data-hero-sub
            className="mt-4 max-w-[44ch] text-base leading-[1.55] text-muted"
          >
            {site.heroIntro}
          </p>

          <div
            data-hero-sub
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-10"
          >
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onExploreWork();
              }}
              className="u-link text-sm font-medium text-ink transition-colors hover:text-accent"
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

            <span aria-hidden="true" className="hidden h-4 w-px bg-line sm:inline-block" />

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-[0.1em] text-muted">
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

        {/* RIGHT COLUMN (desktop) / BELOW (mobile): viewport-height-capped 2:3 portrait */}
        <figure
          ref={photoWrapRef}
          className="relative z-10 w-[70vw] max-w-[360px] will-change-transform md:ml-auto md:w-auto md:max-w-none md:justify-self-end"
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
            <div className="aspect-[2/3] w-full overflow-hidden md:h-[min(74svh,780px)] md:w-auto">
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
            className="mt-3 font-mono text-[12px] text-muted md:text-right"
          >
            {site.portrait.caption}
          </figcaption>
        </figure>
      </div>

      {/* Bottom-left Scroll indicator inside hero padding */}
      <a
        data-hero-sub
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="u-link absolute bottom-6 left-5 z-20 hidden font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent md:left-10 lg:inline-flex"
      >
        Scroll ↓
      </a>
    </section>
  );
}

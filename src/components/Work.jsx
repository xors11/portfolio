import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { featuredProjects, moreWork } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export function Work() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    // Desktop parallax & wipe (>= 1024px)
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      root.querySelectorAll('[data-proj-wipe]').forEach((wrap) => {
        const inner = wrap.querySelector('[data-proj-inner]');
        const triggerEl = wrap.parentElement || wrap;
        gsap.fromTo(
          wrap,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power4.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 84%',
              once: true,
            },
          }
        );

        if (inner) {
          // Gentle vertical drift on frame without scaling/cropping screenshot edges
          gsap.fromTo(
            wrap,
            { yPercent: -2.5, force3D: true },
            {
              yPercent: 2.5,
              force3D: true,
              ease: 'none',
              scrollTrigger: {
                trigger: triggerEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.35,
              },
            }
          );
        }
      });
    });

    // All viewports: heading mask reveal + staggered text reveals
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      root.querySelectorAll('[data-work-head]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 112, force3D: true },
          {
            yPercent: 0,
            force3D: true,
            duration: 1.0,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll('[data-work-text]').forEach((block) => {
        const items = block.children.length > 0 ? Array.from(block.children) : [block];
        gsap.fromTo(
          items,
          { opacity: 0, y: 22, force3D: true },
          {
            opacity: 1,
            y: 0,
            force3D: true,
            duration: 0.72,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll('[data-more-row]').forEach((row, idx) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 20, force3D: true },
          {
            opacity: 1,
            y: 0,
            force3D: true,
            duration: 0.65,
            delay: (idx % 4) * 0.04,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    });

    // Mobile & tablet (< 1024px): clean clip-path wipe, no parallax
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      root.querySelectorAll('[data-proj-wipe]').forEach((wrap) => {
        gsap.fromTo(
          wrap,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power4.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: wrap.parentElement || wrap,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const renderVisual = (project) => {
    if (project.imagePath) {
      return (
        <a
          data-proj-wipe
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live ${project.title} application`}
          className={`group relative block w-full overflow-hidden border border-line bg-panel [transform:translateZ(0)] ${
            project.aspectClass || 'aspect-[16/9]'
          }`}
        >
          <div className="h-full w-full transition-transform duration-700 ease-poster group-hover:scale-[1.04]">
            <img
              data-proj-inner
              src={project.imagePath}
              srcSet={project.imageSrcSet}
              sizes={project.imageSizes}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-contain [backface-visibility:hidden] will-change-transform"
            />
          </div>
        </a>
      );
    }

    // Honest typographic contact-sheet fallback (never invent fake screenshots)
    return (
      <a
        data-proj-wipe
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-panel p-6 md:p-10 will-change-transform"
      >
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-muted">
          <span>{project.liveHost}</span>
          <span>Live Deployment ↗</span>
        </div>

        <div data-proj-inner className="my-auto py-8">
          <p className="font-display text-[clamp(2.5rem,6vw,5.75rem)] font-bold leading-[0.88] tracking-[-0.04em] text-ink transition-transform duration-500 ease-poster group-hover:scale-[1.04] origin-left">
            {project.title}
          </p>
          <p className="mt-4 max-w-md font-mono text-xs text-muted">
            {project.note}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-xs text-muted">
          <span>Screenshot slot ready</span>
          <span className="text-ink transition-colors group-hover:text-accent">
            Visit site ↗
          </span>
        </div>
      </a>
    );
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-t border-line bg-bg overflow-x-clip"
    >
      {/* Section Header (tightened vertical padding by ~30%) */}
      <div className="mx-auto max-w-[1440px] px-5 pt-14 md:px-10 md:pt-16 lg:pt-20">
        <div className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">02</span> / Selected Work
        </div>
        <h2 className="font-display text-poster font-bold text-ink">
          <span className="mask-pad block overflow-hidden">
            <span data-work-head className="block will-change-transform">
              Work.
            </span>
          </span>
        </h2>
      </div>

      {/* Featured full-viewport spreads */}
      <div className="mt-5">
        {featuredProjects.map((project) => {
          const isMirrored = project.align === 'left';

          return (
            <article
              key={project.id}
              className="relative border-t border-line px-5 py-14 md:px-10 lg:py-20"
            >
              <div className="relative z-10 mx-auto w-full max-w-[1440px]">
                {/* Giant outlined numeral placed cleanly in open space above the screenshot — never behind text */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none mb-2 flex select-none lg:mb-[-2.5rem] ${
                    isMirrored ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <span className="outline-num font-display text-[clamp(5.5rem,14vw,14rem)] font-bold leading-[0.82]">
                    {project.number}
                  </span>
                </div>

                {!isMirrored ? (
                  /* Fitzer: Text LEFT · Full uncropped screenshot RIGHT */
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
                    <div data-work-text className="lg:col-span-4">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                        {project.category}
                      </p>
                      <h3 className="mt-3 font-display text-[clamp(2.75rem,5.5vw,5rem)] font-bold leading-[0.9] tracking-[-0.04em] text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-5 text-base leading-[1.6] text-ink/90">
                        {project.description}
                      </p>
                      <ul className="mt-6 space-y-1.5 border-t border-line pt-5 text-sm text-muted">
                        {project.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <p className="mt-6 font-mono text-xs leading-relaxed text-muted">
                        {project.tech}
                      </p>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="u-link mt-7 inline-flex min-h-[44px] items-center text-sm font-medium text-ink transition-colors hover:text-accent"
                      >
                        Live Demo ↗
                      </a>
                    </div>

                    <div className="lg:col-span-8">{renderVisual(project)}</div>
                  </div>
                ) : (
                  /* Ocean Blue: Mirrored — Full uncropped screenshot LEFT (no edge crop) · Text RIGHT */
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
                    <div data-work-text className="order-2 lg:order-2 lg:col-span-4 lg:pl-4">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                        {project.category}
                      </p>
                      <h3 className="mt-3 font-display text-[clamp(2.75rem,5.5vw,5rem)] font-bold leading-[0.9] tracking-[-0.04em] text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-5 text-base leading-[1.6] text-ink/90">
                        {project.description}
                      </p>
                      <ul className="mt-6 space-y-1.5 border-t border-line pt-5 text-sm text-muted">
                        {project.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <p className="mt-6 font-mono text-xs leading-relaxed text-muted">
                        {project.tech}
                      </p>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="u-link mt-7 inline-flex min-h-[44px] items-center text-sm font-medium text-ink transition-colors hover:text-accent"
                      >
                        Live Demo ↗
                      </a>
                    </div>

                    <div className="order-1 lg:order-1 lg:col-span-8">
                      {renderVisual(project)}
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* More work index */}
      <div className="sec-pad border-t border-line px-5 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-muted">
            <span>More work</span>
            <span>03 — 06</span>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {moreWork.map((item) => (
              <div
                key={item.number}
                data-more-row
                className="group grid min-h-[56px] w-full grid-cols-1 items-baseline gap-2 py-6 transition-transform duration-300 ease-poster md:grid-cols-12 md:gap-6 md:py-9 lg:hover:translate-x-3"
              >
                <span className="font-mono text-xs text-muted transition-colors lg:group-hover:text-accent md:col-span-1">
                  {item.number}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink transition-colors lg:group-hover:text-accent md:col-span-4 md:text-3xl">
                  {item.title}
                </h3>
                <p className="text-base text-muted md:col-span-6">{item.line}</p>
                <span className="font-display text-xl text-muted transition-colors lg:group-hover:text-accent md:col-span-1 md:text-right md:text-2xl">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

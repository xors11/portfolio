import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '../data/experience';
import { Lightbox } from './Lightbox';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef(null);
  const [lightboxItem, setLightboxItem] = useState(null);
  const triggerRef = useRef(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      root.querySelectorAll('[data-exp-head]').forEach((el) => {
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
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll('[data-exp-row]').forEach((row) => {
        const items = row.querySelectorAll('[data-exp-anim]');
        gsap.fromTo(
          items,
          { opacity: 0, y: 24, force3D: true },
          {
            opacity: 1,
            y: 0,
            force3D: true,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      root.querySelectorAll('[data-exp-photo]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.0,
            ease: 'power4.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="sec-pad border-t border-line bg-bg px-5 md:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">05</span> / Experience
        </div>

        <h2 className="mb-12 font-display text-section font-bold text-ink md:mb-16">
          <span className="mask-pad block overflow-hidden">
            <span data-exp-head className="block will-change-transform">
              Where I&apos;ve worked.
            </span>
          </span>
        </h2>

        <div className="divide-y divide-line border-y border-line">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              data-exp-row
              className={`grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-16 ${
                exp.photo ? 'md:items-center' : 'md:items-baseline'
              }`}
            >
              <div data-exp-anim className={exp.photo ? 'md:col-span-5' : 'md:col-span-6'}>
                {exp.id === 'symbiosys' ? (
                  <h3
                    aria-label="Symbiosys Technologies"
                    className="inline-flex flex-col items-start select-none"
                  >
                    {/* Four crisp Symbiosys chevrons aligned over the right half of SYMBIOSYS */}
                    <span
                      aria-hidden="true"
                      className="mb-1.5 flex w-full justify-end gap-[0.14em] pr-[0.15em]"
                    >
                      {['#F43905', '#FBAE04', '#81B206', '#0491EE'].map((color) => (
                        <svg
                          key={color}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={color}
                          strokeWidth="3.2"
                          strokeLinecap="square"
                          strokeLinejoin="miter"
                          className="h-[clamp(1.2rem,2.4vw,2rem)] w-[clamp(1.2rem,2.4vw,2rem)]"
                        >
                          <polyline points="6 4 18 12 6 20" />
                        </svg>
                      ))}
                    </span>

                    <span className="block font-display text-[clamp(2.35rem,7.8vw,3.4rem)] font-medium uppercase leading-[0.88] tracking-[0.015em] text-[#4792B4] lg:text-[clamp(2.5rem,4.7vw,4.25rem)]">
                      Symbiosys
                    </span>
                    <span className="mt-1 block font-display text-[clamp(1.75rem,5.7vw,2.5rem)] font-medium uppercase leading-[0.9] tracking-[0.02em] text-[#4792B4] lg:text-[clamp(1.85rem,3.48vw,3.15rem)]">
                      Technologies
                    </span>
                  </h3>
                ) : (
                  <h3 className="font-display text-[clamp(2rem,8.5vw,3rem)] font-bold leading-[0.96] tracking-[-0.04em] text-ink lg:text-[clamp(2.25rem,5vw,4.5rem)] lg:leading-[0.94]">
                    {exp.company}
                  </h3>
                )}
                <p className="mt-3 font-mono text-xs uppercase leading-relaxed tracking-[0.1em] text-muted md:mt-4">
                  {exp.meta}
                </p>
              </div>

              <div data-exp-anim className={exp.photo ? 'md:col-span-4' : 'md:col-span-6'}>
                <p className="max-w-xl text-base leading-[1.65] text-ink/85 md:text-lg">
                  {exp.description}
                </p>
              </div>

              {exp.photo && (
                <figure className="md:col-span-3">
                  <div
                    data-exp-photo
                    className="mx-auto w-full max-w-[60vw] overflow-hidden bg-panel sm:max-w-[280px] md:ml-auto md:mr-0"
                  >
                    <button
                      ref={triggerRef}
                      type="button"
                      onClick={() => setLightboxItem(exp)}
                      aria-label={`Open photograph from ${exp.company}`}
                      className="photo-view-cursor group block w-full text-left"
                    >
                      <img
                        src={exp.photo.src}
                        alt={exp.photo.alt}
                        width={exp.photo.width}
                        height={exp.photo.height}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[2/3] w-full object-cover object-[50%_58%] transition-transform duration-[800ms] ease-poster group-hover:scale-[1.03]"
                      />
                    </button>
                  </div>
                  <figcaption
                    data-exp-anim
                    className="mx-auto mt-3 max-w-[60vw] text-center font-mono text-xs text-muted sm:max-w-[280px] md:ml-auto md:mr-0 md:text-left"
                  >
                    {exp.company}
                  </figcaption>
                </figure>
              )}
            </article>
          ))}
        </div>
      </div>

      <Lightbox
        items={
          lightboxItem?.photo
            ? [
                {
                  id: lightboxItem.id,
                  src: lightboxItem.photo.src,
                  alt: lightboxItem.photo.alt,
                  title: lightboxItem.company,
                  captionText: lightboxItem.meta,
                  width: lightboxItem.photo.width,
                  height: lightboxItem.photo.height,
                },
              ]
            : []
        }
        activeIndex={lightboxItem ? 0 : null}
        onClose={() => setLightboxItem(null)}
        onChangeIndex={() => {}}
        returnFocusRef={triggerRef}
      />
    </section>
  );
}

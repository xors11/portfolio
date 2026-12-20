import { useRef, useState } from 'react';
import { experiences } from '../data/experience';
import { Lightbox } from './Lightbox';

export function Experience() {
  const [lightboxItem, setLightboxItem] = useState(null);
  const triggerRef = useRef(null);

  return (
    <section
      id="experience"
      className="sec-pad border-t border-line bg-bg px-5 md:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">05</span> / Experience
        </div>

        <h2 className="mb-14 font-display text-section font-bold text-ink md:mb-20">
          Where I&apos;ve worked.
        </h2>

        <div className="divide-y divide-line border-y border-line">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className={`grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-16 ${
                exp.photo ? 'md:items-center' : 'md:items-baseline'
              }`}
            >
              <div className={exp.photo ? 'md:col-span-5' : 'md:col-span-6'}>
                <h3 className="font-display text-[clamp(2rem,8.5vw,3rem)] font-bold leading-[0.96] tracking-[-0.04em] text-ink lg:text-[clamp(2.25rem,5vw,4.5rem)] lg:leading-[0.94]">
                  {exp.company}
                </h3>
                <p className="mt-3 font-mono text-xs uppercase leading-relaxed tracking-[0.1em] text-muted md:mt-4">
                  {exp.meta}
                </p>
              </div>

              <div className={exp.photo ? 'md:col-span-4' : 'md:col-span-6'}>
                <p className="max-w-xl text-base leading-[1.65] text-ink/85 md:text-lg">
                  {exp.description}
                </p>
              </div>

              {exp.photo && (
                <figure className="md:col-span-3">
                  <button
                    ref={triggerRef}
                    type="button"
                    onClick={() => setLightboxItem(exp)}
                    aria-label={`Open photograph from ${exp.company}`}
                    className="photo-view-cursor group block w-full max-w-[60vw] overflow-hidden bg-panel text-left sm:max-w-[280px] md:ml-auto"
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
                  <figcaption className="mt-3 max-w-[60vw] font-mono text-xs text-muted sm:max-w-[280px] md:ml-auto">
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

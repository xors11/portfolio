import { useState } from 'react';
import { site } from '../data/site';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="flex min-h-[100svh] flex-col justify-between border-t border-line bg-bg px-5 pb-12 pt-20 lg:px-10 lg:pb-16 lg:pt-32"
    >
      <div className="mx-auto my-auto w-full max-w-[1440px]">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted lg:mb-8">
          <span className="text-accent">07</span> / Contact
        </p>

        <h2 className="font-display text-[clamp(2.45rem,11vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-ink lg:text-[clamp(3rem,10vw,10rem)] lg:leading-[0.88]">
          Have something
          <br />
          in mind?
        </h2>

        <a
          href={`mailto:${site.email}`}
          className="group mt-4 inline-flex min-h-[44px] items-baseline gap-3 font-display text-[clamp(2.45rem,11vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-ink transition-colors duration-300 lg:text-[clamp(3rem,10vw,10rem)] lg:leading-[0.88] lg:hover:text-accent"
        >
          <span>Let&apos;s talk.</span>
          <span className="text-accent transition-transform duration-300 lg:group-hover:-translate-y-2 lg:group-hover:translate-x-2">
            ↗
          </span>
        </a>
      </div>

      {/* Bottom utility strip */}
      <div className="mx-auto mt-12 flex w-full max-w-[1440px] flex-col justify-between gap-6 border-t border-line pt-8 lg:mt-0 lg:flex-row lg:items-center">
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <a
            href={`mailto:${site.email}`}
            className="u-link inline-flex min-h-[44px] items-center break-all font-display text-xl font-medium text-ink transition-colors sm:text-2xl lg:hover:text-accent"
          >
            {site.email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center border border-ink/40 px-4 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>

        {/* Vertical 44px-tall list on mobile; horizontal row on desktop */}
        <div className="flex flex-col items-start gap-1 font-mono text-xs uppercase tracking-[0.12em] text-muted lg:flex-row lg:flex-wrap lg:items-center lg:gap-6">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="u-link inline-flex min-h-[44px] items-center transition-colors lg:hover:text-accent"
            >
              {social.label}
            </a>
          ))}
          <a
            href={site.resumeUrl}
            download={site.resumeDownloadName}
            className="btn-glass mt-2 font-mono text-xs uppercase tracking-[0.12em] lg:mt-0"
          >
            <span>Resume</span>
            <span aria-hidden="true" className="text-accent">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

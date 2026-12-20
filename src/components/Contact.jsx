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
      className="flex min-h-[100svh] flex-col justify-between border-t border-line bg-bg px-5 pb-12 pt-24 md:px-10 md:pb-16 md:pt-32"
    >
      <div className="mx-auto my-auto w-full max-w-[1440px]">
        <p className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">07</span> / Contact
        </p>

        <h2 className="font-display text-[clamp(3rem,10vw,10rem)] font-bold leading-[0.88] tracking-[-0.04em] text-ink">
          Have something
          <br />
          in mind?
        </h2>

        <a
          href={`mailto:${site.email}`}
          className="group mt-4 inline-flex items-baseline gap-3 font-display text-[clamp(3rem,10vw,10rem)] font-bold leading-[0.88] tracking-[-0.04em] text-ink transition-colors duration-300 hover:text-accent"
        >
          <span>Let&apos;s talk.</span>
          <span className="text-accent transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-2">
            ↗
          </span>
        </a>
      </div>

      {/* Bottom utility strip */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${site.email}`}
            className="u-link font-display text-lg font-medium text-ink transition-colors hover:text-accent md:text-2xl"
          >
            {site.email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="u-link font-mono text-xs uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent"
          >
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.12em] text-muted">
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
          <a
            href={site.resumeUrl}
            download={site.resumeDownloadName}
            className="btn-glass font-mono text-xs uppercase tracking-[0.12em]"
          >
            <span>Resume</span>
            <span aria-hidden="true" className="text-accent">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

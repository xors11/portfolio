import { site } from '../data/site';

export function Footer({ onTop }) {
  return (
    <footer
      className="border-t border-line bg-bg px-5 pt-10 lg:px-10 lg:pb-10"
      style={{ paddingBottom: 'calc(2.5rem + env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-display text-lg font-semibold text-ink">{site.fullName}</p>
          <p className="font-mono text-xs text-muted">
            {site.role} · {site.location}
          </p>
        </div>

        <div className="flex flex-col items-start gap-1 font-mono text-xs uppercase tracking-[0.12em] text-muted lg:flex-row lg:flex-wrap lg:items-center lg:gap-6">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="u-link hidden min-h-[44px] items-center transition-colors md:inline-flex lg:hover:text-accent"
            >
              {social.label}
            </a>
          ))}
          <span className="tnum inline-flex min-h-[44px] items-center">
            © {new Date().getFullYear()}
          </span>
          <button
            type="button"
            onClick={onTop}
            className="u-link inline-flex min-h-[44px] items-center text-ink transition-colors lg:hover:text-accent"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

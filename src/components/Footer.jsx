import { site } from '../data/site';

export function Footer({ onTop }) {
  return (
    <footer className="border-t border-line bg-bg px-5 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-display text-lg font-semibold text-ink">{site.fullName}</p>
          <p className="font-mono text-xs text-muted">
            {site.role} · {site.location}
          </p>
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
          <span className="tnum">© {new Date().getFullYear()}</span>
          <button
            type="button"
            onClick={onTop}
            className="u-link text-ink transition-colors hover:text-accent"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

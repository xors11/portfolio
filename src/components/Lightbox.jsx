import { useEffect, useRef } from 'react';

export function Lightbox({ items, activeIndex, onClose, onChangeIndex, returnFocusRef }) {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const active = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  // Lock body scroll, move focus inside, trap Tab, handle keys, restore focus on close
  useEffect(() => {
    if (!isOpen) return;

    const triggerEl = returnFocusRef?.current || document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
        return;
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (triggerEl && typeof triggerEl.focus === 'function') {
        triggerEl.focus();
      }
    };
  }, [isOpen, hasMultiple, activeIndex, items.length, onClose, onChangeIndex, returnFocusRef]);

  if (!isOpen || !active) return null;

  const captionLine =
    active.result || active.prize || active.eventLabel || active.captionLabel || '';

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      onClick={onClose}
      className="lightbox-fade fixed inset-0 z-[110] flex flex-col justify-between bg-bg/96 p-5 md:p-10"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-muted"
      >
        <span className="tnum">
          {hasMultiple
            ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`
            : 'Photograph'}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="u-link text-ink transition-colors hover:text-accent"
        >
          Close [Esc]
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photograph"
            className="absolute left-0 z-10 px-3 py-4 font-display text-3xl text-muted transition-colors hover:text-accent md:left-2"
          >
            ←
          </button>
        )}

        <img
          key={active.src}
          src={active.src}
          alt={active.alt}
          width={active.width}
          height={active.height}
          className="lightbox-scale max-h-[72vh] max-w-[92vw] object-contain md:max-w-[84vw]"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="absolute right-0 z-10 px-3 py-4 font-display text-3xl text-muted transition-colors hover:text-accent md:right-2"
          >
            →
          </button>
        )}
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-5xl flex-col gap-1 border-t border-line pt-4 sm:flex-row sm:items-baseline sm:justify-between"
      >
        <div>
          <p className="font-display text-lg font-medium text-ink">{active.title}</p>
          {(active.headline || active.captionText || active.description) && (
            <p className="mt-1 text-sm text-muted">
              {active.headline || active.captionText || active.description}
            </p>
          )}
        </div>
        {captionLine && (
          <span className="shrink-0 font-mono text-xs text-accent">{captionLine}</span>
        )}
      </div>
    </div>
  );
}

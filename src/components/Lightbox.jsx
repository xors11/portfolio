import { useEffect, useRef } from 'react';

export function Lightbox({ items, activeIndex, onClose, onChangeIndex, returnFocusRef }) {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const touchStartX = useRef(null);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const active = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  // True mobile + desktop background scroll lock (fixes iOS Safari & Android Chrome scroll-through)
  useEffect(() => {
    if (!isOpen) return;

    window.dispatchEvent(new CustomEvent('lightboxchange', { detail: true }));
    const triggerEl = returnFocusRef?.current || document.activeElement;
    const scrollY = window.scrollY;
    const htmlStyle = document.documentElement.style;
    const bodyStyle = document.body.style;

    const prevHtmlOverflow = htmlStyle.overflow;
    const prevHtmlOverscroll = htmlStyle.overscrollBehavior;
    const prevBodyOverflow = bodyStyle.overflow;
    const prevBodyPosition = bodyStyle.position;
    const prevBodyTop = bodyStyle.top;
    const prevBodyLeft = bodyStyle.left;
    const prevBodyRight = bodyStyle.right;
    const prevBodyWidth = bodyStyle.width;
    const prevBodyTouchAction = bodyStyle.touchAction;

    htmlStyle.overflow = 'hidden';
    htmlStyle.overscrollBehavior = 'none';
    bodyStyle.overflow = 'hidden';
    bodyStyle.position = 'fixed';
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.left = '0';
    bodyStyle.right = '0';
    bodyStyle.width = '100%';
    bodyStyle.touchAction = 'none';

    closeBtnRef.current?.focus();

    const blockTouchMove = (e) => {
      // Allow horizontal swipe gestures inside the dialog without scrolling the page behind it
      e.preventDefault();
    };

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

    document.addEventListener('touchmove', blockTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('touchmove', blockTouchMove);
      window.removeEventListener('keydown', onKeyDown);
      window.dispatchEvent(new CustomEvent('lightboxchange', { detail: false }));

      htmlStyle.overflow = prevHtmlOverflow;
      htmlStyle.overscrollBehavior = prevHtmlOverscroll;
      bodyStyle.overflow = prevBodyOverflow;
      bodyStyle.position = prevBodyPosition;
      bodyStyle.top = prevBodyTop;
      bodyStyle.left = prevBodyLeft;
      bodyStyle.right = prevBodyRight;
      bodyStyle.width = prevBodyWidth;
      bodyStyle.touchAction = prevBodyTouchAction;

      // Restore exact scroll position where the user opened the photo
      window.scrollTo({ top: scrollY, behavior: 'auto' });

      if (triggerEl && typeof triggerEl.focus === 'function') {
        triggerEl.focus({ preventScroll: true });
      }
    };
  }, [isOpen, hasMultiple, activeIndex, items.length, onClose, onChangeIndex, returnFocusRef]);

  if (!isOpen || !active) return null;

  const captionLine =
    active.result || active.prize || active.eventLabel || active.captionLabel || '';

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 48) return;
    if (dx < 0) {
      onChangeIndex((activeIndex + 1) % items.length);
    } else {
      onChangeIndex((activeIndex - 1 + items.length) % items.length);
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      onClick={onClose}
      style={{
        paddingTop: 'calc(1.25rem + env(safe-area-inset-top))',
        paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        overscrollBehavior: 'contain',
        touchAction: 'none',
      }}
      className="lightbox-fade fixed inset-0 z-[110] flex h-[100svh] flex-col justify-between bg-bg/75 px-5 md:p-10"
    >
      {/* Top counter */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-muted"
      >
        <span className="tnum">
          {hasMultiple
            ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`
            : 'Photograph'}
        </span>
        {hasMultiple && (
          <span className="hidden font-mono text-xs text-muted md:inline">
            Use ← / → or Esc
          </span>
        )}
      </div>

      {/* Image stage with crisp cross (✕) button pinned to the top-right corner of the photo */}
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photograph"
            className="absolute left-0 z-10 hidden min-h-[44px] min-w-[44px] items-center justify-center font-display text-3xl text-muted transition-colors hover:text-accent md:left-2 md:inline-flex"
          >
            ←
          </button>
        )}

        <div className="relative inline-flex max-h-[68vh] max-w-[92vw] items-center justify-center md:max-h-[72vh] md:max-w-[84vw]">
          <img
            key={active.src}
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            className="lightbox-scale block max-h-[68vh] max-w-[92vw] object-contain md:max-h-[72vh] md:max-w-[84vw]"
          />

          {/* Top-right cross button anchored right on the image corner */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            style={{
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
            className="absolute right-2.5 top-2.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 bg-bg/75 text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-accent"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="absolute right-0 z-10 hidden min-h-[44px] min-w-[44px] items-center justify-center font-display text-3xl text-muted transition-colors hover:text-accent md:right-2 md:inline-flex"
          >
            →
          </button>
        )}
      </div>

      {/* Caption strip */}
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
        {hasMultiple && (
          <span className="mt-2 font-mono text-xs text-muted md:hidden">
            Swipe left / right to browse
          </span>
        )}
      </div>
    </div>
  );
}

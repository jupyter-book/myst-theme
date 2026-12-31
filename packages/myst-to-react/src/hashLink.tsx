import { useXRefState } from '@myst-theme/providers';
import classNames from 'classnames';
import { useEffect } from 'react';

export type HashLinkBehavior = {
  /** When scrolling, is this `instant`, `auto` or `scroll`? */
  scrollBehavior?: ScrollBehavior;
  /** When updating the URL, do you push state or replace it? */
  historyState?: 'replace' | 'push' | null;
  /** Change the keyboard tab-index location to the new element */
  focusTarget?: boolean;
};

function openDetails(el: HTMLElement | null) {
  if (!el) return;
  if (el.nodeName === 'DETAILS') {
    (el as HTMLDetailsElement).open = true;
  }
  openDetails(el.parentElement);
}

export function scrollToElement(
  el: HTMLElement | null,
  {
    htmlId = el?.id,
    scrollBehavior = 'smooth',
    historyState = 'replace',
    focusTarget = true,
  }: {
    /** Update the URL fragment to this ID */
    htmlId?: string;
  } & HashLinkBehavior = {},
) {
  if (!el) return;
  openDetails(el);
  el.scrollIntoView({ behavior: scrollBehavior });
  if (historyState === 'push') {
    history.pushState(undefined, '', `#${htmlId}`);
  } else if (historyState === 'replace') {
    history.replaceState(undefined, '', `#${htmlId}`);
  }
  if (focusTarget) {
    // Changes keyboard tab-index location
    if (el.tabIndex === -1) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  }
}

const CELL_ID_PREFIX = '#cell-id=';

/**
 * Parse a `#cell-id=<id>` URL fragment into its bare cell id, or `null`.
 */
export function parseCellIdFragment(hash: string): string | null {
  if (!hash || !hash.startsWith(CELL_ID_PREFIX)) return null;
  const id = decodeURIComponent(hash.slice(CELL_ID_PREFIX.length));
  return id || null;
}

/**
 * Honor incoming `#cell-id=<id>` deep-links (the JupyterLab/nbconvert scheme).
 */
export function useScrollToCellFragment(): void {
  useEffect(() => {
    const scroll = () => {
      const id = parseCellIdFragment(window.location.hash);
      if (!id) return;
      const el = document.getElementById(id);
      // historyState: null -> leave the visible `#cell-id=` fragment in place
      scrollToElement(el, { historyState: null });
    };
    scroll(); // initial load (deep-link)
    window.addEventListener('hashchange', scroll);
    return () => window.removeEventListener('hashchange', scroll);
  }, []);
}

export function HashLink({
  id,
  kind,
  title = `Link to this ${kind}`,
  label,
  children = '¶',
  canSelectText = false,
  hover,
  className = 'font-normal',
  hideInPopup,
  scrollBehavior,
  historyState,
  focusTarget,
  noWidth,
}: {
  id?: string;
  kind?: string;
  title?: string;
  /**
   * The link's accessible name: what a screen reader announces for it, and what a
   * voice-control user says to activate it. When the link shows text, the name
   * must contain that text (WCAG 2.5.3 "Label in Name"); e.g. "Footnote 1" for a
   * link showing "[1]". Don't start it with "Link to": screen readers already
   * announce that it is a link, so "Link to Footnote 1" is heard as "Link to
   * Footnote 1, link".
   *
   * If omitted, a symbol-only link (¶, #, ↩) is named by `title`, because the
   * symbol alone means nothing when read aloud. A link that shows text is named
   * by that text. `title` is always kept as the hover tooltip.
   */
  label?: string;
  hover?: boolean | 'desktop';
  children?: '#' | '¶' | React.ReactNode;
  canSelectText?: boolean;
  className?: string;
  hideInPopup?: boolean;
  /** Ensures that when centered it doesn't take up space */
  noWidth?: boolean;
} & HashLinkBehavior) {
  const { inCrossRef } = useXRefState();
  if (inCrossRef || !id) {
    // If we are in a cross-reference pop-out, either hide hash link
    // or return something that is **not** a link
    return hideInPopup ? null : (
      <span className={classNames('select-none', className)}>{children}</span>
    );
  }
  // Use `title` as the accessible name only for symbol-only links (¶, #, ↩).
  // For a link that shows text, leave aria-label unset so the visible text is
  // the name: a link showing "Theorem 1" is announced as "Theorem 1", and a
  // voice-control user can activate it by saying "click Theorem 1". Setting
  // aria-label to `title` would replace the visible text with "Link to this
  // Theorem", which drops the number and breaks that voice command.
  const symbolOnly = typeof children === 'string' && !/[\p{L}\p{N}]/u.test(children);
  const ariaLabel = label ?? (symbolOnly ? title : undefined);
  const scroll: React.MouseEventHandler<HTMLAnchorElement> = (evt) => {
    evt.preventDefault();
    const el = document.getElementById(id);
    scrollToElement(el, { scrollBehavior, historyState, focusTarget });
  };
  return (
    <a
      className={classNames(
        'no-underline text-inherit hover:text-inherit',
        { 'inline-block w-0 px-0 translate-x-[10px]': noWidth === true },
        className,
        {
          'select-none': !canSelectText,
          'transition-opacity opacity-0 focus:opacity-100 group-hover:opacity-70': hover === true,
          '[@media(hover:hover)]:transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:focus:opacity-100 [@media(hover:hover)]:group-hover:opacity-70':
            hover === 'desktop',
          'hover:underline': !hover,
        },
      )}
      onClick={scroll}
      href={`#${id}`}
      title={title}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

import classNames from 'classnames';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import type { FooterLinks, NavigationLink } from '@myst-theme/common';
import { useNavigationProvider } from '@myst-theme/providers';

export const FooterLink = ({
  title,
  short_title,
  url,
  group,
  right,
}: NavigationLink & { right?: boolean }) => {
  const { Link } = useNavigationProvider();
  const linkText = short_title || title;
  return (
    <Link
      prefetch="intent"
      className={classNames(
        'myst-footer-link flex-1 block p-4 font-normal text-myst-text-secondary no-underline border border-myst-border rounded shadow-sm group hover:border-myst-active hover:text-myst-active hover:shadow-lg',
        { 'myst-footer-link-prev': right, 'myst-footer-link-next': !right },
      )}
      to={url}
    >
      {/*
        The link's accessible name (what a screen reader announces, and what a voice-control
        user says to follow it) is "Next: <page title>" or "Previous: <page title>".
        WCAG 2.5.3 "Label in Name" requires that name to contain the link's visible label,
        so don't override it with an aria-label that leaves out shown text. Instead:
        - The small section name above the title is repeated context (it is also in the
          sidebar), not part of the label. It is hidden from screen readers with
          aria-hidden, so it is not read before every title.
        - The direction is only shown as an arrow, so "Next:" or "Previous:" is added as
          text that only screen readers get (sr-only).
        The name then comes from the link's remaining text.
      */}
      <div className="flex h-full align-middle">
        {right && (
          <ArrowLeftIcon
            width="1.5rem"
            height="1.5rem"
            className="myst-footer-link-icon self-center transition-transform group-hover:-translate-x-1 shrink-0"
          />
        )}
        <div className={classNames('flex-grow', { 'text-right': right })}>
          <div
            className="myst-footer-link-group text-xs text-myst-text-tertiary"
            aria-hidden="true"
          >
            {group || ' '}
          </div>
          <span className="sr-only">{right ? 'Previous: ' : 'Next: '}</span>
          {linkText}
        </div>
        {!right && (
          <ArrowRightIcon
            width="1.5rem"
            height="1.5rem"
            className="myst-footer-link-icon self-center transition-transform group-hover:translate-x-1 shrink-0"
          />
        )}
      </div>
    </Link>
  );
};

export function FooterLinksBlock({ links }: { links?: FooterLinks }) {
  if (!links || (!links.navigation?.prev && !links.navigation?.next)) return null;
  return (
    <div className="myst-footer-links flex pt-10 mb-10 space-x-4">
      {links.navigation?.prev && <FooterLink {...links.navigation?.prev} right />}
      {links.navigation?.next && <FooterLink {...links.navigation?.next} />}
    </div>
  );
}

// eslint-disable-next-line import/no-extraneous-dependencies
import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FooterLink } from './FooterLinksBlock.js';

const SR_ONLY = /<span class="sr-only">[\s\S]*?<\/span>/g;
const ARIA_HIDDEN = /<div[^>]*aria-hidden="true"[^>]*>[^<]*<\/div>/g;

const textOf = (html: string) =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function renderLink(props: { title: string; group?: string; right?: boolean }) {
  const html = renderToStaticMarkup(createElement(FooterLink, { url: '/page', ...props }));
  const [, attributes = '', content = ''] = html.match(/<a([^>]*)>([\s\S]*?)<\/a>/) ?? [];
  // Text that is shown on screen and also exposed to assistive technology.
  const visibleText = textOf(content.replace(SR_ONLY, '').replace(ARIA_HIDDEN, ''));
  // The accessible name, following the two rules of the W3C algorithm that apply here:
  // an aria-label replaces the link's content, and content marked aria-hidden is left out.
  const ariaLabel = attributes.match(/aria-label="([^"]*)"/)?.[1];
  const accessibleName = ariaLabel ?? textOf(content.replace(ARIA_HIDDEN, ''));
  return { visibleText, accessibleName };
}

describe('FooterLink', () => {
  // WCAG 2.5.3 "Label in Name": the accessible name (what screen readers announce, and what
  // voice-control users say to follow the link) must contain the link's visible text. Text
  // marked aria-hidden, such as the section name, is declared not to be part of the label.
  it('has an accessible name that contains its visible text', () => {
    for (const right of [false, true]) {
      const { visibleText, accessibleName } = renderLink({
        title: 'Scientific Articles',
        group: 'Tutorials',
        right,
      });
      expect(visibleText).toContain('Scientific Articles');
      expect(accessibleName).toContain(visibleText);
    }
  });

  // Like other documentation themes, the link is announced as the direction and the page
  // title. The section name shown above the title is not read before every title.
  it('is announced as the direction and the page title', () => {
    const next = renderLink({ title: 'Scientific Articles', group: 'Tutorials' });
    const prev = renderLink({ title: 'Scientific Articles', group: 'Tutorials', right: true });
    expect(next.accessibleName).toBe('Next: Scientific Articles');
    expect(prev.accessibleName).toBe('Previous: Scientific Articles');
  });
});

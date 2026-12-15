import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AuthorPopover } from './AuthorPopover.js';

function renderButton(name: string) {
  const html = renderToStaticMarkup(
    createElement(AuthorPopover, {
      author: { name },
      children: createElement('span', null, name),
    }),
  );
  const [, attributes = '', content = ''] = html.match(/<button([^>]*)>([\s\S]*?)<\/button>/) ?? [];
  const visibleText = content.replace(/<[^>]*>/g, '').trim();
  const ariaLabel = attributes.match(/aria-label="([^"]*)"/)?.[1];
  // An aria-label, if present, replaces the visible text as the accessible name.
  const accessibleName = ariaLabel ?? visibleText;
  return { attributes, visibleText, accessibleName };
}

describe('AuthorPopover button', () => {
  // WCAG 2.5.3 "Label in Name": when a control shows text, its accessible name (what
  // screen readers announce, and what voice-control users say to activate it) must
  // contain that text.
  it('has an accessible name that contains the visible author name', () => {
    const { visibleText, accessibleName } = renderButton('Ada Lovelace');
    expect(visibleText).toBe('Ada Lovelace');
    expect(accessibleName).toContain(visibleText);
  });

  // Screen reader users should still learn that the button opens the author's details.
  it('tells assistive technology that it opens a pop-up', () => {
    const { attributes } = renderButton('Ada Lovelace');
    expect(attributes).toContain('aria-haspopup="dialog"');
  });
});

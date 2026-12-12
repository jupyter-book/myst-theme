import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HashLink } from './hashLink.js';

// WCAG 2.5.3 "Label in Name": when a link shows text, its accessible name
// (what screen readers announce, and what voice-control users say to click it)
// must contain that text. An aria-label replaces the visible text as the name.
function ariaLabel(props: Parameters<typeof HashLink>[0]): string | null {
  const html = renderToStaticMarkup(createElement(HashLink, props));
  const match = html.match(/aria-label="([^"]*)"/);
  return match ? match[1] : null;
}

describe('HashLink accessible name', () => {
  it('labels symbol-only links with the title', () => {
    expect(ariaLabel({ id: 'a', kind: 'Section' })).toBe('Link to this Section');
    expect(ariaLabel({ id: 'a', title: 'Link to Content', children: '↩' })).toBe('Link to Content');
    expect(ariaLabel({ id: 'a', kind: 'Solution', children: ' #' })).toBe('Link to this Solution');
  });

  it('does not override visible text with the title', () => {
    expect(ariaLabel({ id: 'a', kind: 'Theorem', children: ['Theorem', ' ', '1'] })).toBe(null);
    expect(ariaLabel({ id: 'a', kind: 'Exercise', children: 'Exercise 2' })).toBe(null);
  });

  it('uses an explicit label when given, keeping the title as the tooltip', () => {
    const html = renderToStaticMarkup(
      createElement(HashLink, {
        id: 'fn-a',
        title: 'Link to Footnote',
        label: 'Footnote 1',
        children: '[1]',
      }),
    );
    expect(html).toContain('aria-label="Footnote 1"');
    expect(html).toContain('title="Link to Footnote"');
  });
});

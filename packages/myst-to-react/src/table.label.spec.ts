import { describe, it, expect, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useIsScrollable } from '@myst-theme/providers';
import BASIC_RENDERERS from './basic.js';

// Whether a table is too wide for the page depends on the browser's layout,
// which these tests don't have, so each test sets it.
vi.mock('@myst-theme/providers', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@myst-theme/providers')>()),
  useIsScrollable: vi.fn(),
}));

/** The opening tag of the div around a table */
function tableWrapper(isScrollable: boolean): string {
  vi.mocked(useIsScrollable).mockReturnValue({ ref: { current: null }, isScrollable });
  const node = { type: 'table', key: 'a', children: [] };
  const html = renderToStaticMarkup(createElement(BASIC_RENDERERS.table as any, { node }));
  return html.slice(0, html.indexOf('>') + 1);
}

// A table that is too wide for the page scrolls inside its div. That div is a
// "region" with a name, so that screen readers can say what it is when a
// keyboard user reaches it. ARIA doesn't allow a name on a div without a role.
describe('table wrapper', () => {
  it('is a named region that the keyboard can reach when the table scrolls', () => {
    const wrapper = tableWrapper(true);
    expect(wrapper).toContain('role="region"');
    expect(wrapper).toContain('aria-label="table content"');
    expect(wrapper).toContain('tabindex="0"');
  });

  it('has no role, name or tab stop when the table fits', () => {
    const wrapper = tableWrapper(false);
    expect(wrapper).not.toContain('role=');
    expect(wrapper).not.toContain('aria-label');
    expect(wrapper).not.toContain('tabindex');
  });
});

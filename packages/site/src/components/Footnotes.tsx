import { useGridSystemProvider, useReferences } from '@myst-theme/providers';
import classNames from 'classnames';
import type { GenericNode } from 'myst-common';
import type { FootnoteDefinition, FootnoteReference } from 'myst-spec-ext';
import { HashLink, MyST } from 'myst-to-react';
import { selectAll } from 'unist-util-select';

export function Footnotes({
  containerClassName,
  innerClassName,
}: {
  containerClassName?: string;
  innerClassName?: string;
}) {
  const references = useReferences();
  const grid = useGridSystemProvider();
  const defs = selectAll('footnoteDefinition', references?.article) as FootnoteDefinition[];
  const refs = selectAll('footnoteReference', references?.article) as FootnoteReference[];
  if (defs.length === 0) return null;
  return (
    <section
      id="footnotes"
      className={classNames('myst-footnotes', grid, 'subgrid-gap col-screen', containerClassName)}
    >
      <div className={innerClassName}>
        <header className="myst-footnotes-header text-lg font-semibold text-myst-text group">
          Footnotes
          <HashLink id="footnotes" title="Link to Footnotes" hover className="ml-2" />
        </header>
      </div>
      <div
        className={classNames(
          'myst-footnotes-list pl-3 mb-8 text-xs text-myst-text-tertiary',
          innerClassName,
        )}
      >
        <ol>
          {defs.map((fn) => {
            return (
              <li
                key={(fn as GenericNode).key}
                id={`fn-${fn.identifier}`}
                className="myst-footnotes-item group"
              >
                <div className="flex flex-row">
                  <div className="myst-footnote-content break-words grow">
                    <MyST ast={fn.children} />
                  </div>
                  <div className="myst-footnote-backlinks flex flex-col grow-0">
                    {/*
                      Each ↩ link returns to one place the footnote is cited. When a
                      footnote is cited more than once, its links are stacked with no
                      space between them. WCAG 2.5.8 "Target Size (Minimum)" requires
                      such closely spaced links to be at least 24 by 24 CSS pixels, so
                      they are easy to click or tap without hitting a neighbor. The
                      small ↩ glyph plus padding came out just under that (23 pixels
                      wide), so set the minimum size explicitly and center the glyph.
                    */}
                    {refs
                      .filter((ref) => ref.identifier === fn.identifier)
                      .map((ref) => (
                        <HashLink
                          key={(ref as GenericNode).key}
                          id={`fnref-${(ref as GenericNode).key}`}
                          title="Link to Content"
                          hover="desktop"
                          className="p-1 min-w-[24px] min-h-[24px] text-center"
                          children="↩"
                          scrollBehavior="instant"
                        />
                      ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

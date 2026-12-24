import React from 'react';
import {
  ArticleProvider,
  useProjectManifest,
  useSiteManifest,
  useTopSpacingProvider,
  useMediaQuery,
} from '@myst-theme/providers';
import {
  Bibliography,
  Breadcrumbs,
  FooterLinksBlock,
  FrontmatterParts,
  BackmatterParts,
  DocumentOutline,
  extractKnownParts,
  Footnotes,
} from '@myst-theme/site';
import type { SiteManifest } from 'myst-config';
import { getBreadcrumbs, type PageLoader } from '@myst-theme/common';
import { copyNode } from 'myst-common';
import { SourceFileKind } from 'myst-spec-ext';
import {
  ExecuteScopeProvider,
  BusyScopeProvider,
  NotebookToolbar,
  ConnectionStatusTray,
  ErrorTray,
  useComputeOptions,
} from '@myst-theme/jupyter';
import { MyST } from 'myst-to-react';
import { FrontmatterBlock } from '@myst-theme/frontmatter';
import type { SiteAction } from 'myst-config';
import type { TemplateOptions } from '../types.js';

/**
 * Combines the project downloads and the export options
 */
function combineDownloads(
  siteDownloads: SiteAction[] | undefined,
  pageFrontmatter: PageLoader['frontmatter'],
) {
  if (pageFrontmatter.downloads) {
    return pageFrontmatter.downloads;
  }
  // No downloads on the page, combine the exports if they exist
  if (siteDownloads) {
    return [...(pageFrontmatter.exports ?? []), ...siteDownloads];
  }
  return pageFrontmatter.exports;
}

const TOP_OFFSET = 33;

export const ArticlePage = React.memo(function ({
  article,
  hide_all_footer_links,
  hideKeywords,
}: {
  article: PageLoader;
  hide_all_footer_links?: boolean;
  hideKeywords?: boolean;
}) {
  const manifest = useProjectManifest();
  const compute = useComputeOptions();
  const top = useTopSpacingProvider();

  const pageDesign: TemplateOptions = (article.frontmatter as any)?.site ?? {};
  const siteManifest = useSiteManifest();
  const siteDesign: TemplateOptions =
    (siteManifest as SiteManifest & TemplateOptions)?.options ?? {};
  const {
    hide_title_block,
    hide_footer_links,
    hide_outline,
    hide_breadcrumbs,
    outline_maxdepth,
    hide_authors,
  } = { ...siteDesign, ...pageDesign };
  const downloads = combineDownloads(manifest?.downloads, article.frontmatter);
  const breadcrumbs = hide_breadcrumbs
    ? []
    : getBreadcrumbs(siteManifest, article.project, article.slug);
  const tree = copyNode(article.mdast);
  const keywords = article.frontmatter?.keywords ?? [];
  const parts = extractKnownParts(tree, article.frontmatter?.parts);
  const isOutlineMargin = useMediaQuery('(min-width: 1024px)');
  const { thebe } = manifest as any;
  const { location } = article;

  return (
    <ArticleProvider
      kind={article.kind}
      references={{ ...article.references, article: article.mdast }}
      frontmatter={article.frontmatter}
    >
      <BusyScopeProvider>
        <ExecuteScopeProvider enable={compute?.enabled ?? false} contents={article}>
          {!hide_title_block && (
            <FrontmatterBlock
              kind={article.kind}
              frontmatter={{ ...article.frontmatter, downloads }}
              className="mb-8 pt-9"
              thebe={thebe}
              location={location}
              hideAuthors={hide_authors}
              breadcrumbs={breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
            />
          )}
          {!hide_outline && (
            <div
              className="block my-10 lg:sticky lg:z-10 lg:h-0 lg:pt-0 lg:my-0 lg:ml-10 lg:col-margin-right"
              style={{ top }}
            >
              <DocumentOutline
                className="relative mt-7"
                maxdepth={outline_maxdepth}
                isMargin={isOutlineMargin}
              />
            </div>
          )}
          {compute?.enabled &&
            compute.features.notebookCompute &&
            article.kind === SourceFileKind.Notebook && (
              <NotebookToolbar showLaunch location={location} />
            )}
          {compute?.enabled && article.kind === SourceFileKind.Article && (
            <ErrorTray pageSlug={article.slug} />
          )}
          <div id="skip-to-article" />
          <FrontmatterParts parts={parts} keywords={keywords} hideKeywords={hideKeywords} />
          <MyST ast={tree} />
          <BackmatterParts parts={parts} />
          <Footnotes />
          <Bibliography />
          <ConnectionStatusTray />
          {!hide_footer_links && !hide_all_footer_links && (
            <FooterLinksBlock links={article.footer} />
          )}
        </ExecuteScopeProvider>
      </BusyScopeProvider>
    </ArticleProvider>
  );
});

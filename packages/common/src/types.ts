import type { Dependency, SourceFileKind, MystSearchIndex } from 'myst-spec-ext';
import type { GenericParent, References } from 'myst-common';
import type { SiteAction, SiteExport, SiteManifest } from 'myst-config';
import type { PageFrontmatter } from 'myst-frontmatter';

export enum Theme {
  light = 'light',
  dark = 'dark',
}

export enum ErrorStatus {
  noSite = 'Site was not found',
  noArticle = 'Article was not found',
}

export type Heading = {
  slug?: string;
  path?: string;
  title: string;
  short_title?: string;
  level: number | 'index';
  group?: string;
  enumerator?: string;
  // For external URLs
  url?: string;
  open_in_same_tab?: boolean;
  /** Expand this entry's children in the TOC on page load */
  open?: boolean;
  /** Identifier for links to a title-only entry in the TOC */
  id?: string;
};

/**
 * Parsed config extension type
 *
 * Derived from parsing `<name> @ <entry>`.
 **/
export type ThemeExtensionConfig = {
  name: string;
  entry: string;
};

/**
 * Resolveable remote expanded from ThemeExtensionConfig.
 *
 * May be passed to browser / Node federated remote loaders.
 * The cdnEntry is used by the server when the remote is defined
 * relative to the current site. By resolving from the CDN, we
 * can avoid needing to proxy the public path during SSR
 */
export type ThemeRemote = {
  name: string;
  entry: string;
  // Fetchable by SSR host
  cdnEntry: string;
  type: 'module';
};

/**
 * High-level extension information required by MyST Theme
 * to load an extension and its styles.
 *
 * Produced by site loaders for page routes
 */
export type ThemeExtensionsMetadata = {
  remotes: ThemeRemote[];
  remoteStyles: string[];
};

export type SiteLoader = {
  theme?: Theme;
  config?: SiteManifest;
  searchIndex?: MystSearchIndex;
  CONTENT_CDN_PORT?: string | number;
  STATIC_BUILD?: boolean;
  BASE_URL?: string;
  extensions?: ThemeExtensionsMetadata;
};

export type NavigationLink = {
  group?: string;
  title: string;
  url: string;
  short_title?: string;
};

export type FooterLinks = {
  navigation?: {
    prev?: NavigationLink;
    next?: NavigationLink;
  };
};

export type BreadcrumbItem = {
  title: string;
  path?: string;
};

export type PageFrontmatterWithDownloads = Omit<
  PageFrontmatter,
  'parts' | 'downloads' | 'exports'
> & {
  parts?: Record<string, { frontmatter?: PageFrontmatter; mdast: GenericParent }>;
  downloads?: SiteAction[];
  exports?: SiteExport[];
};

export type PageLoader = {
  kind: SourceFileKind;
  location: string;
  sha256: string;
  slug: string;
  domain: string; // This is written in at render time in the site
  project: string | undefined; // This is written in at render time in the site
  frontmatter: PageFrontmatterWithDownloads;
  mdast: GenericParent;
  references: References;
  footer?: FooterLinks;
  // This may not be defined
  dependencies?: Dependency[];
};

export type CommonTemplateOptions = {
  favicon?: string;
  logo?: string;
  logo_dark?: string;
  logo_text?: string;
  logo_url?: string;
  logo_alt?: string;
  analytics_google?: string;
  analytics_plausible?: string;
  numbered_references?: boolean;
  folders?: boolean;
  style?: string;
  hide_authors?: boolean;
  hide_footer_links?: boolean;
  hide_toc?: boolean;
  hide_outline?: boolean;
  hide_breadcrumbs?: boolean;
  outline_maxdepth?: number;
  redirects?: string[];
  extensions?: string[];
};

import type { MinifiedOutput } from 'nbtx';
import { walkOutputs } from 'nbtx';
import type { SiteManifest } from 'myst-config';
import { selectAll } from 'unist-util-select';
import type { Image as ImageSpec, Link as LinkSpec } from 'myst-spec';
import type {
  BreadcrumbItem,
  FooterLinks,
  Heading,
  NavigationLink,
  PageLoader,
  ThemeExtensionRemote,
} from './types.js';
import type { GenericParent } from 'myst-common';
import { slugToUrl } from 'myst-common';

type Image = ImageSpec & { urlOptimized?: string };
type Link = LinkSpec & { static?: boolean };
type Output = { jupyter_data?: MinifiedOutput };

type ManifestProject = Required<SiteManifest>['projects'][0];
type ManifestProjectItem = ManifestProject['pages'][0];

export function getProject(
  config?: SiteManifest,
  projectSlug?: string,
): ManifestProject | undefined {
  if (!config) return undefined;
  if (!config.projects || config.projects.length === 0) return undefined;
  if (!projectSlug) return config.projects[0];
  const project = config.projects?.find((p) => p.slug === projectSlug) ?? config.projects[0];
  return project;
}

/**
 * Return a flat list of a project's TOC entries, in TOC order.
 * The first item is always the project index, with `level: 'index'`, followed by `project.pages`.
 * An entry's parent is the closest earlier entry with a lower `level`.
 * Entries without a `slug` are TOC titles with no page attached, e.g. a "Part" heading.
 * Returns `undefined` if the site has no project.
 */
export function getProjectHeadings(
  config: SiteManifest,
  projectSlug?: string,
  opts: { addGroups: boolean } = { addGroups: false },
): Heading[] | undefined {
  const project = getProject(config, projectSlug);
  if (!project) return undefined;
  const headings: Heading[] = [
    {
      title: project.title,
      short_title: project.short_title,
      slug: project.index,
      path: project.slug ? `/${project.slug}` : '/',
      level: 'index',
      enumerator: project.enumerator,
    },
    ...project.pages.map((p) => {
      if (!('slug' in p)) return p;
      const slug = slugToUrl(p.slug);
      return {
        ...p,
        path: projectSlug && project.slug ? `/${project.slug}/${slug}` : `/${slug}`,
      };
    }),
  ];
  if (opts.addGroups) {
    let lastTitle = project.short_title || project.title;
    return headings.map((heading) => {
      if (!heading.slug || heading.level === 'index') {
        lastTitle = heading.short_title || heading.title;
      }
      return { ...heading, group: lastTitle };
    });
  }
  return headings;
}

function getHeadingLink(currentSlug: string, headings?: Heading[]): NavigationLink | undefined {
  if (!headings) return undefined;
  const linkIndex = headings.findIndex(({ slug }) => !!slug && slug !== currentSlug);
  const link = headings[linkIndex];
  if (!link?.path) return undefined;
  return {
    title: link.title,
    short_title: link.short_title,
    url: link.path,
    group: link.group,
  };
}

export function getFooterLinks(
  config?: SiteManifest,
  projectSlug?: string,
  slug?: string,
): FooterLinks {
  if (!slug || !config) return {};
  const pages = getProjectHeadings(config, projectSlug, {
    addGroups: true,
  });
  const found = pages?.findIndex(({ slug: s }) => s === slug) ?? -1;
  if (found === -1) return {};
  const prev = getHeadingLink(slug, pages?.slice(0, found).reverse());
  const next = getHeadingLink(slug, pages?.slice(found + 1));
  const footer: FooterLinks = {
    navigation: { prev, next },
  };
  return footer;
}

/**
 * Build the breadcrumb trail for a page from the site manifest.
 * The trail starts with the project index and ends with the current page (current page has no `path` so it isn't linked).
 * Ancestors that are TOC titles with no page (e.g. a "Part" heading), also have no `path`, so they show as plain text.
 */
export function getBreadcrumbs(
  config?: SiteManifest,
  projectSlug?: string,
  slug?: string,
): BreadcrumbItem[] {
  if (!slug || !config) return [];
  const headings = getProjectHeadings(config, projectSlug) ?? [];
  const found = headings.findIndex((h) => h.slug === slug);
  if (found <= 0) return []; // unknown slug, or the project index itself
  const titleOf = (h: Heading) => h.short_title || h.title;
  const asItem = (h: Heading): BreadcrumbItem => ({
    title: titleOf(h),
    path: h.path,
  });
  // Walk back through the TOC. Each time the level drops (e.g., from 2 to 1), the entry is the next ancestor up.
  const trail: BreadcrumbItem[] = [];
  let level = headings[found].level as number;
  for (let i = found - 1; i > 0; i--) {
    const h = headings[i];
    if ((h.level as number) < level) {
      level = h.level as number;
      trail.unshift(asItem(h));
    }
  }
  trail.unshift(asItem(headings[0])); // headings[0] is always the project index
  trail.push({ title: titleOf(headings[found]) });
  return trail;
}

export type UpdateUrl = (url: string, props?: { includeBaseUrl?: boolean }) => string;

function updateMdastStaticLinksInplace(mdast: GenericParent, updateUrl: UpdateUrl) {
  // Fix all of the images to point to the CDN
  const images = selectAll('image', mdast) as Image[];
  images.forEach((node) => {
    node.url = updateUrl(node.url);
    if (node.urlOptimized) {
      node.urlOptimized = updateUrl(node.urlOptimized);
    }
  });
  const widgets = selectAll('anywidget', mdast) as any[];
  widgets.forEach((node) => {
    node.esm = updateUrl(node.esm);
    if (node.css) {
      node.css = updateUrl(node.css);
    }
  });
  const links = selectAll('link,linkBlock,card', mdast) as Link[];
  const staticLinks = links?.filter((node) => node.static);
  staticLinks.forEach((node) => {
    // These are static links to thinks like PDFs or other referenced files
    node.url = updateUrl(node.url);
  });
  const outputs = selectAll('output', mdast) as Output[];
  outputs.forEach((node) => {
    if (!node.jupyter_data) return;
    walkOutputs([node.jupyter_data], (obj) => {
      // The path will be defined from output of myst
      // Here we are re-assigning it to the current domain
      if (!obj.path) return;
      obj.path = updateUrl(obj.path);
    });
  });
}

export function updateSiteManifestStaticLinksInplace(
  data: SiteManifest,
  updateUrl: UpdateUrl,
): SiteManifest {
  data.actions?.forEach((action) => {
    if (!action.static) return;
    action.url = updateUrl(action.url, { includeBaseUrl: false });
  });
  // TODO: this needs to be based on the template.yml in the future
  // We have moved logo/logo_dark to options in v1.1.28
  data.options ??= {};
  if ((data as any).logo) {
    data.options.logo = (data as any).logo;
    delete (data as any).logo;
  }
  if ((data as any).logo_dark) {
    data.options.logo_dark = (data as any).logo_dark;
    delete (data as any).logo_dark;
  }
  if ((data as any).logoText) {
    data.options.logo_text = (data as any).logoText;
    delete (data as any).logoText;
  }
  if ((data as any).logo_text) {
    data.options.logo_text = (data as any).logo_text;
    delete (data as any).logo_text;
  }
  if ((data as any).twitter) {
    data.options.twitter = (data as any).twitter;
    delete (data as any).twitter;
  }
  if ((data as any).analytics_google) {
    data.options.analytics_google = (data as any).analytics_google;
    delete (data as any).analytics_google;
  }
  if ((data as any).analytics_plausible) {
    data.options.analytics_plausible = (data as any).analytics_plausible;
    delete (data as any).analytics_plausible;
  }
  if (data.options.logo) data.options.logo = updateUrl(data.options.logo);
  if (data.options.logo_dark) data.options.logo_dark = updateUrl(data.options.logo_dark);
  if (data.options.favicon) data.options.favicon = updateUrl(data.options.favicon);
  if (data.options.style) data.options.style = updateUrl(data.options.style);
  if (data.parts) {
    Object.values(data.parts).forEach(({ mdast }) => {
      updateMdastStaticLinksInplace(mdast, updateUrl);
    });
  }
  // Update the thumbnails to point at the CDN
  data.projects?.forEach((project) => {
    if (project.banner) project.banner = updateUrl(project.banner);
    if (project.bannerOptimized) project.bannerOptimized = updateUrl(project.bannerOptimized);
    if (project.thumbnail) project.thumbnail = updateUrl(project.thumbnail);
    if (project.thumbnailOptimized)
      project.thumbnailOptimized = updateUrl(project.thumbnailOptimized);
    if (project?.exports) {
      project.exports = project.exports.map((exp) => {
        if (!exp.url) return exp;
        return { ...exp, url: updateUrl(exp.url) };
      });
    }
    if (project?.downloads) {
      project.downloads = project.downloads.map((exp) => {
        if (!exp.url || !exp.static) return exp;
        return { ...exp, url: updateUrl(exp.url) };
      });
    }
    project.pages
      .filter((page): page is ManifestProjectItem => 'slug' in page)
      .forEach((page) => {
        if (page.thumbnail) page.thumbnail = updateUrl(page.thumbnail);
        if (page.thumbnailOptimized) page.thumbnailOptimized = updateUrl(page.thumbnailOptimized);
      });
    if (project.parts) {
      Object.values(project.parts).forEach(({ mdast }) => {
        updateMdastStaticLinksInplace(mdast, updateUrl);
      });
    }
  });
  return data;
}

export function updatePageStaticLinksInplace(data: PageLoader, updateUrl: UpdateUrl): PageLoader {
  if (data?.frontmatter?.thumbnail) {
    data.frontmatter.thumbnail = updateUrl(data.frontmatter.thumbnail);
  }
  if (data?.frontmatter?.thumbnailOptimized) {
    data.frontmatter.thumbnailOptimized = updateUrl(data.frontmatter.thumbnailOptimized);
  }
  if (data?.frontmatter?.banner) {
    data.frontmatter.banner = updateUrl(data.frontmatter.banner);
  }
  if (data?.frontmatter?.bannerOptimized) {
    data.frontmatter.bannerOptimized = updateUrl(data.frontmatter.bannerOptimized);
  }
  if (data?.frontmatter?.exports) {
    data.frontmatter.exports = data.frontmatter.exports.map((exp) => {
      if (!exp.url) return exp;
      return { ...exp, url: updateUrl(exp.url) };
    });
  }
  if (data?.frontmatter?.downloads) {
    data.frontmatter.downloads = data.frontmatter.downloads.map((exp) => {
      if (!exp.url || !exp.static) return exp;
      return { ...exp, url: updateUrl(exp.url) };
    });
  }
  const allMdastTrees = [data, ...Object.values(data.frontmatter?.parts ?? {})];
  allMdastTrees.forEach(({ mdast }) => {
    updateMdastStaticLinksInplace(mdast, updateUrl);
  });
  return data;
}
/**
 * @deprecated
 *
 * Flat sites are no longer supported on MyST theme
 */
export function isFlatSite(config?: SiteManifest): boolean {
  return config?.projects?.length === 1 && !config.projects[0].slug;
}

/**
 * Parse a URL pathname into path segments, handling trailing slashes.
 *
 * e.g. "/project/page/" → ["project", "page"]
 */
export function parsePathname(pathname: string): string[] {
  return pathname.replace(/^\/+|\/+$/g, '').split('/');
}

/**
 * Normalize an URL ending in / to a URL that does not.
 *
 * This ensures that we can append URL paths beginning with /.
 */
export function normalizeBaseURL(base: string): string {
  return base.replace(/\/+$/, '');
}

export type Redirect = {
  src: string;
  dst: string;
};

/**
 * Parse a redirect string of the form /foo -> /bar into a `/foo` `/bar` pair
 *
 * @param redirect redirect specificastion
 */
export function parseRedirect(redirect: string): Redirect | undefined {
  const [_, src, dst] = redirect.match(/^(\/\S+)\s*->\s*(\/\S+)$/) ?? [];
  if (!src || !dst) {
    return undefined;
  }
  return { src, dst };
}

/**
 * Parse an extension specification of the form "name@entry"
 * into a `{ name, entry }` pair.
 *
 * @param spec specification string
 */
export function parseExtensionSpec(spec: string): ThemeExtensionRemote | undefined {
  // Require <name> <optional-whitespace> @ <optional-whitespace> <name>
  // https://regexper.com/#%28%5B%5E%40%5Cs%5D%2B%29%5Cs*%40%5Cs*%28%5B%5E%40%5Cs%5D%2B%29
  const match = spec.match(/([^@\s]+)\s*@\s*([^@\s]+)/);
  if (!match) {
    return undefined;
  }
  let entry = match[2];
  // Allow remote to specify the exact entrypoint of mf-manifest.json, or
  // a JS file, but otherwise assume /mf-manifest.json
  if (!/\/(mf-manifest\.json|[^/]*\.js)$/.test(entry)) {
    const stem = entry.replace(/\/$/, '');
    entry = `${stem}/mf-manifest.json`;
  }

  return { name: match[1], entry, type: 'module' };
}

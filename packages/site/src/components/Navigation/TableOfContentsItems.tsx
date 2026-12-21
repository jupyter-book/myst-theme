import React, { useEffect } from 'react';
import classNames from 'classnames';
import * as Collapsible from '@radix-ui/react-collapsible';
import type { Heading } from '@myst-theme/common';
import {
  isExternalUrl,
  useBaseurl,
  useIsStaticBuild,
  useNavigationProvider,
  useNavOpen,
  useSiteManifest,
} from '@myst-theme/providers';
import { useLocation, useNavigation } from 'react-router';
import { ChevronRightIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/solid';

type NestedHeading = Heading & { id: string; children: NestedHeading[] };

function nestToc(toc: Heading[]): NestedHeading[] {
  const items: NestedHeading[] = [];
  const stack: (Omit<NestedHeading, 'level'> & { level: number })[] = [];

  toc.forEach((tocItem, id) => {
    const item = tocItem as NestedHeading;
    item.children = [];
    item.id = String(id);
    if (item.level === 'index') {
      while (stack.length) stack.pop();
      items.push(item);
      return;
    }
    while (stack.length && stack[stack.length - 1].level >= item.level) {
      stack.pop();
    }
    const top = stack[stack.length - 1];
    if (top) {
      top.children.push(item);
    } else {
      items.push(item);
    }
    stack.push(item as any);
  });
  return items;
}

function pathnameMatchesHeading(pathname: string, heading: Heading, baseurl?: string) {
  // Normalize `pathname` to be comparable to the unprefixed `heading.path`.
  //
  // During SSR in `myst build --html` static builds, `useLocation().pathname`
  // does not include the site's `baseurl`; on the client it does (Remix does
  // not strip the basename here).
  //
  // Also strip any trailing slash, since static builds end up with one and
  // `heading.path` needs to be without.
  let normed = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (baseurl && normed.startsWith(baseurl)) normed = normed.slice(baseurl.length);
  const headingPath = heading.path;
  if (normed && headingPath === `${normed}/index`) return true;
  return headingPath === normed;
}

function childrenOpen(headings: NestedHeading[], pathname: string, baseurl?: string): string[] {
  return headings
    .map((heading) => {
      if (pathnameMatchesHeading(pathname, heading, baseurl)) return [heading.id];
      const open = childrenOpen(heading.children, pathname, baseurl);
      if (open.length === 0) return [];
      return [heading.id, ...open];
    })
    .flat();
}

export const Toc = ({ headings }: { headings: Heading[] }) => {
  const nested = nestToc(headings);
  return (
    <div className="myst-toc w-full px-1 text-myst-text">
      {nested.map((item) => (
        <NestedToc heading={item} key={item.id} />
      ))}
    </div>
  );
};

function LinkItem({
  className,
  heading,
  onClick,
}: {
  className?: string;
  heading: NestedHeading;
  onClick?: () => void;
}) {
  const { Link } = useNavigationProvider();
  const { NavLink } = useNavigationProvider();
  const [, setOpen] = useNavOpen();
  // Render external URL
  const config = useSiteManifest();
  // In case the URL part of our "treat as internal" domain list
  const treatAsInternal = !isExternalUrl(heading.url, config?.options?.internal_domains);
  if (heading.url) {
    const target = heading.open_in_same_tab || treatAsInternal ? '_self' : '_blank';
    return (
      <Link
        title={`${heading.enumerator ? `${heading.enumerator} ` : ''}${heading.title}`}
        className={classNames(
          'myst-toc-heading block break-words focus:outline outline-myst-focus-outline outline-2 rounded',
          className,
        )}
        to={heading.url}
        onClick={() => {
          onClick?.();
          setOpen(false);
        }}
        target={target}
      >
        <span className="inline align-middle">
          {`${heading.enumerator ? `${heading.enumerator} ` : ''}${heading.title}`}
        </span>
        {!treatAsInternal && (
          <ArrowTopRightOnSquareIcon className="inline h-4 w-4 align-middle ml-[0.2rem]" />
        )}
      </Link>
    );
  }
  if (!heading.path) {
    return (
      <div
        title={`${heading.enumerator ? `${heading.enumerator} ` : ''}${heading.title}`}
        className={classNames('block break-words rounded', className)}
        onClick={() => {
          onClick?.();
        }}
      >
        {`${heading.enumerator ? `${heading.enumerator} ` : ''}${
          heading.short_title || heading.title
        }`}
      </div>
    );
  }
  return (
    <NavLink
      prefetch="intent"
      title={`${heading.enumerator ? `${heading.enumerator} ` : ''}${heading.title}`}
      className={classNames(
        'block break-words focus:outline outline-myst-focus-outline outline-2 rounded',
        className,
      )}
      to={heading.path}
      onClick={() => {
        onClick?.();
        setOpen(false);
      }}
    >
      {`${heading.enumerator ? `${heading.enumerator} ` : ''}${
        heading.short_title || heading.title
      }`}
    </NavLink>
  );
}

const NestedToc = ({ heading }: { heading: NestedHeading }) => {
  const { pathname } = useLocation();
  const baseurl = useBaseurl();
  const isStaticBuild = useIsStaticBuild();
  const startOpen = childrenOpen([heading], pathname, baseurl).includes(heading.id);
  const nav = useNavigation();
  const [open, setOpen] = React.useState(startOpen || !!heading.open);
  useEffect(() => {
    // On pathname update, derive open state
    // We don't need heading and baseurl in dependencies, since they're fixed
    if (nav.state !== 'idle') return;
    // Entries marked `open` keep the reader's expand/collapse choice across navigation
    const active = childrenOpen([heading], pathname, baseurl).includes(heading.id);
    setOpen((prev) => active || (!!heading.open && prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nav.state, pathname]);
  const exact = pathnameMatchesHeading(pathname, heading, baseurl);
  if (!heading.children || heading.children.length === 0) {
    return (
      <LinkItem
        className={classNames('myst-toc-item p-2 my-1 rounded-lg', {
          'myst-toc-item-exact bg-myst-active-bg': exact,
          'hover:bg-myst-surface': !exact,
          'font-bold': heading.level === 'index',
        })}
        heading={heading}
      />
    );
  }
  return (
    <Collapsible.Root className="w-full" open={open} onOpenChange={setOpen}>
      <div
        className={classNames(
          'myst-toc-item flex flex-row w-full gap-2 pl-2 my-1 text-left rounded-lg outline-none',
          {
            'myst-toc-item-exact bg-myst-active-bg': exact,
            'hover:bg-myst-surface': !exact,
          },
        )}
      >
        <LinkItem
          className={classNames('py-2 grow', {
            'font-semibold text-myst-accent-text': startOpen,
            'cursor-pointer': !heading.path,
          })}
          heading={heading}
          onClick={() => {
            if (heading.path) {
              // Clicking a header with its own page navigates away.
              // We don't want to animate before doing so, since after the reload there will be an animation anyway.
              // So, only perform the open for non-static build.
              if (!isStaticBuild) setOpen(true);
              return;
            }
            setOpen(!open);
          }}
        />
        <Collapsible.Trigger asChild>
          <button
            className="self-stretch flex items-center flex-none px-1 rounded-l-md group hover:bg-myst-surface focus-visible:outline outline-myst-focus-outline outline-2"
            aria-label="Open Folder"
          >
            <ChevronRightIcon
              className="transition-transform duration-300 group-data-[state=open]:rotate-90 text-myst-text-secondary"
              height="1.5rem"
              width="1.5rem"
            />
          </button>
        </Collapsible.Trigger>
      </div>
      <Collapsible.Content
        className="pl-3 pr-[2px] collapsible-content"
        style={isStaticBuild ? { animation: 'none' } : undefined}
      >
        {heading.children.map((item) => (
          <NestedToc heading={item} key={item.id} />
        ))}
      </Collapsible.Content>
    </Collapsible.Root>
  );
};

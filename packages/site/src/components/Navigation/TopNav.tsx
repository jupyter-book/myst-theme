import { Fragment } from 'react';
import classNames from 'classnames';
import { Menu, Transition } from '@headlessui/react';
import { ChevronDownIcon, Bars3Icon as MenuIcon } from '@heroicons/react/24/solid';
import type { SiteManifest, SiteNavItem } from 'myst-config';
import type { GenericParent } from 'myst-common';
import { MyST } from 'myst-to-react';
import { ThemeButton } from './ThemeButton.js';
import { Search } from './Search.js';
import {
  isExternalUrl,
  useNavigationProvider,
  useNavOpen,
  useSiteManifest,
} from '@myst-theme/providers';
import { LoadingBar } from './Loading.js';
import { HomeLink } from './HomeLink.js';
import { ActionMenu } from './ActionMenu.js';
import { ExternalOrInternalLink } from './Link.js';

export const DEFAULT_NAV_HEIGHT = 60;

export function NavItem({ item }: { item: SiteNavItem }) {
  const { NavLink } = useNavigationProvider();
  const config = useSiteManifest();
  if (!('children' in item)) {
    return (
      <div className="myst-top-nav-item relative inline-block mx-2 grow-0">
        <ExternalOrInternalLink
          nav
          to={item.url ?? ''}
          className={({ isActive }) =>
            classNames(
              'inline-flex items-center justify-center w-full mx-2 py-1 text-md font-medium text-myst-text hover:text-myst-active focus:outline-none focus-visible:ring-2 focus-visible:ring-myst-focus-ring focus-visible:ring-opacity-75',
              {
                'border-b border-myst-border-strong': isActive,
              },
            )
          }
        >
          {item.title}
        </ExternalOrInternalLink>
      </div>
    );
  }
  return (
    <Menu as="div" className="myst-top-nav-dropdown relative inline-block mx-2 grow-0">
      <div className="inline-block">
        <Menu.Button className="inline-flex items-center justify-center w-full py-1 mx-2 font-medium rounded-md text-md text-myst-text hover:text-myst-active focus:outline-none focus-visible:ring-2 focus-visible:ring-myst-focus-ring focus-visible:ring-opacity-75">
          <span>{item.title}</span>
          <ChevronDownIcon width="1.25rem" height="1.25rem" className="ml-2 -mr-1" />
        </Menu.Button>
      </div>
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="myst-top-nav-dropdown-items absolute w-48 py-1 mt-2 origin-top-left bg-myst-bg rounded-sm shadow-lg left-4 ring-1 ring-myst-border focus:outline-none">
          {item.children?.map((action) => {
            const url = action.url ?? '';
            return (
              <Menu.Item key={action.url}>
                {/* This is really ugly, BUT, the action needs to be defined HERE or the click away doesn't work for some reason */}
                {isExternalUrl(action.url, config?.options?.internal_domains) ? (
                  <a
                    href={url}
                    className="myst-top-nav-dropdown-item block px-4 py-2 text-sm text-myst-text hover:bg-myst-surface"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {action.title}
                  </a>
                ) : (
                  <NavLink
                    to={url}
                    className={({ isActive }) =>
                      classNames(
                        'myst-top-nav-dropdown-item block px-4 py-2 text-sm text-myst-text hover:bg-myst-surface',
                        {
                          'font-bold': isActive,
                        },
                      )
                    }
                  >
                    {action.title}
                  </NavLink>
                )}
              </Menu.Item>
            );
          })}
        </Menu.Items>
      </Transition>
    </Menu>
  );
}

export function NavItems({ nav }: { nav?: SiteManifest['nav'] }) {
  if (!nav) return null;
  return (
    <div className="flex-grow hidden text-md lg:block">
      {nav.map((item) => {
        return <NavItem key={'url' in item ? item.url : item.title} item={item} />;
      })}
    </div>
  );
}

export function TopNav({
  hideToc,
  hideSearch,
  navbarEnd,
}: {
  hideToc?: boolean;
  hideSearch?: boolean;
  navbarEnd?: GenericParent;
}) {
  const [open, setOpen] = useNavOpen();
  const config = useSiteManifest();
  const { title, nav, actions } = config ?? {};
  const { logo, logo_dark, logo_text, logo_url, logo_alt } = config?.options ?? {};
  // TODO: when the nav wraps to multiple lines the header grows past 60px, but
  //   there are downstream consumers of DEFAULT_NAV_HEIGHT and this will
  //   cause a mismatch if the navbar grows. Here we set it to `min-h` to let
  //   it grow, but we'll need to revisit downstream height consumers eventually.
  // The logo link, search button, light/dark button and menu button are at least
  // 44 by 44 pixels (h-11), so they are easy to click or tap (WCAG 2.5.5, Target
  // Size (Enhanced)). py-2 (8px above and below) makes the bar 60px tall.
  return (
    <div className="myst-top-nav myst-bg-translucent backdrop-blur shadow dark:shadow-2xl px-3 py-2 md:px-8 sticky w-full top-0 z-30 min-h-[60px]">
      <nav className="myst-top-nav-bar flex items-center justify-between flex-nowrap max-w-[1440px] mx-auto">
        <div className="flex flex-row xl:min-w-[19.5rem] mr-2 sm:mr-7 justify-start items-center shrink-0">
          {
            <div
              className={classNames('block', {
                'lg:hidden': nav && hideToc,
                'xl:hidden': !(nav && hideToc),
              })}
            >
              <button
                className="myst-top-nav-menu-button flex items-center justify-center border-myst-border-strong text-myst-text-secondary hover:text-myst-text w-11 h-11"
                onClick={() => {
                  setOpen(!open);
                }}
              >
                <MenuIcon width="1.5rem" height="1.5rem" />
                <span className="sr-only">Open Menu</span>
              </button>
            </div>
          }
          <HomeLink
            name={title}
            logo={logo}
            logoDark={logo_dark}
            logoText={logo_text}
            logoAlt={logo_alt}
            url={logo_url}
          />
        </div>
        <div className="flex items-center flex-grow w-auto">
          <NavItems nav={nav} />
          <div className="flex-grow block"></div>
          {/* Search bar */}
          {!hideSearch && <Search />}
          {/* Light/Dark theme button */}
          <ThemeButton className="w-11 h-11 ml-3" />
          {/* Custom part at end of navbar. It is `hidden` up until xl size since it will be in the sidebar drawer up to that point */}
          {navbarEnd && (
            <div className="article ui-links myst-navbar-end hidden xl:flex items-center ml-3 [&>*]:m-0">
              <MyST ast={navbarEnd} />
            </div>
          )}
          {/* Mobile pop-up for page actions */}
          <div className="block sm:hidden">
            <ActionMenu actions={actions} />
          </div>
          <div className="hidden sm:block">
            {actions?.map((action, index) => (
              <ExternalOrInternalLink
                key={action.url || index}
                className="inline-block px-4 py-2 mx-1 mt-0 leading-none border rounded text-md border-myst-border-strong text-myst-text hover:bg-myst-surface"
                to={action.url}
              >
                {action.title}
              </ExternalOrInternalLink>
            ))}
          </div>
        </div>
      </nav>
      <LoadingBar />
    </div>
  );
}

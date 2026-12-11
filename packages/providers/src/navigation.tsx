import React from 'react';

import { useBaseurl, withBaseurl } from './baseurl.js';

export type LinkProps = {
  to: string;
  prefetch?: 'intent' | 'render' | 'none';
  title?: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  suppressHydrationWarning?: boolean;
  target?: string;
};

export type NavLinkProps = Omit<LinkProps, 'className'> & {
  className?: string | ((opts: { isActive: boolean }) => string);
};

export type Link = (props: LinkProps) => React.JSX.Element;
export type NavLink = (props: NavLinkProps) => React.JSX.Element;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function BasicLink({ to, className, children, prefetch, ...props }: LinkProps) {
  return (
    <a href={to} className={className} {...props}>
      {children}
    </a>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function BasicNavLink({ to, className, children, prefetch, ...props }: NavLinkProps) {
  const staticClass = typeof className === 'function' ? className({ isActive: false }) : className;
  return (
    <a href={to} className={staticClass} {...props}>
      {children}
    </a>
  );
}

function basicNavigate(to: string) {
  const baseURL = useBaseurl();
  window.location.href = withBaseurl(to, baseURL);
}

type NavigationContextType = {
  Link?: Link;
  NavLink?: NavLink;
  navigate?: (to: string) => void;
};

const NavigationContext = React.createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({
  children,
  Link,
  NavLink,
  navigate,
}: {
  children: React.ReactNode;
  Link?: Link;
  NavLink?: NavLink;
  navigate?: (to: string) => void;
}) {
  return (
    <NavigationContext.Provider value={{ Link, NavLink, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigationProvider(): Required<NavigationContextType> {
  const context = React.useContext(NavigationContext);
  return {
    NavLink: BasicNavLink,
    Link: BasicLink,
    navigate: basicNavigate,
    ...context,
  };
}

/**
 * @deprecated use useNavigationProvider with destructuring
 */
export function useLinkProvider(): Link {
  const { Link } = useNavigationProvider();
  return Link;
}

/**
 * @deprecated use useNavigationProvider with destructuring
 */
export function useNavLinkProvider(): NavLink {
  const { NavLink } = useNavigationProvider();
  return NavLink;
}

/**
 * @deprecated use useNavigationProvider with destructuring
 */
export function useNavigateProvider(): (to: string) => void {
  const { navigate } = useNavigationProvider();
  return navigate;
}

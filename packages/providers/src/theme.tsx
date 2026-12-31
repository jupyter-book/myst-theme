import React from 'react';
import { type NodeRenderers } from './renderers.js';
import { Theme } from '@myst-theme/common';
import { NodeRenderersProvider } from './nodeRenderers.js';
import { NavigationProvider, Link, NavLink } from './navigation.js';
import { IsStaticBuildProvider } from './staticBuild.js';
import { TopSpacingProvider } from './topSpacing.js';

export { Theme };
export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && Object.values(Theme).includes(value as Theme);
}

type SetThemeType = (theme: Theme) => void;

type ThemeContextType = {
  theme: Theme | null;
  setTheme: SetThemeType;
};

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);
ThemeContext.displayName = 'ThemeContext';

export type ThemeProviderProps = {
  theme: Theme | null;
  setTheme: SetThemeType;
  children: React.ReactNode;
};
export type LegacyThemeProviderProps = ThemeProviderProps & {
  top?: number;
  staticBuild?: boolean;
  renderers?: NodeRenderers;
  Link?: Link;
  NavLink?: NavLink;
  navigate?: (to: string) => void;
};

export function ThemeProvider({ theme, setTheme }: ThemeProviderProps): React.ReactNode;
/**
 * @deprecated use IsStaticBuildProvider, NodeRenderersProvider, NavigationProvider, TopSpacingProvider for additional props
 */
export function ThemeProvider({
  theme,
  setTheme,
  top,
  staticBuild,
  children,
  renderers,
  Link,
  NavLink,
  navigate,
}: LegacyThemeProviderProps): React.ReactNode;

export function ThemeProvider({
  theme,
  setTheme,
  top,
  staticBuild,
  children,
  renderers,
  Link,
  NavLink,
  navigate,
}: LegacyThemeProviderProps): React.ReactNode {
  let inner = (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );

  if (renderers !== undefined) {
    inner = <NodeRenderersProvider renderers={renderers}>{inner}</NodeRenderersProvider>;
  }
  if (Link !== undefined || NavLink !== undefined || navigate !== undefined) {
    inner = (
      <NavigationProvider Link={Link} NavLink={NavLink} navigate={navigate}>
        {inner}
      </NavigationProvider>
    );
  }
  if (staticBuild !== undefined) {
    inner = <IsStaticBuildProvider isStaticBuild={staticBuild}>{inner}</IsStaticBuildProvider>;
  }
  if (top !== undefined) {
    inner = <TopSpacingProvider topSpacing={top}>{inner}</TopSpacingProvider>;
  }
  return inner;
}

export function useThemeSwitcher() {
  const context = React.useContext(ThemeContext);
  if (context === undefined) {
    const error = 'useThemeSwitcher should be used within a ThemeProvider';
    const throwError = () => {
      throw new Error(error);
    };
    // Just log an error if the theme is asked for
    console.error(error);
    return {
      theme: Theme.light,
      isLight: true,
      isDark: false,
      setTheme: throwError,
      nextTheme: throwError,
    };
  }
  const { theme, setTheme } = context;
  const isDark = theme === Theme.dark;
  const isLight = theme === Theme.light;
  const nextTheme = React.useCallback(() => {
    const next = theme === Theme.light ? Theme.dark : Theme.light;
    setTheme(next);
  }, [theme]);
  return { theme, isLight, isDark, setTheme, nextTheme };
}

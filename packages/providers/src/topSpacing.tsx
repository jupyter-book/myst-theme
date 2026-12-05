import React from "react";

const TopSpacingContext = React.createContext<number | undefined>(undefined);

export function TopSpacingProvider({
  children,
  topSpacing,
}: {
  children: React.ReactNode;
  topSpacing?: number;
}) {
  return (
    <TopSpacingContext.Provider value={topSpacing}>
      {children}
    </TopSpacingContext.Provider>
  );
}

// True for `myst build --html` static exports, where Link/NavLink force a
// hard document reload (see Document in @myst-theme/site) rather than a
// client-side transition.
export function useTopSpacingProvider(): number {
  return React.useContext(TopSpacingContext) ?? 0;
}

/**
 * @deprecated renamed to useTopSpacingProvider
 */
export function useThemeTop(): number {
  return useTopSpacingProvider();
}

import React from "react";

const IsStaticBuildContext = React.createContext<boolean | undefined>(undefined);

export function IsStaticBuildProvider({
  children,
  isStaticBuild,
}: {
  children: React.ReactNode;
  isStaticBuild?: boolean;
}) {
  return (
    <IsStaticBuildContext.Provider value={isStaticBuild}>
      {children}
    </IsStaticBuildContext.Provider>
  );
}

// True for `myst build --html` static exports, where Link/NavLink force a
// hard document reload (see Document in @myst-theme/site) rather than a
// client-side transition.
export function useIsStaticBuildProvider(): boolean {
  return !!React.useContext(IsStaticBuildContext);
}

/**
 * @deprecated use useIsStaticBuildProvider
 */
export function useIsStaticBuild(): boolean {
  return useIsStaticBuildProvider(); 
}

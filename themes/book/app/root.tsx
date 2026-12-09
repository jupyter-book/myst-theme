import type { Route } from "./+types/root";
import "~/styles/app.css";
import "thebe-core/dist/lib/thebe-core.css";
import { getConfig, getCDNUrl } from "~/utils/loaders.server";
import type {
  SiteLoader,
  ThemeExtensionConfig,
  ThemeRemote,
  ThemeExtensionsMetadata,
} from "@myst-theme/common";
import { normalizeBaseURL, parseExtensionSpec } from "@myst-theme/common";
import {
  responseNoSite,
  ContentReload,
  SkipTo,
  renderers as defaultRenderers,
  useTheme,
  BlockingThemeLoader,
  DEFAULT_NAV_HEIGHT,
  Analytics,
  Error404,
  ErrorUnhandled,
} from "@myst-theme/site";
import { createSearch as createMiniSearch } from "@myst-theme/search-minisearch";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  Link,
  NavLink,
  useNavigate,
  useRouteError,
  isRouteErrorResponse,
} from "react-router";
import {
  SearchFactoryProvider,
  mergeRenderers,
  ThemeProvider,
  BaseUrlProvider,
  SiteProvider,
  NodeRenderersProvider,
  NavigationProvider,
  IsStaticBuildProvider,
  TopSpacingProvider,
} from "@myst-theme/providers";
import type { NodeRenderers } from "@myst-theme/providers";
import type { ISearch, MystSearchIndex } from "@myst-theme/search";
import { SEARCH_ATTRIBUTES_ORDERED } from "@myst-theme/search";

import { JUPYTER_RENDERERS } from "@myst-theme/jupyter";
import { LANDING_PAGE_RENDERERS } from "@myst-theme/landing-pages";
import { ANY_RENDERERS } from "@myst-theme/anywidget";
import React, { useCallback, useMemo } from "react";
import type { ThemeExtension } from "@myst-theme/federation";

import {
  loadClientRemotes,
  expandLocalRemotes,
} from "@myst-theme/federation-browser";
import { getRemoteStyles } from "@myst-theme/federation-node";
import { useScrollToCellFragment } from "myst-to-react";
import classNames from "classnames";

let loadedMod;
if (import.meta.env.SSR) {
  loadedMod = await import("~/extensions");
} else {
  loadedMod = await import("~/extensionsClient");
}
const { getLoadedExtensions, getLoadedExtensionsMetadata } = loadedMod;

function ExtensionConfig({ metadata }: { metadata: ThemeExtensionsMetadata }) {
  return (
    <script id="myst-extension-config" type="application/json">
      {JSON.stringify(metadata)}
    </script>
  );
}

function ExtensionStyles({ metadata }: { metadata: ThemeExtensionsMetadata }) {
  const styles = metadata?.styles ?? [];
  // Remote CSS, in the server HTML: no unstyled flash before hydration.
  return (
    <>
      {styles.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
    </>
  );
}

export function links(): ReturnType<Route.LinksFunction> {
  return [
    {
      rel: "stylesheet",
      href: "https://cdn.jsdelivr.net/npm/jupyter-matplotlib@0.11.3/css/mpl_widget.css",
    },
    {
      rel: "stylesheet",
      href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.css",
    },
  ];
}

export async function loader(): Promise<SiteLoader> {
  const baseURL = normalizeBaseURL(process.env.BASE_URL ?? "");
  const config = await getConfig().catch(() => null);
  if (!config) throw responseNoSite();

  const data = {
    config,
    CONTENT_CDN_PORT: process.env.CONTENT_CDN_PORT ?? 3100,
    STATIC_BUILD: !!import.meta.env.VITE_BUILD_HTML,
    BASE_URL: baseURL,
  };
  return data;
}

function createSearch(index: MystSearchIndex): ISearch {
  const options = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fields: SEARCH_ATTRIBUTES_ORDERED as any as string[],
    storeFields: ["hierarchy", "content", "url", "type", "id", "position"],
    idField: "id",
    searchOptions: {
      fuzzy: 0.2,
      prefix: true,
    },
  };
  return createMiniSearch(index.records, options);
}

/*
 * Component that shows a "no CSS loaded" warning when a page
 * loads without the built-in MyST stylesheet. This can happen on static builds
 * when the BASE_URL doesn't match the deployment base URL.
 */
function NoCSSWarning() {
  const CLIENT_THEME_SOURCE = `
    (() => {
            // Test for has-styling variable set by the MyST stylesheet
            const node = document.currentScript.parentNode;
            const hasCSS = window.getComputedStyle(node).getPropertyValue("--has-styling");
            if (hasCSS === ""){
                    node.showModal();
            }

    })()
`;
  return (
    <>
      <dialog
        id="myst-no-css"
        // Use inline styles to ensure styling without stylesheets
        style={{
          position: "fixed",
          left: "0px",
          top: "0px",
          width: "100%",
          height: "100vh",
          fontSize: "4rem",
          padding: "1rem",
          color: "black",
          background: "white",
        }}
        // Opening the modal sets an open attribute, so we need to disable the warning
        suppressHydrationWarning
      >
        <strong>Site not loading correctly?</strong>
        <p>
          This may be due to an incorrect <code>BASE_URL</code> configuration.
          See{" "}
          <a href="https://mystmd.org/guide/deployment#deploy-base-url">
            the MyST Documentation
          </a>{" "}
          for reference.
        </p>
        <script dangerouslySetInnerHTML={{ __html: CLIENT_THEME_SOURCE }} />
      </dialog>
    </>
  );
}

export default function App() {
  const { config, CONTENT_CDN_PORT, STATIC_BUILD, BASE_URL } =
    useLoaderData<SiteLoader>();

  const searchFactory = useCallback(
    (index: MystSearchIndex) => createSearch(index),
    [],
  );
  const [theme, setTheme] = useTheme({
    useLocalStorage: true,
  });

  const navigate = useNavigate();
  useScrollToCellFragment();
  //TODO:buildcontext-static
  const links = STATIC_BUILD
    ? {
        Link: (props: any) => <Link {...{ ...props, reloadDocument: true }} />,
        NavLink: (props: any) => (
          <NavLink {...{ ...props, reloadDocument: true }} />
        ),
      }
    : {
        Link: Link as any,
        NavLink: NavLink as any,
        navigate,
      }; // Inject blocking element to set proper pre-hydration state

  // Extensions are loaded in the entrypoints
  // Server-side, the entrypoint is evaluated on handling the request
  // Client-side, the entrypoint is evaluated by <Scripts>
  // This requires that we define <ExtensionConfig> BEFORE <Scripts/>
  const extensions = getLoadedExtensions();
  const extensionsMetadata = getLoadedExtensionsMetadata();
  const renderers = useMemo(
    () =>
      mergeRenderers([
        defaultRenderers,
        JUPYTER_RENDERERS,
        LANDING_PAGE_RENDERERS,
        ANY_RENDERERS,
        ...extensions.map((m) => m.v1?.renderers),
      ]),
    [],
  );

  return (
    <html
      lang="en"
      className={classNames(theme)}
      style={{ scrollPadding: DEFAULT_NAV_HEIGHT }}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
        <Analytics
          analytics_google={config?.options?.analytics_google}
          analytics_plausible={config?.options?.analytics_plausible}
        />
        <ExtensionStyles metadata={extensionsMetadata} />
        <ExtensionConfig metadata={extensionsMetadata} />
        <link rel="icon" href={`${BASE_URL || ""}/favicon.ico`} />
        <link rel="stylesheet" href={`${BASE_URL || ""}/myst-theme.css`} />
        <BlockingThemeLoader useLocalStorage={true} />
        {STATIC_BUILD ? undefined : <ContentReload port={CONTENT_CDN_PORT} />}
      </head>
      <body className="m-0 bg-myst-bg">
        <SkipTo
          targets={[
            {
              id: "skip-to-frontmatter",
              title: "Skip to article frontmatter",
            },
            {
              id: "skip-to-article",
              title: "Skip to article content",
            },
          ]}
        />
        <NoCSSWarning />
        <BaseUrlProvider baseurl={BASE_URL}>
          <SiteProvider config={config}>
            <SearchFactoryProvider factory={searchFactory}>
              <IsStaticBuildProvider isStaticBuild={STATIC_BUILD}>
                <NavigationProvider {...links}>
                  <TopSpacingProvider topSpacing={DEFAULT_NAV_HEIGHT}>
                    <ThemeProvider theme={theme} setTheme={setTheme}>
                      <NodeRenderersProvider renderers={renderers}>
                        <Outlet />
                      </NodeRenderersProvider>
                    </ThemeProvider>
                  </TopSpacingProvider>
                </NavigationProvider>
              </IsStaticBuildProvider>
            </SearchFactoryProvider>
          </SiteProvider>
        </BaseUrlProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
export function ErrorBoundary() {
  const error = useRouteError();
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {isRouteErrorResponse(error) ? (
          <Error404 />
        ) : (
          <ErrorUnhandled error={error as any} />
        )}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

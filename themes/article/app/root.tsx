import type { LinksFunction, LoaderFunction } from 'react-router';
import '~/styles/app.css';
import 'thebe-core/dist/lib/thebe-core.css';
import { getConfig } from '~/utils/loaders.server';
import { type SiteLoader } from '@myst-theme/common';
import { normalizeBaseURL } from '@myst-theme/common';
import {
  responseNoSite,
  ContentReload,
  SkipTo,
  useTheme,
  renderers as defaultRenderers,
  Analytics,
  BlockingThemeLoader,
  DEFAULT_NAV_HEIGHT,
  Error404,
  ErrorUnhandled,
} from '@myst-theme/site';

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
} from 'react-router';
import type { NodeRenderers } from '@myst-theme/providers';
import {
  mergeRenderers,
  ThemeProvider,
  BaseUrlProvider,
  SiteProvider,
  NodeRenderersProvider,
  NavigationProvider,
  IsStaticBuildProvider,
  TopSpacingProvider,
} from '@myst-theme/providers';
import { JUPYTER_RENDERERS } from '@myst-theme/jupyter';
import { ANY_RENDERERS } from '@myst-theme/anywidget';
import { useCallback } from 'react';
import { useScrollToCellFragment } from 'myst-to-react';
import classNames from 'classnames';

const RENDERERS: NodeRenderers = mergeRenderers([
  defaultRenderers,
  JUPYTER_RENDERERS,
  ANY_RENDERERS,
]);

export const links: LinksFunction = () => {
  return [
    {
      rel: 'stylesheet',
      href: 'https://cdn.jsdelivr.net/npm/jupyter-matplotlib@0.11.3/css/mpl_widget.css',
    },
    {
      rel: 'stylesheet',
      href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.css',
    },
  ];
};

export const loader: LoaderFunction = async ({}): Promise<SiteLoader> => {
  const baseURL = normalizeBaseURL(process.env.BASE_URL ?? '');
  const config = await getConfig().catch(() => null);
  if (!config) throw responseNoSite();
  const data = {
    config,
    CONTENT_CDN_PORT: process.env.CONTENT_CDN_PORT ?? 3100,
    STATIC_BUILD: !!import.meta.env.VITE_BUILD_HTML,
    BASE_URL: baseURL,
  };
  return data;
};

export default function App() {
  const { config, CONTENT_CDN_PORT, STATIC_BUILD, BASE_URL } = useLoaderData<SiteLoader>();
  const [theme, setTheme] = useTheme({
    useLocalStorage: true,
  });

  const navigate = useNavigate();
  useScrollToCellFragment();
  //TODO:buildcontext-static
  const links = STATIC_BUILD
    ? {
        Link: (props: any) => <Link {...{ ...props, reloadDocument: true }} />,
        NavLink: (props: any) => <NavLink {...{ ...props, reloadDocument: true }} />,
      }
    : {
        Link: Link as any,
        NavLink: NavLink as any,
        navigate,
      }; // Inject blocking element to set proper pre-hydration state

  const OutletWithDefaultRenderers = useCallback(() => {
    return (
      <NodeRenderersProvider renderers={RENDERERS}>
        <Outlet />
      </NodeRenderersProvider>
    );
  }, []);

  return (
    <html lang="en" className={classNames(theme)} style={{ scrollPadding: DEFAULT_NAV_HEIGHT }}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
        <Analytics
          analytics_google={config?.options?.analytics_google}
          analytics_plausible={config?.options?.analytics_plausible}
        />
        <link rel="icon" href={`${BASE_URL || ''}/favicon.ico`} />
        <link rel="stylesheet" href={`${BASE_URL || ''}/myst-theme.css`} />
        <BlockingThemeLoader useLocalStorage={true} />
        {STATIC_BUILD ? undefined : <ContentReload port={CONTENT_CDN_PORT} />}
      </head>
      <body className="m-0 bg-myst-bg">
        <SkipTo
          targets={[
            {
              id: 'skip-to-article',
              title: 'Skip to article content',
            },
          ]}
        />
        <BaseUrlProvider baseurl={BASE_URL}>
          <SiteProvider config={config}>
            <IsStaticBuildProvider isStaticBuild={STATIC_BUILD}>
              <NavigationProvider {...links}>
                <TopSpacingProvider topSpacing={0}>
                  <ThemeProvider theme={theme} setTheme={setTheme}>
                    <OutletWithDefaultRenderers />
                  </ThemeProvider>
                </TopSpacingProvider>
              </NavigationProvider>
            </IsStaticBuildProvider>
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
        {isRouteErrorResponse(error) ? <Error404 /> : <ErrorUnhandled error={error as any} />}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

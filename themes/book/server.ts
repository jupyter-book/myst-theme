import { createRequestHandler } from '@react-router/express';
import compression from 'compression';
import express from 'express';
import morgan from 'morgan';
import getPort from 'get-port';
import { normalizeBaseURL } from '@myst-theme/common';
import { rewriteAssets } from '@myst-theme/prerender';
import type { Request, Response } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

import { createHash } from 'node:crypto';
import * as fsp from 'node:fs/promises';
import * as path from 'node:path';
// Test for old mystmd builds that set MODE==="static"
if (process.env.MODE === 'static') {
  console.error(
    `Your version of mystmd (or jupyter-book) does not support this version of the MyST theme. 

To resolve this error, either:

- Upgrade mystmd/jupyter-book.
- Specify an older version of this theme in your myst.yml.

The newest supported theme for your document engine version is '1.4.1'. 
Set the following configuration in your myst.yml to use this version:

site:
  template: https://github.com/jupyter-book/myst-theme/releases/download/myst-to-react%401.4.1/book-theme.zip
`,
  );
  process.exit(1);
}

const IS_PRODUCTION = (process.env.NODE_ENV ?? 'production') === 'production';
const HOST = process.env.HOST || 'localhost';
const PORT =
  process.env.PORT !== undefined
    ? Number.parseInt(process.env.PORT)
    : await getPort({ port: getPort.makeRange(3000, 3100) });
const CONTENT_CDN_PORT = process.env.CONTENT_CDN_PORT ?? '3100';
const CONTENT_CDN = normalizeBaseURL(
  process.env.CONTENT_CDN ?? `http://localhost:${CONTENT_CDN_PORT}`,
);

const viteDevServer = IS_PRODUCTION
  ? undefined
  : await import('vite').then((vite) =>
      vite.createServer({
        server: { middlewareMode: true },
      }),
    );

type ServerBuild = Awaited<typeof import('virtual:react-router/server-build')>;
let serverBuild: ServerBuild = viteDevServer
  ? ((await viteDevServer.ssrLoadModule('virtual:react-router/server-build')) as any)
  : await import('virtual:react-router/server-build');

// Use manifest rewriting to handle new base URLs
const baseUrl = `${normalizeBaseURL(process.env.BASE_URL ?? '')}/`;
if (IS_PRODUCTION && baseUrl !== '/') {
  const outPath = path.join(path.dirname(import.meta.dirname), 'client');
  // Ensure we have a proper base URL ending with /
  const assets = await rewriteAssets(serverBuild, outPath, baseUrl);
  serverBuild = {
    ...serverBuild,
    basename: baseUrl,
    publicPath: baseUrl,
    assets,
  };
}
const baseName = serverBuild.basename ?? '/';
const reactRouterHandler = createRequestHandler({
  build: serverBuild,
});

const proxyMiddleware = createProxyMiddleware<Request, Response>({
  target: CONTENT_CDN,
  changeOrigin: true,
});

const app = express();
app.use(compression());
app.use(`${baseName}_public`, proxyMiddleware);
app.use(morgan('tiny'));
if (viteDevServer) {
  app.use(viteDevServer.middlewares);
} else {
  // Prod builds put us under e.g. <root><base>/server/index.js
  const CLIENT_PATH = path.join(path.dirname(import.meta.dirname), 'client');
  // Serve client assets from <root>/<base>/client
  app.use(baseName, express.static(CLIENT_PATH, { immutable: true, maxAge: '1y' }));
}
app.use(reactRouterHandler);

app.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});

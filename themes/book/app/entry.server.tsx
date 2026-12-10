import { PassThrough } from 'node:stream';

import type { EntryContext, RouterContextProvider } from 'react-router';
import { createReadableStreamFromReadable } from '@react-router/node';
import { ServerRouter } from 'react-router';
import { isbot } from 'isbot';
import type { RenderToPipeableStreamOptions } from 'react-dom/server';
import { renderToPipeableStream } from 'react-dom/server';
import { loadExtensions } from './extensions.js';

import { getRemoteStyles, createPlugins } from '@myst-theme/federation-node';
import {
  loadExtensions as loadFederatedExtensions,
  resolveExtensionSources,
  loadExtensionsOnce,
} from '@myst-theme/federation-shared';

import type { ThemeExtension } from '@myst-theme/federation';
import type { ThemeExtensionsMetadata, ThemeExtensionSource } from '@myst-theme/common';

import { normalizeBaseURL, parseExtensionSpec } from '@myst-theme/common';
import { getConfig, getCDNUrl } from '~/utils/loaders.server';

const BASE_URL = normalizeBaseURL(process.env.BASE_URL ?? '');

export const streamTimeout = 5_000;
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

/**
 * Resolve a public-relative entrypoint against the host
 *
 * @param entry - entrypoint definition
 */
function resolveHostEntry(entry: string) {
  if (entry.startsWith('/')) {
    return getCDNUrl(entry.slice(1));
  } else {
    return entry;
  }
}

/**
 * Resolve a public-relative entrypoint against the client
 *
 * @param entry - entrypoint definition
 */

function resolveClientEntry(entry: string) {
  if (entry.startsWith('/')) {
    return `${BASE_URL}/_public${entry}`;
  } else {
    return entry;
  }
}

/**
 * Load metadata for the federated extension modules of the current site
 *
 * @returns a promise that resolves to the extension metadata
 */
async function loadExtensionMetadata(): Promise<ThemeExtensionsMetadata> {
  const config = await getConfig().catch(() => null);
  if (!config) throw new Error("Couldn't load site config");

  const sources = (config.options?.extensions ?? [])
    .map(parseExtensionSpec)
    .filter(Boolean) as ThemeExtensionSource[];
  const styles = await getRemoteStyles(sources, resolveClientEntry, resolveHostEntry);
  return {
    sources,
    styles,
    base: BASE_URL,
  };
}

/**
 * Load extensions for the given extension metadata
 *
 * @param metadata - extension metadata
 * @returns the loaded federated extension modules
 */
async function loadExtensions(metadata: ThemeExtensionsMetadata) {
  const remotes = resolveExtensionSources(metadata.sources, resolveHostEntry);
  return await loadFederatedExtensions('book-theme', remotes, createPlugins());
}

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
  loadContext: RouterContextProvider,
) {
  // https://httpwg.org/specs/rfc9110.html#HEAD
  if (request.method.toUpperCase() === 'HEAD') {
    return new Response(null, {
      status: responseStatusCode,
      headers: responseHeaders,
    });
  }
  // Ensure that the extensions are loaded
  const ensureExtensionsLoaded = loadExtensionsOnce(async () => {
    const metadata = await loadExtensionMetadata();
    const extensions = await loadExtensions(metadata);
    return { metadata, extensions };
  });
  return ensureExtensionsLoaded.then(() => {
    return new Promise((resolve, reject) => {
      let shellRendered = false;
      let userAgent = request.headers.get('user-agent');

      const isSpaLike = routerContext.isSpaMode || import.meta.env.VITE_BUILD_HTML;
      // Ensure requests from bots and SPA Mode renders wait for all content to load before responding
      // https://react.dev/reference/react-dom/server/renderToPipeableStream#waiting-for-all-content-to-load-for-crawlers-and-static-generation
      let readyOption: keyof RenderToPipeableStreamOptions =
        (userAgent && isbot(userAgent)) || isSpaLike ? 'onAllReady' : 'onShellReady';

      // Abort the rendering stream after the `streamTimeout` so it has time to
      // flush down the rejected boundaries
      let timeoutId: ReturnType<typeof setTimeout> | undefined = setTimeout(
        () => abort(),
        streamTimeout + 1000,
      );

      const { pipe, abort } = renderToPipeableStream(
        <ServerRouter context={routerContext} url={request.url} />,
        {
          [readyOption]() {
            shellRendered = true;
            const body = new PassThrough({
              final(callback) {
                // Clear the timeout to prevent retaining the closure and memory leak
                clearTimeout(timeoutId);
                timeoutId = undefined;
                callback();
              },
            });
            const stream = createReadableStreamFromReadable(body);

            responseHeaders.set('Content-Type', 'text/html');

            pipe(body);

            resolve(
              new Response(stream, {
                headers: responseHeaders,
                status: responseStatusCode,
              }),
            );
          },
          onShellError(error: unknown) {
            console.log('shell err', error);
            reject(error);
          },
          onError(error: unknown) {
            responseStatusCode = 500;
            // Log streaming rendering errors from inside the shell.  Don't log
            // errors encountered during initial shell rendering since they'll
            // reject and get logged in handleDocumentRequest.
            if (shellRendered) {
              console.error(error);
            }
          },
          // To avoid react-router flushing this early, we set the chunk size
          // to undefined so that it waits until we flush the stream ourselves.
          // This ensures that we don't set a suspense fallback prematurely.
          ...(isSpaLike ? { progressiveChunkSize: Infinity } : {}),
        },
      );
    });
  });
}

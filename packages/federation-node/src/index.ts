/**
 * Server-side tooling for loading federated modules in MyST theme
 *
 * Initial implementation built from examples given by @gioboa on GitHub — thanks!
 *
 * Copyright 2026 Giorgio Boa
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */
import { createRequire } from 'node:module';
import ssrEntryLoader from '@module-federation/vite/ssrEntryLoader';
import { SHARED_PACKAGES } from '@myst-theme/federation';
import type { IEntryResolver } from '@myst-theme/federation-shared';

import type { ThemeExtensionSource } from '@myst-theme/common';
import type { UserOptions } from '@module-federation/runtime-core';

const require = createRequire(import.meta.url);

/**
 * Try to resolve shared modules from the host runtime. If the found,
 * these modules will be used rather than loaded from other remotes.
 *
 * @param specifiers - package specifiers e.g. `"react"` that should resolve to importable libraries
 */
function resolveSharedFromHost(specifiers: string[]): Record<string, string> {
  const resolved: Record<string, string> = {};
  for (const specifier of specifiers) {
    try {
      // Find the on-disk path to the module,
      // e.g. `require.resolve("react")` → `"/foo/bar/react.js"`
      resolved[specifier] = require.resolve(specifier);
    } catch {
      // Not installed on the server: the loader leaves the specifier untouched.
    }
  }
  return resolved;
}

/**
 * Use Vite's SSR entry loader to rewrite entrypoints to the SSR entry
 * on the server side during SSR. Shared modules are replaced by the host's
 * own copies, including React.
 */
function createSSREntryLoader() {
  return ssrEntryLoader({
    resolvedShared: resolveSharedFromHost([
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      '@module-federation/runtime',
      '@module-federation/sdk',
      ...SHARED_PACKAGES,
    ]),
  });
}

// URL requires an origin to contruct a valid URL, but
// remotes defined relative to this site's origin do not have one —
// The origin is not known at build time.
// We therefore construct a bogus origin that can be found later.
const PLACEHOLDER_PROTOCOL = 'myst-placeholder:';
const PLACEHOLDER_ORIGIN = `${PLACEHOLDER_PROTOCOL}//not-a-host.com`;

/**
 * Extract either the exact href (for external remotes) or the pathname (for same-origin remotes with a placeholder origin)
 */
function hrefOrPathname(url: URL): string {
  return url.protocol === PLACEHOLDER_PROTOCOL ? url.pathname : url.href;
}

type Manifest = {
  exposes?: { assets?: { css?: { sync?: string[]; async?: string[] } } }[];
};

/**
 * The server generates <link> nodes, but does not fetch them. We must generate the proper
 * URL that will resolve on the client. Each MyST theme federated module is required to publish
 * the manifest alongside the entrypoint so that style URLs may be resolved.
 *
 * @params remotes - remotes definition
 * @param clientResolver - resolver for client (browser) entrypoints
 * @param hostResolver - resolver for host (Node) entrypoints
 * @returns an array of browser-oriented CSS link hrefs.
 *
 **/
export async function getRemoteStyles(
  sources: ThemeExtensionSource[],
  clientResolver: IEntryResolver,
  hostResolver: IEntryResolver,
): Promise<string[]> {
  const hrefOrPathnames = await Promise.all(
    sources.map(async (remote) => {
      // Client assets are loaded against the remote.entry, but the manifest is needed at
      // Browser-time entrypoint URL (with possible placeholder origin)
      const publicEntry = new URL(clientResolver(remote.entry), PLACEHOLDER_ORIGIN);

      // Fetchable entry (at SSR time) with a valid origin
      const cdnEntry = hostResolver(remote.entry);
      const manifestURL = new URL('mf-manifest.json', cdnEntry);

      try {
        const response = await fetch(manifestURL);
        if (!response.ok) return [];
        const manifest = (await response.json()) as Manifest;
        return (manifest.exposes ?? []).flatMap((expose) =>
          [...(expose.assets?.css?.sync ?? []), ...(expose.assets?.css?.async ?? [])].map((file) =>
            hrefOrPathname(new URL(file, publicEntry)),
          ),
        );
      } catch {
        console.error(`Unable to load manifest for ${remote.name}: ${manifestURL}`);
        return [];
      }
    }),
  );
  return [...new Set(hrefOrPathnames.flat())];
}

/**
 * Create Module Federation plugins for Node loading of federated extensions
 */
export function createPlugins(): UserOptions['plugins'] {
  return [createSSREntryLoader() as any];
}

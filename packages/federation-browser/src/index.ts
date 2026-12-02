/**
 * Client-side tooling for loading federated modules in MyST theme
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
import { createInstance as createMFInstance } from '@module-federation/runtime';
import { HOST_RUNTIME_SHARED } from '@myst-theme/federation';
import type { ThemeRemote, ThemeExtensionConfig } from '@myst-theme/common';

type RemoteResolver = (entry: string) => { hostEntry: string; entry: string } | undefined;

/**
 * Remotes may be defined relative to the host. To avoid fetching against a route, we directly use the CDN url for SSR.
 * But we want to provide the client with /_public` URLs, so this function is only run on the SSR host.
 *
 * @param remotes Array of remote instances
 * @param opts Options to control expansion of the remotes
 */
export function expandLocalRemotes(
  remotes: ThemeExtensionConfig[],
  opts?: { resolver?: RemoteResolver },
): ThemeRemote[] {
  return remotes.map((remote) => {
    const name = remote.name;
    // Allow remote to specify the exact entrypoint of mf-manifest.json, or
    // a JS file, but otherwise assume /mf-manifest.json
    let entry = remote.entry;
    if (!/\/(mf-manifest\.json|[^/]*\.js)$/.test(entry)) {
      const stem = entry.replace(/\/$/, '');
      entry = `${stem}/mf-manifest.json`;
    }

    const resolved = opts?.resolver?.(entry);
    return {
      name,
      entry,
      hostEntry: entry,
      // Allow resolver to clobber defaults
      ...resolved,
      type: 'module',
    };
  });
}

type AssetFilter = (asset: string) => boolean;
const notCSSAsset = (asset: string) => !asset.endsWith('.css');
const decorateWithCSSFilter =
  (filter?: AssetFilter): AssetFilter =>
  (asset: string) =>
    (filter?.(asset) ?? true) && notCSSAsset(asset);

/**
 * We do not want to rely on MF's default preloading of CSS, because it compares href attributes of
 * existing `<link>` nodes in the DOM to determine whether the client already has the necessary link.
 * At SSR time, we cannot create an href, only a pathname, so <link href=/foo.css /> is not recognised
 * by the MF preload duplicate detection, and we end up with two CSS outputs
 */
function createCSSPreloadFilter() {
  return {
    name: 'disable-css-preload',
    beforePreloadRemote(args: any) {
      args.preloadOps.forEach((op: any) => {
        op.filter = decorateWithCSSFilter(op.filter);
      });
      return args;
    },
  };
}

/**
 * Load remotes using an regular client Module Federation instance.
 * CSS is not loaded, and should be explicitly handled by the application.
 *
 * @param name name of the application
 * @param remotes remotes definitions
 */

export async function loadClientRemotes<T>(name: string, remotes: ThemeRemote[]): Promise<T[]> {
  const instance = createMFInstance({
    name,
    remotes: remotes,
    shared: HOST_RUNTIME_SHARED,
    plugins: [createCSSPreloadFilter() as any],
  });
  return Promise.all(
    remotes.map(async (remote) => {
      const module = await instance.loadRemote<T>(remote.name);
      if (!module) throw new Error(`Remote module "${remote.name}" could not be loaded`);
      return module;
    }),
  );
}

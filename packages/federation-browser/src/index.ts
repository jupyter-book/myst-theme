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
import type { UserOptions } from '@module-federation/runtime-core';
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
 * Create Module Federation plugins for browser loading of federated extensions
 */
export function createPlugins(): UserOptions['plugins'] {
  return [createCSSPreloadFilter() as any];
}

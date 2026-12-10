import { startTransition, StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { HydratedRouter } from 'react-router/dom';
import {
  loadExtensionsOnce,
  resolveExtensionSources,
  loadExtensions as loadFederatedExtensions,
} from '@myst-theme/federation-shared';
import { createPlugins } from '@myst-theme/federation-browser';
import type { ThemeExtensionsMetadata } from '@myst-theme/common';

/**
 * Resolve a source entry into a client-side entrypoint.
 *
 * This function only modifies entrypoints that are defined relative to the site
 * using the `/` public placeholder
 *
 * @param entry - federated module entrypoint
 * @param baseURL - the baseURL of the built site
 * @returns the resolved entrypoint
 */
function resolveClientEntry(entry: string, baseURL: string): string {
  if (entry.startsWith('/')) {
    return `${baseURL}/_public${entry}`;
  } else {
    return entry;
  }
}

/**
 * Load extensions described by a set of metadata
 *
 * @param metadata - the metadata (entrypoints, etc) of the loadable extensions
 * @returns the loaded federated modules
 */
async function loadExtensions(metadata: ThemeExtensionsMetadata) {
  const remotes = resolveExtensionSources(metadata.sources, (entry) =>
    resolveClientEntry(entry, metadata.base),
  );
  return await loadFederatedExtensions('book-theme', remotes, createPlugins());
}

/**
 * Load the extension metadata produced by the server and embedded in the SSR output
 *
 * @param extensionConfigNode - the HTML script node containing JSON serialised extension metadata
 */
function loadExtensionsMetadata(extensionConfigNode: HTMLScriptElement) {
  // Load federated extensions
  return JSON.parse(extensionConfigNode.text) as any as ThemeExtensionsMetadata;
}
startTransition(async () => {
  const extensionConfigNode = document.querySelector(
    '#myst-extension-config',
  ) as HTMLScriptElement | null;

  // If we have extension config in the page, wait for the extensions to load
  if (extensionConfigNode !== null) {
    await loadExtensionsOnce(async () => {
      const metadata = loadExtensionsMetadata(extensionConfigNode);
      const extensions = await loadExtensions(metadata);
      return { metadata, extensions };
    });
  }

  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>,
  );
});

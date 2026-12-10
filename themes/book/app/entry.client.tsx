import { startTransition, StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { HydratedRouter } from 'react-router/dom';
import { loadExtensions, loadExtensionsOnce } from '@myst-theme/federation-shared';
import type { ThemeExtensionsMetadata } from '@myst-theme/common';
function resolveClientEntry(entry: string, baseURL: string): string {
  if (entry.startsWith('/')) {
    return `${baseURL}/_public${entry}`;
  } else {
    return entry;
  }
}
async function loadExtensions(metadata: ThemeExtensionsMetadata) {
  const remotes = resolveExtensionSources(metadata.sources, (entry) =>
    resolveClientEntry(entry, metadata.base),
  );
  return await loadFederatedExtensions('book-theme', remotes, createPlugins());
}
function loadExtensionsMetadata(extensionConfigNode: HTMLScriptElement) {
  // Load federated extensions
  return JSON.parse(extensionConfigNode.text) as any as ThemeExtensionsMetadata;
}
startTransition(async () => {
  const extensionConfigNode = document.querySelector('#myst-extension-config');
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

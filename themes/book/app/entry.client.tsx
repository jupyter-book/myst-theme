import { startTransition, StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { HydratedRouter } from 'react-router/dom';
import { loadExtensions } from './extensionsClient.js';
import type { ThemeExtensionsMetadata } from '@myst-theme/common';

startTransition(async () => {
  // Load federated extensions
  const extensionConfigNode = document.querySelector('#myst-extension-config');
  if (extensionConfigNode !== null) {
    const extensionInfo = JSON.parse(extensionConfigNode.text) as any as ThemeExtensionsMetadata;
    await loadExtensions(extensionInfo);
  }

  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>,
  );
});

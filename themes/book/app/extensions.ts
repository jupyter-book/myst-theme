import { getRemoteStyles, createPlugins } from '@myst-theme/federation-node';
import {
  loadExtensions as loadFederatedExtensions,
  resolveExtensionSources,
} from '@myst-theme/federation-shared';

import type { ThemeExtension } from '@myst-theme/federation';
import type { ThemeExtensionsMetadata, ThemeExtensionSource } from '@myst-theme/common';

import { normalizeBaseURL, parseExtensionSpec } from '@myst-theme/common';
import { getConfig, getCDNUrl } from '~/utils/loaders.server';

const BASE_URL = normalizeBaseURL(process.env.BASE_URL ?? '');

function resolveHostEntry(entry: string) {
  if (entry.startsWith('/')) {
    return getCDNUrl(entry.slice(1));
  } else {
    return entry;
  }
}

function resolveClientEntry(entry: string) {
  if (entry.startsWith('/')) {
    return `${BASE_URL}/_public${entry}`;
  } else {
    return entry;
  }
}

async function loadExtensionMetadata(): Promise<ThemeExtensionsMetadata> {
  const config = await getConfig().catch(() => null);
  // TODO: error handling
  if (!config) throw new Error("Couldn't get config");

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

async function loadExtensionsImpl(metadata: ThemeExtensionsMetadata) {
  const remotes = resolveExtensionSources(metadata.sources, resolveHostEntry);
  return await loadFederatedExtensions('book-theme', remotes, createPlugins());
}

let _extensions: ThemeExtension[] | undefined;
let _metadata: ThemeExtensionsMetadata | undefined;

export async function loadExtensions() {
  if (_extensions !== undefined) {
    return _extensions;
  }
  _metadata = await loadExtensionMetadata();
  _extensions = await loadExtensionsImpl(_metadata);
}

export function getLoadedExtensionsMetadata(): ThemeExtensionsMetadata | undefined {
  return _metadata;
}

export function getLoadedExtensions(): ThemeExtension[] {
  return _extensions ?? [];
}

import { createPlugins } from "@myst-theme/federation-browser";
import {
  loadExtensions as loadFederatedExtensions,
  resolveExtensionSources,
} from "@myst-theme/federation-shared";
import type { ThemeExtension } from "@myst-theme/federation";
import type { ThemeExtensionsMetadata } from "@myst-theme/common";

function resolveClientEntry(entry: string, baseURL: string): string {
  if (entry.startsWith("/")) {
    return `${baseURL}/_public${entry}`;
  } else {
    return entry;
  }
}

async function loadExtensionsImpl(metadata: ThemeExtensionsMetadata) {
  const remotes = resolveExtensionSources(metadata.sources, (entry) =>
    resolveClientEntry(entry, metadata.base),
  );
  return await loadFederatedExtensions("book-theme", remotes, createPlugins());
}

let _extensions: ThemeExtension[] | undefined;
let _metadata: ThemeExtensionsMetadata | undefined;

export async function loadExtensions(metadata: ThemeExtensionsMetadata) {
  if (_extensions !== undefined) {
    return _extensions;
  }
  _metadata = metadata;
  _extensions = (await loadExtensionsImpl(metadata)) ?? [];
}
export function getLoadedExtensionsMetadata():
  ThemeExtensionsMetadata | undefined {
  return _metadata;
}

export function getLoadedExtensions(): ThemeExtension[] {
  return _extensions ?? [];
}

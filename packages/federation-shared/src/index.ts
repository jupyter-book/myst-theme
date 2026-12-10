import { HOST_RUNTIME_SHARED } from '@myst-theme/federation';
import type { ThemeExtension } from '@myst-theme/federation';
import { createInstance as createMFInstance } from '@module-federation/runtime';
import type { UserOptions } from '@module-federation/runtime-core';
import type {
  ThemeExtensionSource,
  ThemeExtensionRemote,
  ThemeExtensionsMetadata,
} from '@myst-theme/common';

export interface IEntryResolver {
  (entry: string): string;
}
/**
 * Adapt theme remote definitions with aliases for host-local remotes by resolving the soruce entrypoint for the host-local remote.
 *
 * @param sources - extension source definitions
 * @param hostResolver - resolver for host-specific (Node.js) entrypoints
 * @returns an array of Module Federation loadable remotes
 */
export function resolveExtensionSources(
  sources: ThemeExtensionSource[],
  hostResolver: IEntryResolver,
): ThemeExtensionRemote[] {
  return sources.map((remote) => {
    const { name, entry } = remote;
    return { name, entry: hostResolver(entry), type: 'module' };
  });
}

/**
 * Load remotes using a newly created Module Federation instance.
 *
 * @param name - application name
 * @param remotes - MF remotes definitions
 * @returns a promise that resolves to an array of loaded extension modules
 */
export async function loadExtensions(
  name: string,
  remotes: ThemeExtensionRemote[],
  plugins: UserOptions['plugins'],
): Promise<ThemeExtension[]> {
  const instance = createMFInstance({
    name,
    remotes,
    shared: HOST_RUNTIME_SHARED,
    plugins,
  });
  return await Promise.all(
    remotes.map(async (remote) => {
      const module = await instance.loadRemote<ThemeExtension>(remote.name);
      if (!module) {
        throw new Error(`Remote module "${remote.name}" could not be loaded`);
      }
      return module;
    }),
  );
}

/**
 * Helper type to bundle together loaded extension modules and the metadata that
 * was used to load theme
 */
export type LoadedThemeExtensions = {
  extensions: ThemeExtension[];
  metadata: ThemeExtensionsMetadata;
};

/**
 * Interface for a thunk that drives theme extension loading
 *
 * This allows an author to hand-off the implementation of a loader
 * to a caller that determines the invocation point
 */
export interface ExtensionLoader {
  (): Promise<LoadedThemeExtensions>;
}

let _result: LoadedThemeExtensions | undefined;

/*
 * Load federated modules into the internal cache if they have not been yet loaded
 *
 * @param loader - the loader thunk
 */
export async function loadExtensionsOnce(loader: ExtensionLoader) {
  if (_result !== undefined) {
    return;
  }
  _result = await loader();
}

/*
 * Return the loaded extension metadata
 */
export function getLoadedExtensionsMetadata(): ThemeExtensionsMetadata | undefined {
  return _result?.metadata;
}

/*
 * Return the loaded extensions
 */
export function getLoadedExtensions(): ThemeExtension[] {
  return _result?.extensions ?? [];
}

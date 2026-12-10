import { HOST_RUNTIME_SHARED } from "@myst-theme/federation";
import type { ThemeExtension } from "@myst-theme/federation";
import { createInstance as createMFInstance } from "@module-federation/runtime";
import type { UserOptions } from "@module-federation/runtime-core";
import type {
  ThemeExtensionSource,
  ThemeExtensionRemote,
  ThemeExtensionsMetadata,
} from "@myst-theme/common";

export interface IEntryResolver {
  (entry: string): string;
}
/**
 * Adapt theme remote definitions with aliases for host-local remotes by swapping the client-local remote for the host-local remote.
 *
 * @param remotes remote definitions
 */
export function resolveExtensionSources(
  sources: ThemeExtensionSource[],
  hostResolver: IEntryResolver,
): ThemeExtensionRemote[] {
  return sources.map((remote) => {
    const { name, entry } = remote;
    return { name, entry: hostResolver(entry), type: "module" };
  });
}

/**
 * Load remotes using a newly created Module Federation instance.
 *
 * @param name application name
 * @param remotes remotes definitions
 */
export async function loadExtensions(
  name: string,
  remotes: ThemeExtensionRemote[],
  plugins: UserOptions["plugins"],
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

export type LoadedThemeExtensions = {
  extensions: ThemeExtension[];
  metadata: ThemeExtensionsMetadata;
};

export interface ExtensionLoader {
  (): Promise<LoadedThemeExtensions>;
}

let _result: LoadedThemeExtensions | undefined;
export async function loadExtensionsOnce(loader: ExtensionLoader) {
  if (_result !== undefined) {
    return;
  }
  _result = await loader();
}

export function getLoadedExtensionsMetadata():
  ThemeExtensionsMetadata | undefined {
  return _result?.metadata;
}

export function getLoadedExtensions(): ThemeExtension[] {
  return _result?.extensions ?? [];
}

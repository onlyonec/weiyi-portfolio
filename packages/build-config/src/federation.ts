import { REMOTES, type RemoteAlias } from "./remotes"

type SharedEntry = {
  singleton?: boolean
  requiredVersion?: string
  eager?: boolean
  strictVersion?: boolean
}

export const BASE_SHARED: Record<string, SharedEntry> = {
  react: { singleton: true, requiredVersion: "^19.0.0" },
  "react-dom": { singleton: true, requiredVersion: "^19.0.0" },
  "react-dom/client": { singleton: true, requiredVersion: "^19.0.0" },
}

export const MANTINE_SHARED: Record<string, SharedEntry> = {
  "@mantine/core": { singleton: true, requiredVersion: "^9.0.0" },
  "@mantine/hooks": { singleton: true, requiredVersion: "^9.0.0" },
}

export const ROUTER_SHARED: Record<string, SharedEntry> = {
  "react-router": { singleton: true, requiredVersion: "^7.0.0" },
}

export function mergeShared(...presets: Array<Record<string, SharedEntry>>): Record<string, SharedEntry> {
  return Object.assign({}, ...presets)
}

/** Mark all entries in the shared map as eager (for host consumption). */
export function withEager(shared: Record<string, SharedEntry>): Record<string, SharedEntry> {
  return Object.fromEntries(Object.entries(shared).map(([key, config]) => [key, { ...config, eager: true }]))
}

/**
 * Build the remote entry map that the host injects as __REMOTE_ENTRIES__.
 * In local dev, each remote serves its own manifest from localhost.
 * In production, manifests are served by each remote's Worker via the Router Worker
 * under its asset prefix (e.g. /remotes/profile/mf-manifest.json).
 */
export function buildRemoteEntries(isLocal: boolean): Record<RemoteAlias, string> {
  return Object.fromEntries(
    Object.entries(REMOTES).map(([alias, remote]) => [
      alias,
      isLocal ? `http://localhost:${remote.port}/mf-manifest.json` : `${remote.assetPrefix}/mf-manifest.json`,
    ]),
  ) as Record<RemoteAlias, string>
}

import { REMOTES, type RemoteAlias } from "@minosense/build-config"
import { loadRemote, registerRemotes } from "@module-federation/enhanced/runtime"
import React from "react"

// Injected by rsbuild.config.ts via source.define
declare const __REMOTE_ENTRIES__: Record<RemoteAlias, string>

const registered = new Set<RemoteAlias>()

async function ensureRegistered(alias: RemoteAlias): Promise<void> {
  if (registered.has(alias)) return
  const entry = __REMOTE_ENTRIES__[alias]
  if (!entry) throw new Error(`No remote entry configured for "${alias}"`)
  await registerRemotes([{ name: REMOTES[alias].name, entry }], { force: false })
  registered.add(alias)
}

/**
 * Creates a React.lazy component backed by a Module Federation remote.
 *
 * The remote is registered on first render — no upfront loading.
 * Use inside a <Suspense> boundary.
 */
export function createRemoteComponent<P = Record<string, never>>(
  alias: RemoteAlias,
  exposed: string,
): React.LazyExoticComponent<React.ComponentType<P>> {
  return React.lazy(async () => {
    await ensureRegistered(alias)
    const remoteName = REMOTES[alias].name
    const mod = await loadRemote<{ default: React.ComponentType<P> }>(`${remoteName}/${exposed}`)
    if (!mod?.default) throw new Error(`Remote "${alias}/${exposed}" has no default export`)
    return { default: mod.default }
  })
}

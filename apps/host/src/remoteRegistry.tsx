import { REMOTES, type RemoteAlias } from "@minosense/build-config"
import { loadRemote, registerRemotes } from "@module-federation/enhanced/runtime"
import React, { Component, type ErrorInfo, type ReactNode } from "react"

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

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class RemoteErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.warn(`[MF] Remote component failed to load: ${error.message}`, info.componentStack)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback ?? null
    }
    return this.props.children
  }
}

/**
 * Creates a React.lazy component backed by a Module Federation remote.
 *
 * The remote is registered on first render — no upfront loading.
 * The component is wrapped in a recoverable error boundary so a failed
 * remote load doesn't crash the entire host shell.
 */
export function createRemoteComponent<P extends Record<string, unknown>>(
  alias: RemoteAlias,
  exposed: string,
): React.ComponentType<P> {
  const LazyComp = React.lazy(async () => {
    await ensureRegistered(alias)
    const remoteName = REMOTES[alias].name
    const mod = await loadRemote<{ default: React.ComponentType<P> }>(`${remoteName}/${exposed}`)
    if (!mod?.default) throw new Error(`Remote "${alias}/${exposed}" has no default export`)
    return { default: mod.default }
  })

  const Wrapped: React.ComponentType<P> = (props: P) => (
    <RemoteErrorBoundary>
      <LazyComp {...props} />
    </RemoteErrorBoundary>
  )

  return Wrapped
}

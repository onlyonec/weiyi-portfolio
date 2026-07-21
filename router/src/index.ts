/**
 * Router Worker — same-origin asset dispatcher for Module Federation remotes.
 *
 * Dispatches /remotes/<name>/* requests to the owning remote Worker via service
 * bindings, stripping the prefix so each remote Worker serves from its own root.
 * Everything else falls through to the Host shell Worker, which handles SPA routing.
 *
 * ⚠️ This Worker is Phase 3 deferred code. It must not be deployed until Phase 3
 * designs a compatible ingress that preserves GCP Cloud DNS authority.
 */

import { matchRoute, type Route } from "./match"

interface Env {
  HOST: Fetcher
  PROFILE: Fetcher
  CASE_STUDIES: Fetcher
  BLOG: Fetcher
}

// Longest-prefix matching with boundary checks — see matchRoute().
const ROUTES: Route[] = [
  { binding: "PROFILE", path: "/remotes/profile", strip: true },
  { binding: "CASE_STUDIES", path: "/remotes/case-studies", strip: true },
  { binding: "BLOG", path: "/remotes/blog", strip: true },
  { binding: "HOST", path: "/", strip: false },
]

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    const { route, pathname: forwardPath } = matchRoute(pathname, ROUTES)

    const service: Fetcher = env[route.binding as keyof Env]

    if (forwardPath !== pathname) {
      // Prefix was stripped — forward to the remote Worker with the new path
      const newUrl = new URL(request.url)
      newUrl.pathname = forwardPath
      return service.fetch(new Request(newUrl, request))
    }

    return service.fetch(request)
  },
} satisfies ExportedHandler<Env>

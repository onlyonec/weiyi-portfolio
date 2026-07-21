/**
 * Router Worker — same-origin asset dispatcher for Module Federation remotes.
 *
 * Dispatches /remotes/<name>/* requests to the owning remote Worker via service
 * bindings, stripping the prefix so each remote Worker serves from its own root.
 * Everything else falls through to the Host shell Worker, which handles SPA routing.
 */

interface Env {
  HOST: Fetcher
  PROFILE: Fetcher
  CASE_STUDIES: Fetcher
  BLOG: Fetcher
}

interface Route {
  binding: keyof Env
  path: string
  strip: boolean
}

// Longest-prefix matching: more specific routes take precedence over "/".
// The HOST catch-all at "/" handles all document/navigation requests.
const ROUTES: Route[] = [
  { binding: "PROFILE", path: "/remotes/profile", strip: true },
  { binding: "CASE_STUDIES", path: "/remotes/case-studies", strip: true },
  { binding: "BLOG", path: "/remotes/blog", strip: true },
  { binding: "HOST", path: "/", strip: false },
]

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)

    // Find the longest matching prefix.
    let matched: Route = ROUTES[ROUTES.length - 1] // HOST catch-all
    let matchLength = 0

    for (const route of ROUTES) {
      if (route.path !== "/" && pathname.startsWith(route.path) && route.path.length > matchLength) {
        matched = route
        matchLength = route.path.length
      }
    }

    const service: Fetcher = env[matched.binding]

    if (matched.strip) {
      // Strip the mount prefix so the remote Worker sees paths from its own root
      // (e.g. /remotes/profile/mf-manifest.json → /mf-manifest.json).
      const stripped = pathname.slice(matched.path.length) || "/"
      const newUrl = new URL(request.url)
      newUrl.pathname = stripped
      return service.fetch(new Request(newUrl, request))
    }

    return service.fetch(request)
  },
} satisfies ExportedHandler<Env>

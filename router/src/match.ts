/**
 * Route matching for the Router Worker.
 *
 * Uses longest-prefix matching with a boundary check: a route only matches
 * when the pathname starts with the route path followed by "/" or equals it.
 * This prevents /remotes/profilefoo from matching /remotes/profile.
 */

export interface Route {
  binding: string
  path: string
  strip: boolean
}

export interface MatchResult {
  route: Route
  pathname: string
}

/**
 * Find the best matching route for a given pathname.
 *
 * Returns the matched route and the pathname to forward (stripped if the
 * route has `strip: true`). Falls through to the catch-all route with "/".
 */
export function matchRoute(pathname: string, routes: Route[]): MatchResult {
  let matched: Route = routes[routes.length - 1] // catch-all, expected at end
  let matchLength = 0

  for (const route of routes) {
    if (route.path === "/") continue // skip catch-all during scanning

    // Boundary check: path must start with route.path followed by "/" or be equal
    const matches = pathname === route.path || pathname.startsWith(`${route.path}/`)

    if (matches && route.path.length > matchLength) {
      matched = route
      matchLength = route.path.length
    }
  }

  if (matched.strip) {
    const stripped = pathname.slice(matchLength) || "/"
    return { route: matched, pathname: stripped }
  }

  return { route: matched, pathname }
}

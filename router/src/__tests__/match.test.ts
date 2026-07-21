import { describe, expect, it } from "vitest"
import { matchRoute, type Route } from "../match"

const ROUTES: Route[] = [
  { binding: "PROFILE", path: "/remotes/profile", strip: true },
  { binding: "CASE_STUDIES", path: "/remotes/case-studies", strip: true },
  { binding: "BLOG", path: "/remotes/blog", strip: true },
  { binding: "HOST", path: "/", strip: false },
]

describe("matchRoute", () => {
  it("routes exact remote paths to the correct binding", () => {
    const result = matchRoute("/remotes/profile/mf-manifest.json", ROUTES)
    expect(result.route.binding).toBe("PROFILE")
    expect(result.pathname).toBe("/mf-manifest.json")
  })

  it("routes nested remote paths to the correct binding", () => {
    const result = matchRoute("/remotes/profile/assets/chunk.js", ROUTES)
    expect(result.route.binding).toBe("PROFILE")
    expect(result.pathname).toBe("/assets/chunk.js")
  })

  it("routes case study remote paths to CASE_STUDIES", () => {
    const result = matchRoute("/remotes/case-studies/mf-manifest.json", ROUTES)
    expect(result.route.binding).toBe("CASE_STUDIES")
    expect(result.pathname).toBe("/mf-manifest.json")
  })

  it("routes blog remote paths to BLOG", () => {
    const result = matchRoute("/remotes/blog/mf-manifest.json", ROUTES)
    expect(result.route.binding).toBe("BLOG")
    expect(result.pathname).toBe("/mf-manifest.json")
  })

  it("falls through to HOST for document paths", () => {
    const result = matchRoute("/projects/my-app", ROUTES)
    expect(result.route.binding).toBe("HOST")
    expect(result.pathname).toBe("/projects/my-app")
  })

  it("falls through to HOST for root path", () => {
    const result = matchRoute("/", ROUTES)
    expect(result.route.binding).toBe("HOST")
    expect(result.pathname).toBe("/")
  })

  it("falls through to HOST for root-adjacent paths", () => {
    const result = matchRoute("/about", ROUTES)
    expect(result.route.binding).toBe("HOST")
    expect(result.pathname).toBe("/about")
  })

  it("does NOT match /remotes/profilefoo to PROFILE (boundary check)", () => {
    const result = matchRoute("/remotes/profilefoo", ROUTES)
    expect(result.route.binding).toBe("HOST")
  })

  it("does NOT match /remotes/profile-extra to PROFILE (boundary check)", () => {
    const result = matchRoute("/remotes/profile-extra", ROUTES)
    expect(result.route.binding).toBe("HOST")
  })

  it("strips only the matched prefix for remote paths", () => {
    const result = matchRoute("/remotes/blog/post-1/index.html", ROUTES)
    expect(result.route.binding).toBe("BLOG")
    expect(result.pathname).toBe("/post-1/index.html")
  })

  it("handles query strings in pathname (unaffected)", () => {
    const result = matchRoute("/remotes/profile?version=2", ROUTES)
    expect(result.route.binding).toBe("HOST")
    expect(result.pathname).toBe("/remotes/profile?version=2")
  })

  it("strips to root when remote path is exact prefix match", () => {
    const result = matchRoute("/remotes/blog", ROUTES)
    expect(result.route.binding).toBe("BLOG")
    expect(result.pathname).toBe("/")
  })
})

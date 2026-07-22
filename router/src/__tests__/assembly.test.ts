import { execSync } from "node:child_process"
import { existsSync, readFileSync, rmSync } from "node:fs"
import { resolve } from "node:path"
import { afterAll, beforeAll, describe, expect, it } from "vitest"

const ROOT = resolve(__dirname, "../../..")
const SITE_DIST = resolve(ROOT, "site-dist")

describe("assembly", () => {
  beforeAll(() => {
    if (existsSync(SITE_DIST)) {
      rmSync(SITE_DIST, { recursive: true })
    }
  })

  afterAll(() => {
    if (existsSync(SITE_DIST)) {
      rmSync(SITE_DIST, { recursive: true })
    }
  })

  it("produces a site-dist directory with expected files", () => {
    execSync("bash scripts/assemble-site.sh", { cwd: ROOT })

    expect(existsSync(`${SITE_DIST}/index.html`)).toBe(true)
    expect(existsSync(`${SITE_DIST}/style.css`)).toBe(true)
    expect(existsSync(`${SITE_DIST}/_redirects`)).toBe(true)
    expect(existsSync(`${SITE_DIST}/goalgrid/index.html`)).toBe(true)
  })

  it("copies the welcome page to the output root", () => {
    const indexHtml = readFileSync(`${SITE_DIST}/index.html`, "utf-8")
    expect(indexHtml).toContain("Minosense")
    expect(indexHtml).toContain("Coming Soon")
  })

  it("does NOT contain the old /pitch path", () => {
    expect(existsSync(`${SITE_DIST}/pitch`)).toBe(false)
    const redirects = readFileSync(`${SITE_DIST}/_redirects`, "utf-8")
    expect(redirects).not.toContain("/pitch")
  })

  it("writes a _redirects file with workshop SPA fallback", () => {
    const redirects = readFileSync(`${SITE_DIST}/_redirects`, "utf-8")
    expect(redirects).toContain("/workshop/*")
    expect(redirects).not.toContain("/pitch")
  })
})

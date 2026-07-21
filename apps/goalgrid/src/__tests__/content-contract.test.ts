import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { beforeAll, describe, expect, it } from "vitest"

const DIST = resolve(__dirname, "../../dist")

function extractAll(pattern: RegExp, html: string): string[] {
  const results: string[] = []
  let match: RegExpExecArray | null
  const re = new RegExp(pattern.source, pattern.flags)
  do {
    match = re.exec(html)
    if (match) {
      results.push(match[1])
    }
  } while (match)
  return results
}

describe("goalgrid built output", () => {
  it("produces a dist directory with index.html", () => {
    expect(existsSync(`${DIST}/index.html`)).toBe(true)
  })

  describe("HTML shell content contract", () => {
    let html: string

    beforeAll(() => {
      html = readFileSync(`${DIST}/index.html`, "utf-8")
    })

    it("has the correct title", () => {
      const titleMatch = html.match(/<title>([^<]*)<\/title>/i)
      expect(titleMatch).not.toBeNull()
      if (titleMatch) {
        expect(titleMatch[1]).toContain("GoalGrid")
        expect(titleMatch[1]).toContain("Rewards fade")
      }
    })

    it("has noindex, nofollow robots meta", () => {
      const metaMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"\s*\/?>/i)
      expect(metaMatch).not.toBeNull()
      if (metaMatch) {
        expect(metaMatch[1]).toBe("noindex, nofollow")
      }
    })

    it("has a skip-to-content link", () => {
      expect(html).toContain('href="#root"')
      expect(html).toContain("skip-link")
      expect(html).toContain("Skip to content")
    })

    it("has a meaningful noscript block", () => {
      const noscriptMatch = html.match(/<noscript>([\s\S]*?)<\/noscript>/i)
      expect(noscriptMatch).not.toBeNull()
      if (noscriptMatch) {
        expect(noscriptMatch[1]).toContain("Rewards fade")
        expect(noscriptMatch[1]).toContain("GoalGrid")
        expect(noscriptMatch[1]).toContain("GitHub")
      }
    })

    it("uses /goalgrid/ base path for all asset references", () => {
      const assetRefs = [
        ...extractAll(/<script[^>]+src="([^"]*)"/gi, html),
        ...extractAll(/<link[^>]+href="([^"]*)"/gi, html),
      ]

      for (const ref of assetRefs) {
        if (ref.startsWith("/")) {
          expect(ref).toMatch(/^\/goalgrid\//)
        }
      }
    })

    it("does NOT contain /pitch references", () => {
      expect(html).not.toMatch(/\/pitch\//)
    })

    it("contains the sole GitHub CTA link", () => {
      const ctaMatch = html.match(/<a[^>]*href="https:\/\/github\.com\/onlyonec[^>]*>/i)
      expect(ctaMatch).not.toBeNull()
    })
  })
})

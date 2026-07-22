import { existsSync, readFileSync } from "node:fs"
import { resolve } from "node:path"
import { beforeAll, describe, expect, it } from "vitest"

const DIST = resolve(__dirname, "../../dist")
const ASSETS = resolve(__dirname, "../../src/assets")

const STALE_PATTERNS = [
  /@media\s*\(prefers-color-scheme:\s*dark\)/,
  /references\/features\//,
  /Open questions/,
  /rehearsal placeholder/,
  /Replace with sourced/,
]

const SVG_FILES = [
  "core-principles.svg",
  "goalgrid-pitch-business-model.svg",
  "goalgrid-pitch-competitive-matrix.svg",
  "goalgrid-pitch-market-sizing.svg",
  "goalgrid-pitch-problem.svg",
  "goalgrid-pitch-traction-roadmap.svg",
]

const ILLUSTRATIVE_DIAGRAM_TAGS = {
  "goalgrid-pitch-business-model.svg": "illustrative pricing",
  "goalgrid-pitch-competitive-matrix.svg": "illustrative positioning",
  "goalgrid-pitch-market-sizing.svg": "illustrative — to validate",
  "goalgrid-pitch-traction-roadmap.svg": "illustrative plan",
}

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

function relativeLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b)
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg)
  const l2 = relativeLuminance(bg)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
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

    it("has a skip-to-content link targeting main content", () => {
      expect(html).toContain('href="#main-content"')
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

    it("has color-scheme dark meta tag", () => {
      const metaMatch = html.match(/<meta\s+name="color-scheme"\s+content="dark"\s*\/?>/i)
      expect(metaMatch).not.toBeNull()
    })
  })

  describe("SVG regression — always-dark, no stale copy, no poster chrome", () => {
    for (const name of SVG_FILES) {
      it(`shipped SVG "${name}" is clean`, () => {
        const svg = readFileSync(`${ASSETS}/${name}`, "utf-8")

        for (const pattern of STALE_PATTERNS) {
          expect(svg).not.toMatch(pattern)
        }

        // No white background rect with class="bg"
        expect(svg).not.toMatch(/fill="#ffffff"\s+class="bg"/)
      })
    }
  })

  describe("muted text contrast — WCAG AA", () => {
    it("--text-muted meets 4.5:1 on --bg-base (#141428)", () => {
      const css = readFileSync(resolve(__dirname, "../../src/styles/theme.css"), "utf-8")
      const mutedMatch = css.match(/--text-muted:\s*(#[0-9a-fA-F]+)/)
      if (!mutedMatch) throw new Error("--text-muted not found in theme.css")
      const ratio = contrastRatio(mutedMatch[1], "#141428")
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    })
  })

  describe("responsive breakpoint non-overlap", () => {
    it("mobile CSS query ends at 767px, matching useStickyScene hook", () => {
      // Hook: (min-width: 768px) for desktop, (max-width: 767px) for mobile
      // CSS: must use (max-width: 767px) so the ranges don't overlap at 768px
      const css = readFileSync(resolve(__dirname, "../../src/styles/scenes.css"), "utf-8")
      const mobileMatch = css.match(/@media\s*\(max-width:\s*(\d+)px\)/)
      expect(mobileMatch).not.toBeNull()
      if (mobileMatch) {
        expect(Number(mobileMatch[1])).toBe(767)
      }
    })
  })

  describe("illustrative diagram caveats", () => {
    for (const [name, label] of Object.entries(ILLUSTRATIVE_DIAGRAM_TAGS)) {
      it(`embeds the caveat tag in "${name}"`, () => {
        const svg = readFileSync(`${ASSETS}/${name}`, "utf-8")

        expect(svg).toContain('id="illustrative-tag"')
        expect(svg).toContain('class="tag"')
        expect(svg).toMatch(/<g id="illustrative-tag"[\s\S]*?<rect[^>]*y="8"/)
        expect(svg).toContain(label)
      })
    }
  })
})

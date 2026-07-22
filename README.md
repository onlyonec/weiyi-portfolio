# Minosense Portfolio

Source for [www.minosense.com](https://www.minosense.com) — an engineering showcase deployed on Cloudflare Pages.

## Architecture

The site has two tiers:

**Phase 2 (active):** Cloudflare Pages serves assembled static content — a welcome page, the GoalGrid investor page (`/goalgrid`), and (future) the "How We Use AI" workshop (`/workshop`).

**Phase 3 (deferred):** The Module Federation microfrontend architecture — an Rsbuild host shell with `profile`, `caseStudies`, and `blog` remotes deployed as independent Cloudflare Workers behind a Router Worker — remains buildable and tested but **not deployed** until a compatible ingress preserving GCP Cloud DNS authority is designed.

### Stack

- **React 19**
- **React Router 7** (client-side/declarative mode)
- **Mantine v9** (default dark mode)
- **Rsbuild v2** (Phase 3) / **Vite v6** (goalgrid)
- **Module Federation v2** (Phase 3 only)
- **Biome**
- **Bun 1.3.14** (pinned in GitHub Actions via `oven-sh/setup-bun@v2`)
- **Vitest** (unit tests)
- **Cloudflare Pages** (Phase 2 active deployment)
- **Cloudflare Workers** (Phase 3 — deferred)

## Directory Structure

```text
.
├── apps/
│   ├── host/          # MF host shell (Phase 3)
│   ├── blog/          # Remote: MDX blog (Phase 3)
│   ├── caseStudies/   # Remote: Case studies (Phase 3)
│   ├── profile/       # Remote: Landing page (Phase 3)
│   ├── goalgrid/      # GoalGrid investor page (Vite + GSAP)
│   └── welcome/       # Static welcome page
├── router/            # Cloudflare Router Worker (Phase 3 — deferred)
├── packages/
│   ├── build-config/  # Rsbuild & Federation presets
│   └── ui/            # Shared components
├── scripts/
│   └── assemble-site.sh  # Aggregate welcome + goalgrid + workshop → site-dist/
├── terraform/         # Phase 3 Workers IaC (deferred)
├── site-dist/         # Assembled Pages deployment output (gitignored)
├── biome.json
├── vitest.config.ts
├── package.json       # Bun workspaces root
└── bun.lock
```

## Development

```bash
bun install --frozen-lockfile

# Start the MF dev servers (Phase 3 workspaces)
bun run dev

# Build GoalGrid page only (Phase 2)
bun run --cwd apps/goalgrid build
```

## Quality Gates

```bash
# Lint (Biome)
bun run check

# Type-check all workspaces
bun run typecheck

# Tests (Vitest)
bun run test
```

## Deployment

### Phase 2 (active)

Push to `main` triggers `deploy-site.yml`, which builds the GoalGrid app and assembles all static assets into `site-dist/`, then deploys to Cloudflare Pages via Wrangler.

### Phase 3 (deferred)

Five Worker workflows exist (`deploy-host.yml`, `deploy-profile.yml`, etc.) but are disabled (trigger `branches: [never]`). The Router Worker's `custom_domain` route targeting the apex must remain inactive until Phase 3 ingress is redesigned.

## Design

The site uses default Mantine with a dark-mode-first aesthetic. The GoalGrid page is a self-guided scrollytelling experience built with React + Vite + GSAP ScrollTrigger.

## Notes

- GCP Cloud DNS remains authoritative for `minosense.com` — the Cloudflare Pages site is served from `www.minosense.com` via CNAME.
- Workers code is buildable and tested but **never deployed** in Phase 2 — see `references/features/minosense-portfolio.md` for the deployment boundary.

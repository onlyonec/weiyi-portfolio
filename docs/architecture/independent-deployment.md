# Independent Deployment Architecture

## Context

This site is a true microfrontend: the frontend is split into independently deployable remotes — **profile**, **case studies**, and **blog** — composed at runtime by a **host shell** via Module Federation v2. Each remote, the host shell, and a Router Worker are deployed as **separate Cloudflare Workers** behind one domain (`minosense.com`). Any remote can ship on its own schedule without rebuilding or redeploying the others.

This document is the canonical description of that architecture. The MVP scaffold was built colocated (all remotes composed into one static artifact) to prove the build; see [Implementation Status](#implementation-status) for where the code is on the path to the model described here.

## Why Independent Deployment

Colocated builds are simpler, and for a solo-maintained portfolio they would work fine. Independent deployment is a deliberate choice because it demonstrates a different, harder set of engineering skills:

- **Zero-coordination releases.** Each remote ships on its own schedule. Changing the blog doesn't require rebuilding or redeploying the host or case studies.
- **Blast radius containment.** A broken remote deploy affects only its routes. The rest of the site stays live on the last-good version.
- **Per-remote CI/CD pipelines.** Each app has its own build/test/deploy workflow, triggered only when its source (or a shared package) changes.
- **Production-grade edge routing.** A Router Worker inspects every request and dispatches it to the owning service — the same pattern multi-team organizations use at scale.

In a real company these properties cut coordination cost across teams. Here they prove the operator understands the full lifecycle: not just the code, but the infrastructure, CI/CD, and edge routing that make independent frontends work in production.

## Architecture

```
                    ┌─────────────────────────────┐
                    │   minosense.com (DNS)        │
                    │   Cloudflare Zone            │
                    └─────────────┬───────────────┘
                                  │
                    ┌─────────────▼───────────────────────────┐
                    │   Router Worker (custom domain)          │
                    │   Same-origin asset dispatcher:          │
                    │                                          │
                    │   /remotes/profile/*      → PROFILE      │
                    │   /remotes/case-studies/* → CASE_STUDIES │
                    │   /remotes/blog/*         → BLOG         │
                    │   everything else (docs)  → HOST         │
                    └──┬───────────┬───────────┬───────────┬───┘
                       │           │           │           │
              ┌────────▼──┐  ┌─────▼─────┐  ┌──▼──────┐  ┌─▼────────┐
              │ Host       │  │ Profile   │  │ Case     │  │ Blog      │
              │ Shell      │  │ Remote    │  │ Studies  │  │ Remote    │
              │ Worker     │  │ Worker    │  │ Remote   │  │ Worker    │
              │ (SPA doc + │  │ (MF       │  │ Worker   │  │ (MF       │
              │  MF host)  │  │  chunks)  │  │(MF chunks)│  │  chunks)  │
              └────────────┘  └───────────┘  └──────────┘  └───────────┘
```

### Components

| Component | Cloudflare Resource | Responsibility |
|-----------|---------------------|----------------|
| Router Worker | Worker (custom domain: `minosense.com`) | Routes remote **asset** prefixes to the owning Worker via service bindings; forwards everything else to the host shell |
| Host Shell | Worker with Static Assets | Serves the single SPA document for all navigation routes; provides nav, theme, MF runtime, React Router; is the Module Federation **host** |
| Profile | Worker with Static Assets | Module Federation remote: `ProfilePage`, `AboutPage` (hero / bio / contact) |
| Case Studies | Worker with Static Assets | Module Federation remote: `CaseStudiesPage`, `CaseStudyDetail` + MDX content |
| Blog | Worker with Static Assets | Module Federation remote: `BlogListPage`, `BlogPostPage` + MDX articles |

## Composition Model

Two techniques are doing two different jobs, at two different layers. Keeping them straight is the key to this architecture:

- **Module Federation (runtime, app layer)** composes the UI. There is **one** HTML document — the host shell. The host's React Router owns every client route and lazy-loads remote page components as Module Federation chunks. Shared dependencies (`react`, `react-dom`, `react-router`, `@mantine/*`) are MF **singletons** the host provides eagerly, so they load once across all remotes.
- **Cloudflare Workers + Router Worker (deploy/edge layer)** provides isolation. Each remote is its own Worker, so each deploys independently. The Router Worker makes every remote's chunks resolve **same-origin** under a stable asset prefix, so Module Federation never sees a cross-origin (CORS) load.

### Why Module Federation, not Cloudflare's vertical template

Cloudflare ships an official microfrontend template. It uses a **vertical** architecture: each microfrontend is a full standalone document, and the router proxies whole HTML pages, rewrites their asset URLs, and uses the View Transitions API to approximate SPA-smoothness across hard navigations. It uses service bindings and path-based routing, but composes at the document boundary rather than sharing dependencies across microfrontends. [verified: 2026-06-14] Source: Cloudflare microfrontends docs and template https://github.com/cloudflare/templates/tree/main/microfrontend-template

This site chooses Module Federation instead, because the portfolio's thesis is runtime composition with shared singletons:

- A genuinely persistent shell (nav, theme, color-scheme state) that never re-mounts on navigation — not a per-app shell stitched by View Transitions.
- True singleton shared deps: React and Mantine load once, not once per microfrontend.
- Client-side routing for free from React Router — no document reloads to smooth over.

The cost is that the Cloudflare router's HTML/CSS rewriting and `smoothTransitions` features don't apply (there's only one document). So the Router Worker here is **reduced to a same-origin asset dispatcher** — simpler than the vertical template, and all it needs to do is let each remote's Worker serve its own chunks under a shared origin. Per-remote independent deployment is fully preserved.

### Why Workers, not Pages

Cloudflare Pages serves a single project per deployment — one build output, one domain. To mount multiple independently deployed apps on one domain you need a routing layer that dispatches per-request. Cloudflare's documented pattern for path-based multi-app composition under one domain is the Workers microfrontend router with service bindings; Pages does not natively support path-based mounting of multiple independent projects under one apex domain. [verified: 2026-06-14] Source: Cloudflare Pages custom-domains docs, known issues, and Microfrontends docs

## Request Flow

The router distinguishes **document requests** (navigation) from **asset requests** (remote manifests + chunks). Documents always come from the host shell; assets come from whichever Worker owns the prefix.

Deep-link to `minosense.com/projects/neocortex`:

1. DNS resolves to the Cloudflare edge; the request hits the Router Worker.
2. The path does **not** match any `/remotes/*` prefix, so the router forwards to the `HOST` service binding.
3. The Host Worker has Static Assets with `not_found_handling: single-page-application`, so it serves the shell's `index.html` with `200 OK`. [verified: 2026-06-14] Source: Cloudflare Workers Static Assets — SPA routing https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/
4. The shell boots; React Router matches `/projects/:slug` and lazy-loads the Case Studies remote.
5. The Module Federation runtime fetches `/remotes/case-studies/mf-manifest.json`. The router matches the `/remotes/case-studies` prefix → `CASE_STUDIES` binding, strips the prefix, and the Case Studies Worker serves the manifest and its chunks.
6. The remote's `CaseStudyDetail` component renders inside the persistent shell. No document reload; no CORS.

## Module Federation in This Model

- **Remote entries are stable asset prefixes, not client routes.** The host's federation config points each remote at `/remotes/<name>/mf-manifest.json`. This is decoupled from the client route the remote renders (`/projects`, `/blog`, …), which is owned by the host's router. Routing client paths directly to remote Workers would break deep-linking, because the shell document only lives on the host Worker.
- **Each remote builds with its mount prefix as `assetPrefix`.** The Case Studies remote builds with `assetPrefix: /remotes/case-studies/`, so the chunk URLs inside its manifest resolve back through the router to its own Worker.
- **Shared dependencies are singletons.** The host marks `react`, `react-dom`, and `react-router` as eager singletons; Mantine is shared (non-eager). Remotes declare the same deps as shared, not eager — they receive the host's instance at runtime.
- **No cross-origin loading.** Service bindings make every remote appear same-origin to the browser. No CORS headers needed.
- **Same-origin comes with caveats.** Each remote must emit a correct manifest/remoteEntry and use a stable `publicPath` or `getPublicPath` aligned to `/remotes/<name>/...`. Same-origin addresses CORS but does not eliminate Module Federation runtime compatibility risks: a remote built against a newer major version of a shared dependency may not compose with an older host. Cache and version skew are managed by the compatibility contract below.

### Shared-Dependency Compatibility Contract

Because remotes deploy independently, shared dependencies must remain compatible across deploy boundaries:

- **Singleton packages** (`react`, `react-dom`, `react-router`, `@mantine/core`, `@mantine/hooks`): the host provides these eagerly. Remotes declare them as shared with `requiredVersion` matching the host's major version. A mismatch at runtime posts a console warning; a major-version break fails the MF negotiation and the remote chunk does not load.
- **Shared (non-eager) packages** (`@mantine/*` subpackages beyond core/hooks): remotes share these as non-eager singletons. A remote built against a newer minor version loads its own copy if the host hasn't updated yet, so the bundle size may temporarily increase. Breaking changes (major bumps) must be coordinated across all remotes and the host in a single deploy window.
- **Upgrade discipline:** when a shared dependency bumps its **major** version, all apps (host + remotes) must redeploy together. Minor/patch bumps can roll out per-remote without coordination. The monorepo's shared `packages/build-config` owns the version pin; remotes consume it as a workspace dependency.
- **CI guard:** a per-remote CI check verifies that `requiredVersion` ranges remain compatible with the host's current versions before allowing a remote deploy.

## Routing Configuration

The Router Worker is a small custom Worker (derived from Cloudflare's template, stripped to asset dispatch). It reads a `ROUTES` variable; matching is longest-prefix-wins, and the `HOST` entry at `/` is the catch-all for all document requests:

```jsonc
// router/wrangler.jsonc — ROUTES variable
{
  "routes": [
    { "binding": "PROFILE",      "path": "/remotes/profile",      "strip": true },
    { "binding": "CASE_STUDIES", "path": "/remotes/case-studies", "strip": true },
    { "binding": "BLOG",         "path": "/remotes/blog",         "strip": true },
    { "binding": "HOST",         "path": "/" }
  ]
}
```

`strip: true` removes the mount prefix before forwarding, so each remote Worker serves its assets from its own root (`/mf-manifest.json`, `/static/*`) while the browser addresses them under `/remotes/<name>/*`.

## CI/CD Pipeline

Each Worker has its own GitHub Actions workflow, path-filtered so it runs only when its source changes:

```
.github/workflows/
├── deploy-host.yml          # paths: apps/host/**,        packages/**
├── deploy-profile.yml       # paths: apps/profile/**,     packages/**
├── deploy-case-studies.yml  # paths: apps/caseStudies/**, packages/**
├── deploy-blog.yml          # paths: apps/blog/**,        packages/**
└── deploy-router.yml        # paths: router/**            (rare)
```

Each workflow:
1. Installs workspace dependencies (`yarn install --frozen-lockfile`)
2. Runs lint + type-check for the specific app
3. Builds the app (`yarn workspace @minosense/<app> build`)
4. Deploys via `cloudflare/wrangler-action` (`wrangler deploy`) to the corresponding Worker, authenticated with a `CLOUDFLARE_API_TOKEN` repo secret

> **Note:** Cloudflare's default recommendation for GitHub/GitLab users is Workers Builds (a fully managed build+deploy pipeline). The per-app `wrangler deploy` approach here is chosen for monorepo isolation and custom control over build steps. Both are supported paths.

Conventions:
- Each app's workflow declares a `concurrency` group keyed on the app, so a newer push cancels an in-flight deploy of the same app rather than racing it.
- Shared package changes (`packages/build-config`, `packages/ui`) are in every app's path filter, so a shared change fans out to all app workflows. Remotes declare shared deps with `requiredVersion` ranges; as long as the host's version satisfies those ranges, a remote built against a newer minor version composes with an older host. Major-version bumps require a coordinated redeploy (see the Shared-Dependency Compatibility Contract above).

## Terraform

Infrastructure is split across two repos:

| Concern | Repo | Files |
|---------|------|-------|
| Cloudflare zone, DNS records, nameservers | Private infrastructure repo | Terraform Cloudflare provider config |
| Workers, service bindings, custom domain, routing | `minosense` (public) | `terraform/` |

The public Terraform manages:
- The five Workers (router + host + three remotes)
- Service binding declarations from the Router Worker to each app Worker
- The Router Worker's custom domain binding (`minosense.com`)
- The Router's `ROUTES` environment variable
- Workers Builds / GitHub integration where used

> **Operational note:** Teams often mix Wrangler for build/bundle and Terraform for Worker resources, bindings, custom domains, and environment config. Be explicit about duplicated config (such as `compatibility_date`, bindings, and environment-specific routes) across both tools.

## Trade-offs

| Property | Colocated | Independent (this design) |
|----------|-----------|---------------------------|
| Deploy complexity | Low (one build, one artifact) | Higher (5 Workers, service bindings, router) |
| Deploy speed per change | Rebuilds everything | Only the changed remote |
| Blast radius | Entire site | Single remote |
| Infrastructure cost | Cloudflare Pages free tier | Workers free tier (100K requests/day) |
| Operational proof | Demonstrates build architecture | Demonstrates full production operations |
| CI minutes | One workflow | Multiple targeted workflows |
| Local development | One command starts everything | Multiple dev servers (router optional) |

The operational complexity is accepted on purpose: the goal is to demonstrate the full architecture lifecycle — not just "I can write Module Federation configs" but "I can operate independently deployed frontends in production with proper edge routing, CI/CD, and infrastructure-as-code."

## Local Development

Each app runs its own dev server: host `3000`, profile `3001`, case studies `3002`, blog `3003`. The host's Module Federation entries point at `http://localhost:<port>/mf-manifest.json`, so the host composes the live remotes directly — **no router needed locally**.

To exercise the full edge topology locally, `wrangler dev` runs the Router Worker with its service bindings resolving to local Worker instances.

## Implementation Status

The repository currently holds the **Phase-1 colocated scaffold** (`scripts/build.sh` composes all remotes into `apps/host/dist/`, deployed as one Cloudflare Pages project). The architecture above is the target. Remaining migration steps:

1. Add `wrangler.jsonc` + Static Assets (`not_found_handling: single-page-application`) to the host; convert each remote build to emit under its `/remotes/<name>/` asset prefix.
2. Add the Router Worker (`router/`) with service bindings and the `ROUTES` config above.
3. Replace `scripts/build.sh` and the single deploy with per-Worker GitHub Actions workflows.
4. Migrate Terraform from the single Pages project to the five Workers + service bindings + custom domain.

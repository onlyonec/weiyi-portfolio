# GoalGrid — investor pitch page

A self-guided, scroll-driven investor narrative for the **GoalGrid** app: the
research-backed system that helps people score daily effort, sustain it, and
build an identity around showing up. It lives at `/goalgrid/`, works as a
standalone link sent after a meeting, **and** is polished enough that a founder
can walk an investor through it live. Both modes matter — see *Delivery model*.

- **Authoritative design spec:** `onlyone-notebook: references/features/goalgrid-pitch.md`
  (this README distils the working rules; the spec is the source of truth).
- **Diagram conventions:** the `svg-conventions` skill, with the theme override in *Diagrams* below.
- **Stack:** React + Vite + GSAP ScrollTrigger. Builds to `dist/`, mounted at `base: "/goalgrid/"`.

---

## Delivery model — why it must read *and* present

This page is not "no speaker." It serves two modes and must work in both:

1. **Self-guided** — a reader with no narrator. The on-page copy plays the
   narrator's role; the story must land silently.
2. **Founder-narrated** — a cofounder walks an investor through it live. The
   copy becomes the speaker's spine; the visuals support what's being said.

The floor is mode 1 (works with nobody talking); mode 2 is the ceiling. Write
every scene so it survives on its own but also gives a presenter something to
talk over.

---

## The role of visuals — charts are evidence, not decoration and not the story

The governing principle (Weekend Language, via the design spec): **the visual
supports, it doesn't carry.** But "supports" is not "optional decoration" —
by *pictorial superiority*, images out-recall prose (≈65% at 72h vs 10–20% for
text), so the diagram is the primary on-screen vehicle for the point, and prose
is what we minimise.

The clean model is **assertion–evidence**:

> **Headline = the conclusion** (a claim, not a label). **Visual = the evidence.**
> **Body copy = short narration**, never a paragraph competing with the chart.

**Do we need charts? Yes. Is SVG enough? Yes.** This is a self-paced static
page ("renders as static assets; not a live pitch-deck engine"), so scroll-revealed
SVGs are exactly the right, lightweight medium — the lunch-and-learn spatial
canvas exists because that's a live 45-minute talk, a different medium. The
current problems are execution (off-theme colours, poster chrome, ad-hoc
layout), not the medium.

**But not every scene needs a diagram.** Match the form to the idea:

| The idea is… | Use… | Example scene |
| --- | --- | --- |
| a relationship / trend / comparison | a **diagram** | problem curve, competitive 2×2, market rings, model tiers |
| a single reframe or contrast | **bold type** | Insight ("Did I do it?" → "Did I do my best to…?") |
| one figure that carries weight | a **big number** (bento) | the Ask (`~$1.5M`) |
| the product itself | the **real product motif** | Daily Questions grid (product, vision) |

Forcing a chart onto a type-only idea is as wrong as having no visual. A scene
whose "visual" is just text tiles (see *Known gaps*) is a smell — either give it
real evidence or let the type be the visual.

---

## Presentation principles (the quality bar)

Every scene must pass these. Sourced from the design spec's quality bar and the
lunch-and-learn evidence base.

### Message & cognition
- **One idea per scene.** If "what was that about?" needs more than one sentence, split it.
- **3-second rule.** If the point isn't graspable in ~3s of scroll, it's too complex.
- **≤ 4 items per group.** Stat rows, tiles, comparison columns cap at four (working memory ≈ 4 chunks).
- **The 10% message.** One line, repeated at hero / middle / close: *"Rewards fade. Identity lasts."*
- **Peak–End.** Design the emotional peak (the resolution that faded) and the ending (vision zoom-out) to land hardest.

### Assertion–evidence
- Headlines state a **conclusion**, not a topic ("Different by design", not "Competition").
- The diagram is the argument; copy narrates it — don't re-describe in prose what the picture already shows.
- Mark every illustrative figure as illustrative, in **one** place (the copy *or* the SVG, never both).

### Scroll & progressive reveal
- **Build, don't dump.** Elements enter on scroll (`useScrollReveal`); nothing above the fold is pre-rendered except the hero line.
- **Sticky visual, scrolling text** for heavy scenes (product, moat, growth, expansion): one pinned visual, text blocks scroll past and drive its state. Canonical scrollytelling.
- **Dim what's done.** As a scene leaves, its elements settle to low emphasis; the page accumulates into one system.
- Keep animation **subtle and focused**; resize/optimise assets for smooth scroll.

### Visual language & theme
- **Warm-premium dark**, not cold-tech dark. Ink/indigo base `#141428` with warm amber/coral accents and a hopeful teal-green for effort. Human, not VisionOS-clinical.
- **Bold editorial type as the hero.** Large variable-weight sans (DM Sans) for headlines; one warm serif (Lora) for emotional/quote lines; **monospace only for the grid numbers**, tying type back to the product.
- **Consistent visual language.** Same palette, same cell shape, same type scale end to end. The grid cell is the atomic unit.
- All colour/space/type comes from the tokens in `src/styles/theme.css` — no magic numbers (see *Known gaps*).

### Layout & alignment
- **Align to a system, not by eye.** Use a shared spacing scale (theme `--space-*`, an 8px rhythm) and consistent radii/max-widths; a grid prevents alignment drift as scenes are added. ([UXPin](https://www.uxpin.com/studio/blog/ui-grids-how-to-guide/))
- **Proximity groups meaning.** Related label + value + note sit close; unrelated blocks get whitespace between them. ([IxDF](https://ixdf.org/literature/topics/law-of-proximity))
- **Hierarchy via size, contrast, whitespace** — one clear entry point per scene; whitespace reduces cognitive load rather than "wasting" space. ([IxDF](https://ixdf.org/literature/topics/visual-hierarchy))
- **One alignment across the whole page — centred.** Robin Williams' Alignment principle is "nothing arbitrary; don't mix alignments in one field." The page commits to **centred** everywhere: hero, vision, reveal scenes, sticky-scene text columns, callouts, and every diagram's own internal title all share the centre axis. This keeps the page unified rather than mixing a centred majority with a few left-aligned scenes. ([Robin Williams' Alignment principle](https://wiredcraft.com/blog/robin-williams-four-basic-design-principles-for-non-designers/))
- **Centred means copy must stay short.** Centred multi-line paragraphs are harder to read, so the price of a centred system is discipline: body copy is capped at ~62ch and kept to short assertion-narration, never long paragraphs. If a block can't be said short, make it a visual, not a centred wall of text.
- **One heading system.** Equivalent scene titles use the same level and style — don't lead one scene with a large `h2` and the next with a small accent `h3`. Keep heading levels sequential for accessibility.
- **A 2×2 is one plane, not four boxes.** Quadrant diagrams are a single plane divided by a crossing axis pair with a *tinted* winning region — never four separately-stroked, rounded rectangles (they read as four detached containers). ([UX Collective](https://uxdesign.cc/2-x-2-decision-matrix-bf17364a4993))

### Motion
- **Purpose over decoration** — every animation reveals structure or guides the eye; otherwise cut it.
- **One motion style:** scroll-linked fade-up / cell-fill. Don't mix slide-in + bounce + spin.
- **Timing:** entrances 0.3–0.7s, emphasis 0.2–0.4s; sticky state tied to scroll progress.

### Accessibility
- Respect `prefers-reduced-motion`: reveals become instant, sticky scenes fall back to stacked static blocks. The story reads fully without motion.
- Descriptive `alt` on every diagram; product motif carries `role="img"` + `aria-label`.
- Meets WCAG AA text contrast (see the muted-token gap below). Visible skip link; `noindex, nofollow`.

---

## Scene inventory

12 scenes rendered by `GoalGridPage.tsx`. The spec's original 15-scene inventory
was reduced by folding Why-now into the hook, Growth into Product, and Expansion
into Business model (see *Active work* below).

| # | Scene | Point | Verdict |
| --- | --- | --- | --- |
| 0 | Hero | Rewards fade. Identity lasts. | **Keep** — hook; warm bokeh background wash |
| 1 | Problem | Resolutions fade without a system | **Keep** — emotional peak |
| 2 | Insight | Score effort, not outcome | **Keep** — the core idea (type, not chart) |
| 3 | Product | A 2-minute ritual that compounds | **Keep** — includes Growth (phase progression) |
| 4 | Moat | Research spine, not a feature | **Keep** |
| 5 | Competitive | Different by design (2×2) | **Keep** |
| 6 | Market | Large, mispriced toward streaks | **Keep** |
| 7 | Business model | Subscription is the wedge | **Keep** — includes Expansion (more seats) |
| 8 | Traction | Implemented; one family; research | **Keep** |
| 9 | Team | Took it research → product | **Keep** |
| 10 | Ask | Illustrative pre-seed | **Keep** |
| 11 | Vision | OS for lifelong ambition | **Keep** — peak-end close |

---

## Diagrams (SVGs)

- Follow the `svg-conventions` skill for structure (`<title>`/`<desc>`, grouped `<g>` with `aria-label`, 40×40 grid).
- **Theme override for this page:** the page is **always dark**, so diagrams must
  **not** depend on `prefers-color-scheme` (that renders white boxes for light-OS
  visitors). Bake the dark, on-brand palette (`#141428` field, `#f59e0b`/`#f97316`
  amber, `#14b8a6` teal) directly as presentation attributes.
- **Supporting, not a poster.** No baked-in title/subtitle that duplicates the
  scene's headline; no author scaffolding ("rehearsal placeholder", file paths,
  "to validate" if the copy already says it).
- The **real product motif** (`DailyQuestionsVisual`) is the signature visual and
  the on-brand reference every SVG should match.

---

## Known gaps / active work

**Done — plan `3f9d7423` (commit `34dab43`):** diagrams re-themed always-dark and
on-brand (white-box bug gone; no `prefers-color-scheme`), poster chrome & stale
"kid" copy removed, hero motif scrim fixed, `--text-muted` raised to WCAG AA.

**Done — plan `d1d5bc63` (commit `0829599`):** scene count reduced 15 → 12;
Why-now removed, Growth folded into Product, Expansion merged into Business-model;
inline magic numbers replaced with theme tokens and shared CSS classes; headings
unified (h1 → h2 → h3 sequential); walls of text trimmed (Insight SDT, Competitive
2×2 re-description, Market definitions deduped); Moat stats converted to a big-number
callout.

**Photography — adopted sparingly (2 spots only).** The diagram + product-motif
system stays the page's signature visual language; photography is used only as an
ambient warm-dark wash where a motif would be redundant: the **hero background**
(`hero-wash.webp` — warm bokeh) and the **vision close** (`vision-close.webp` — a
figure on a ridge at sunrise). Both are resized and re-encoded as optimized WebP
(~21–25 KB), and tinted to the `#141428` palette via CSS overlay (not baked in) so
text stays legible. Source and license details are recorded in
`src/assets/CREDITS.md`.

**Done — alignment & 2×2 pass:** the page was committed to **one centred
alignment system** end to end. The centred majority (hero, vision, core-principles,
the Ask, stat lines) was already the norm; the few left-leaning elements were
brought into line rather than the reverse — reveal scenes stay `text-align: center`
with body copy centred and capped at ~62ch, sticky-scene text columns are centred,
the Insight callout is centred, and every diagram's own internal title/subtitle
was re-anchored to `text-anchor="middle"` at its viewBox centre so no SVG header
clashes with the centred page copy. The competitive matrix was rebuilt as one
continuous plane (single rounded outer border + crossing axes + a tinted top-right
region) instead of four rounded quadrant boxes, and its reframe is now an explicit
`Did I do it? → Did I do my best to…?` contrast. Principles captured in
*Layout & alignment* above and the lunch-and-learn design reference.

---

## Development

```bash
# Dev server (from repo root) — http://localhost:5173/goalgrid/
bun run --cwd apps/goalgrid dev

# Type-check + production build
bun run --cwd apps/goalgrid build

# Screenshot every scene for visual review (Playwright; dev server must be running)
task -g ui-screenshot:capture -- \
  ../onlyone-notebook/src/cmd/ui-screenshot/examples/goalgrid-pitch.json
```

---

## Sources

- `onlyone-notebook: references/features/goalgrid-pitch.md` — design spec & quality bar
- `onlyone-notebook: references/lunch-and-learn-how-we-use-ai.md` — evidence-based presentation design
- [Pitch deck design best practices 2026 — OGS Capital](https://ogscapital.com/article/pitch-deck-design-best-practices-2026/)
- [The 10/20/30 rule — Guy Kawasaki](https://guykawasaki.com/the_102030_rule/)
- [Alignment in design — UXPin](https://www.uxpin.com/studio/blog/alignment-in-design-making-text-and-visuals-more-appealing/) · [UI grids — UXPin](https://www.uxpin.com/studio/blog/ui-grids-how-to-guide/)
- [Visual hierarchy](https://ixdf.org/literature/topics/visual-hierarchy) · [Law of proximity — IxDF](https://ixdf.org/literature/topics/law-of-proximity)
- [Scrollytelling guide — Webflow](https://webflow.com/blog/scrollytelling-guide) · [What great scrollytelling looks like — Flourish](https://flourish.studio/blog/scrollytelling-examples/)

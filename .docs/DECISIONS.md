# Decisions

Reasons and history. Newest last. Not imported at startup; read when asked.

## Decided
- 2026-08-20 **Pure static export, no backend.** Maximum performance and free hosting on any static provider.
- 2026-08-22 **Copy lives in `CONTENT`, business data in `clinic-info.ts`, tokens in `src/design-system/`.** One source of truth per kind of content; components stay presentational.
- 2026-08-22 **Only visual tokens are abstracted into `classes.ts`; layout classes stay inline.** Keeps JSX readable without premature component abstraction.
- 2026-08-25 **Raw SVG icons only; `lucide-react` removed.** Smaller client bundle for a static export.
- 2026-08-25 **Native `<img>` with explicit `width`/`height`.** `next/image` optimization is unavailable under `output: 'export'`; dimensions prevent layout shift.
- 2026-10-23 **Documentation moved to the `_starter` structure** (`.docs/`, `.agents/`, `.claude/commands/`). `.agent/` kept in place until the owner approves removal.
- 2026-10-23 **`agent-rules.md` and `README.md` reconciled with the code** (Next.js 16, Tailwind v4, `next.config.ts`, `src/design-system/`, native `<img>`, no `next/image`). Code wins over docs.
- 2026-10-23 **`.docs/` and `.claude/` are tracked; `.agents/logs/` stays private (git-ignored),** matching the earlier rule for `.agent/.logs/`.

- 2026-10-23 **Production domain is `animalecia.vet.br`, hosted on Cloudflare with auto-deploy from `main`.** Canonical URLs, sitemap and JSON-LD must use this domain.
- 2026-10-23 **TikTok handle is `@animalecia.vet`** (code is right; the old `ui-spec.md` entry `@animal.cia` is outdated).
- 2026-10-23 **Scope stays small.** This is a free project for the owner's mother: prefer high-return, low-effort items; analytics beyond Cloudflare Web Analytics is decided on effort versus return.

- 2026-10-23 **Easy to edit and reusable as a template is a key requirement.** Cloning the repo and editing mostly constants and design-system must produce a new business site. Shapes every refactor: data in constants, components generic.
- 2026-10-23 **Partners are a generic list, PetLife first.** PetLife is an animal health plan provider in partnership with the clinic; future partnerships are new entries.

- 2026-10-23 **Single long-lived branch (`chore/project-cleanup-refactor-upgrade`) for the whole cleanup, refactor and upgrade.** The site is non-critical and has no sensitive data; a few hours or days of a broken deploy is acceptable. Roadmap: `.agent/project-roadmap.md`.

- 2026-12-19 **`www.animalecia.vet.br` redirects (301) to `https://animalecia.vet.br`.** The apex is the single canonical host; `www` is a proxied placeholder DNS record (`AAAA 100::`) plus a Cloudflare redirect rule on the hostname, keeping the path and query string. Domain is registered at registro.br with DNS on Cloudflare.

- 2026-12-19 **Site v2 on one branch (`feat/site-v2`, renamed) with one PR**, built in reviewed checkpoints (CP1–CP15). SEO comes before visual work.
- 2026-12-19 **Site content limits (owner):** no prices, price range or service detail (such as vaccine types); no team members besides Dra. Lila; emergencies not marketed and the clinic is never called a hospital; exotic animals kept low-key; no grooming, home visits or pet food claims. "+30 anos" is Dra. Lila's career.
- 2026-12-19 **Services keep the zigzag layout** (owner preference); polished, not replaced. The dinosaur QR code stays.
- 2026-12-19 **framer-motion removed.** Scroll reveal is CSS (`[data-reveal]` in `theme.css`) plus one client `RevealObserver`; less main-thread work on mobile, same look, visible without JS.
- 2026-12-19 **Responsive images are manual `-600.webp` variants** listed in the `IMAGES` manifest; `StaticImage` builds `srcset`.
- 2026-12-19 **Node 24 everywhere, pinned in `.nvmrc`.** Node 20 reached end of life in April 2026 and Lighthouse CI needs 22.19 or newer.
- 2026-12-19 **CI gates:** lint, type-check, static build, a dependency-free smoke test and Lighthouse CI (Accessibility, SEO, Best Practices must be 100; Performance warns below 70). Reports stay as run artifacts, never public storage.
- 2026-12-19 **No floating mobile WhatsApp button (UI-03):** the fixed mobile header already has one.
- 2026-12-19 **Major upgrades deferred:** ESLint 10 and TypeScript 7 need their own migration.

## Open
- Remove `.agent/` (rules, roadmap, ui-spec, `.logs`) after review? Contents were folded or linked, originals kept.
- Google Business Profile is managed by the owner's brother; access to be requested (SEO-05).
- PetLife content, logo permission and wording still needed from the owner's mother (PLF-03).

## Ideas (not decided)

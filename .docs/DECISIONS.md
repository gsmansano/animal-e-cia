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

## Open
- Remove `.agent/` (rules, roadmap, ui-spec, `.logs`) after review? Contents were folded or linked, originals kept.
- Google Business Profile is managed by the owner's brother; access to be requested (SEO-05).
- PetLife content, logo permission and wording still needed from the owner's mother (PLF-03).
- Status of Milestone 5 steps (hero carousel, final copy, Lighthouse run): TBD.

## Ideas (not decided)

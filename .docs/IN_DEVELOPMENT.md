# In development

Updated: 2026-12-19. Work in flight only; loaded every session, keep it short.
Backlog: `BACKLOG.md` (read only when asked).

## In progress
- Project cleanup, refactor and upgrade on branch `chore/project-cleanup-refactor-upgrade` (single branch). Plan: `.agent/project-roadmap.md` (Phases 0-5). No code changed yet.
- Phase 0: INF-02 done. SEO-05 (Google Business Profile access) and PLF-03 (PetLife content) wait on the owner's family; status TBD.

## Next up (max 3)
- Phase 1: REF-04 (remove dead code).
- Phase 1: REF-01, REF-02, REF-03 (icons and `WhatsAppButton`, Footer duplicate DOM, `Reveal` wrapper).
- Phase 0 leftovers: SEO-05, PLF-03 (owner-side, in parallel).

## Blocked
- None.

## Done recently
- 2026-12-19: INF-02 Cloudflare check done; `www` now redirects (301) to the apex.
- 2026-10-23: documentation migrated to the `_starter` structure, code scan and SEO audit, scored backlog, phased roadmap.
- 2026-08-25: GitHub Actions CI, README CI/CD section, QA phases 1 and 2.

## Repo state
- `chore/project-cleanup-refactor-upgrade`: docs-only commits ahead of `main`, not pushed.
- Latest log: `.agents/logs/2026-12-19.md`.

## Active risks
- Every merge to `main` goes live automatically on https://animalecia.vet.br/ via Cloudflare.
- Cloudflare builds use their default Node version while CI uses Node 20 (INF-03, low risk).

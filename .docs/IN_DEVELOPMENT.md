# In development

Updated: 2026-12-19. Work in flight only; loaded every session, keep it short.
Backlog: `BACKLOG.md` (read only when asked). Owner-side tasks: `OWNER_TASKS.md`.

## In progress
- Site v2 on branch `feat/site-v2` (renamed from `chore/project-cleanup-refactor-upgrade`), one PR at the end. SEO first, then UI/UX. Plan with review checkpoints: `.agent/project-roadmap.md`.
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
- `feat/site-v2`: docs commits plus REF-04 (`c3dbe46`) ahead of `main`, not pushed.
- Latest log: `.agents/logs/2026-12-19.md`.

## Active risks
- The 2026-10-23 code scan, SEO audit and backlog were written against a stale local `main` (before PR #1: "Animais Exóticos" service and logo watermark). `origin/main` was merged into `feat/site-v2` on 2026-12-19; backlog items that say "8 services" mean 9.
- Every merge to `main` goes live automatically on https://animalecia.vet.br/ via Cloudflare.
- Cloudflare builds use their default Node version while CI uses Node 20 (INF-03, low risk).

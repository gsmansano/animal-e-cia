# In development

Updated: 2026-12-19. Work in flight only; loaded every session, keep it short.
Backlog: `BACKLOG.md` (read only when asked). Owner-side tasks: `OWNER_TASKS.md`.

## In progress
- Site v2 PR from `feat/site-v2` to `main`: CP1–CP15 of `.agent/project-roadmap.md` done; waiting on review and merge. Merging deploys to production.

## Next up (max 3)
- After merge: check the Cloudflare build log shows Node 24 (INF-03), run PageSpeed Insights on the live site, submit the sitemap in Search Console (`OWNER_TASKS.md` section 2).
- Owner-side: SEO-05 (Google Business Profile access), PLF-03 (PetLife content), ANA-01 (Cloudflare Web Analytics); status TBD.
- Then: PLF-01/PLF-02 partners section once PLF-03 arrives; TPL-04/TPL-05 template work.

## Blocked
- PLF-01/PLF-02 wait on PLF-03 content from the owner's family.

## Done recently
- 2026-12-19: site v2 on `feat/site-v2`: REF-01 to REF-09, SEO-01 to SEO-04 and SEO-06 to SEO-09, TPL-01 to TPL-03, UI-02, FAQ section, visual polish, accessibility and performance pass, Node 24 CI with smoke test and Lighthouse CI.
- 2026-12-19: INF-02 Cloudflare check done; `www` now redirects (301) to the apex.
- 2026-10-23: documentation migrated to the `_starter` structure, code scan and SEO audit, scored backlog, phased roadmap.

## Repo state
- `feat/site-v2`: pushed, PR open to `main` (all v2 work plus `origin/main` merged in).
- Latest log: `.agents/logs/2026-12-19-2.md`.

## Active risks
- Every merge to `main` goes live automatically on https://animalecia.vet.br/ via Cloudflare; the v2 PR changes the whole site.
- Cloudflare should pick Node 24 from `.nvmrc`; not yet confirmed on a real build (INF-03).
- Lighthouse CI asserts Accessibility, SEO and Best Practices at 100 on GitHub runners; first run on the PR may need threshold tuning.

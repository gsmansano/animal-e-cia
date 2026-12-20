# Backlog

Read only when asked. Score: 1 Critical, 2 Urgent, 3 Important, 4 Later.
Items scored 1–2 appear twice: in the board and in their group.
Rule: finished items are never deleted; move them to DONE at the bottom with the date.
Format: ID | score | task [effort S/M/L] | Code, Docs or Ops. Reasons live in `DECISIONS.md`.
Effort: S = under an hour, M = a session, L = several sessions. This is a free gift project: prefer high return for low effort.
Source: code scan and SEO audit of 2026-10-23, plus owner requests. Scores marked TBD are not confirmed by the owner.
Production site: https://animalecia.vet.br/ (Cloudflare, auto-deploys from `main`).

## Board (scores 1–2)
- None open. See DONE.

## SEO
- SEO-05 | 3 | Google Business Profile: the owner's brother manages it. Request manager access. Make name, address, phone and hours identical to `clinic-info.ts`; add a reviews link to the site once it has reviews [S] | Ops

## Code quality (REF)

## UI improvements (UI)
- UI-01 | 4 | General UI tweaks: small style improvements to be listed by the owner over time; none are blockers [M] | Code
- UI-03 | 4 | Sticky WhatsApp button on mobile [S] | Code. Skipped in v2: the fixed mobile header already has a WhatsApp button; revisit only if analytics show the need
- UI-04 | 4 | Emergency/urgency messaging ("atendemos urgências?") once the clinic confirms the policy [S] | Code
- UI-05 | 4 | Social proof strip (reviews), depends on SEO-05 [M] | Code

## Partners (PLF)
First partner: PetLife, an animal health plan provider that has a partnership with the clinic. The section must be generic so a future partnership is just a new entry.
- PLF-01 | 3 | `PARTNERS` list in constants with an interface (name, logo, short description, link, CTA label); the section hides when the list is empty [S] | Code
- PLF-02 | 3 | Partners section component and nav link, using the list from PLF-01 [M] | Code
- PLF-03 | 3 | PetLife content from the owner's mother: logo and permission to use it, plan wording, link or WhatsApp message, anything legally sensitive about health plan claims [S] | Docs

## Reusable template (TPL)
Key requirement: clone the folder, change mostly `src/constants/` and `src/design-system/` (plus images in `public/`), and get a new site for a different business. Editing the site must stay easy.
- TPL-04 | 3 | Sections configured from constants (enable, disable, order), so a business without a team or partners section just turns it off [M] | Code
- TPL-05 | 3 | "Rebrand checklist" in the README: files to edit, images to replace, domain, Cloudflare and CI steps [S] | Docs
- TPL-06 | 4 | Rebrand dry run: clone as a fake business and confirm only constants, design-system and `public/` change; add a grep check that business names and numbers appear nowhere else [S] | Code
- TPL-07 | 4 | Mark the GitHub repo as a template repository [S] | Ops

## Analytics (ANA)
Decide with effort versus return in mind. The aim is to know whether the site brings leads, not to build a dashboard.
- ANA-01 | 3 | Cloudflare Web Analytics: free, cookie-less, no banner needed; the site is already on Cloudflare. Return: visits and top pages. Effort: S (a toggle or one script tag) [S] | Ops
- ANA-02 | 4 | WhatsApp/Instagram click tracking (custom events). Return: the only way to count leads. Effort: M, needs a tool beyond ANA-01 (for example Plausible or GA4) and possibly a consent notice. Decide after ANA-01 shows real traffic [M] | Code

## Infrastructure (INF)
- INF-03 | 4 | Cloudflare build consistency: Node 24 pinned in `.nvmrc` (2026-12-19); confirm the Cloudflare build log uses it, set `NODE_VERSION` only if not; optionally switch the build command from `npx next build` to `npm run build` [S] | Ops

## DONE
- INF-01 | 2026-08-25 | GitHub Actions CI: lint, type-check and static export build | Code
- DOC-01 | 2026-10-23 | Migrate documentation to the `_starter` structure | Docs
- DOC-02 | 2026-10-23 | Reconcile `README.md` and `.agent/agent-rules.md` with the code | Docs
- INF-02 | 2026-12-19 | Cloudflare setup confirmed: build output `out`, auto-deploy from `main`, HTTP to HTTPS redirect; `www` added (proxied DNS record + 301 redirect rule to apex) | Ops
- SEO-01 | 2026-12-19 | `metadataBase`, canonical, `robots.ts`, `sitemap.ts` | Code
- SEO-02 | 2026-12-19 | Fix JSON-LD: wrong image path, add `url`, `sameAs`, `areaServed`, `hasMap` | Code
- SEO-03 | 2026-12-19 | H1 with the target keywords ("veterinário", "Brumado") | Code
- SEO-04 | 2026-12-19 | Open Graph / Twitter image, `og:url`, favicon set (WhatsApp previews) | Code
- SEO-06 | 2026-12-19 | Keyword-aware service titles ("Consulta veterinária em Brumado") and descriptive image `alt` text | Code
- SEO-07 | 2026-12-19 | Load a single logo image (`<picture>`) instead of two eager `fetchPriority="high"` images | Code
- SEO-08 | 2026-12-19 | FAQ section `#duvidas` (7 questions from the clinic) with FAQPage schema | Code
- SEO-09 | 2026-12-19 | Remove the ignored `keywords` meta | Code
- REF-01 | 2026-12-19 | Extract `src/components/icons/` (WhatsApp x3, Instagram x4, TikTok x4, phone, pin, chevron) and a `WhatsAppButton`; make social links data-driven | Code
- REF-02 | 2026-12-19 | Footer renders socials and copyright twice (mobile and desktop): render once and restyle with CSS | Code
- REF-03 | 2026-12-19 | Reveal wrapper, server components; framer-motion later replaced by CSS reveal | Code
- REF-04 | 2026-12-19 | Remove dead code: `hero.imagePlaceholder`, `footer.sections/subtext/qrCode`, `SECTION.header.wrapper`, unused type imports, redundant `slate` block in `colors.ts` | Code
- REF-05 | 2026-12-19 | Move hardcoded copy and `aria-label`/`alt` texts into `CONTENT`; replace hex values with tokens; hoist repeated classes (part of TPL) | Code
- REF-06 | 2026-12-19 | Tailwind v4 `@theme` in CSS; delete `tailwind.config.ts`, `colors.ts`, `typography.ts` | Code
- REF-07 | 2026-12-19 | Small fixes: `inline-flex` base button (drop `!inline-flex`), stable list keys, footer year, per-member About image, rename "placeholder" classes, tsconfig target and `allowJs`, `typecheck` script, `engines` | Code
- REF-08 | 2026-12-19 | Done as a dependency-free Node smoke test (`scripts/smoke-test.mjs`) instead of Playwright, plus Lighthouse CI | Code
- REF-09 | 2026-12-19 | Minor updates (Next 16.5.3, React 19.3.1, Tailwind 4.3.5), npm audit 0; CI on Node 24 (Node 20 is end of life); ESLint 10 and TypeScript 7 deferred | Code
- UI-02 | 2026-12-19 | WhatsApp links with a prefilled message, plus a `tel:` link | Code
- TPL-01 | 2026-12-19 | Single source of truth for business data: everything business-specific comes from constants; `layout.tsx` metadata and JSON-LD derive from it | Code
- TPL-02 | 2026-12-19 | Image manifest in constants (src, alt, width, height) instead of names tied to array order (`service-${index}.webp`); swapping an image means replacing a file and editing one entry | Code
- TPL-03 | 2026-12-19 | Rebrand by tokens only: colors and fonts in `src/design-system/`; no hex in classes or shadows (see REF-05, REF-06) | Code

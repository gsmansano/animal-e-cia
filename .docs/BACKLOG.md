# Backlog

Read only when asked. Score: 1 Critical, 2 Urgent, 3 Important, 4 Later.
Items scored 1–2 appear twice: in the board and in their group.
Rule: finished items are never deleted; move them to DONE at the bottom with the date.
Format: ID | score | task [effort S/M/L] | Code, Docs or Ops. Reasons live in `DECISIONS.md`.
Effort: S = under an hour, M = a session, L = several sessions. This is a free gift project: prefer high return for low effort.
Source: code scan and SEO audit of 2026-10-23, plus owner requests. Scores marked TBD are not confirmed by the owner.
Production site: https://animalecia.vet.br/ (Cloudflare, auto-deploys from `main`).

## Board (scores 1–2)
- SEO-01 | 2 | `metadataBase`, canonical, `robots.ts`, `sitemap.ts` [S] | Code
- SEO-02 | 2 | Fix JSON-LD: wrong image path, add `url`, `sameAs`, `areaServed`, `hasMap` [S] | Code
- SEO-03 | 2 | H1 with the target keywords ("veterinário", "Brumado") [S] | Code
- SEO-04 | 2 | Open Graph / Twitter image, `og:url`, favicon set (WhatsApp previews) [S] | Code
- UI-02 | 2 | WhatsApp links with a prefilled message, plus a `tel:` link [S] | Code
- TPL-01 | 2 | Single source of truth for business data: everything business-specific comes from constants; `layout.tsx` metadata and JSON-LD derive from it [M] | Code
- REF-05 | 2 | Move hardcoded copy and `aria-label`/`alt` texts into `CONTENT`; replace hex values with tokens; hoist repeated classes (part of TPL) [M] | Code

## SEO
- SEO-01 | 2 | `metadataBase` (https://animalecia.vet.br), canonical, `app/robots.ts`, `app/sitemap.ts` [S] | Code
- SEO-02 | 2 | Fix JSON-LD (`VeterinaryCare`): image path points to a missing `hero.webp` and the old domain; add `url`, `sameAs` (Instagram, TikTok), `areaServed`, `hasMap`, `priceRange` if confirmed [S] | Code
- SEO-03 | 2 | H1 with "veterinário" and "Brumado", e.g. keep the warm tone but name the city and the service [S] | Code
- SEO-04 | 2 | `og:image` (1200x630), `og:url`, Twitter card, full favicon set [S] | Code
- SEO-05 | 3 | Google Business Profile: the owner's brother manages it. Request manager access. Make name, address, phone and hours identical to `clinic-info.ts`; add a reviews link to the site once it has reviews [S] | Ops
- SEO-06 | 3 | Keyword-aware service titles ("Consulta veterinária em Brumado") and descriptive image `alt` text [M] | Code
- SEO-07 | 3 | Load a single logo image (`<picture>`) instead of two eager `fetchPriority="high"` images [S] | Code
- SEO-08 | 4 | FAQ block (urgências, vacinas, horários) with FAQ schema [M] | Code
- SEO-09 | 4 | Remove the ignored `keywords` meta [S] | Code

## Code quality (REF)
- REF-01 | 3 | Extract `src/components/icons/` (WhatsApp x3, Instagram x4, TikTok x4, phone, pin, chevron) and a `WhatsAppButton`; make social links data-driven [M] | Code
- REF-02 | 3 | Footer renders socials and copyright twice (mobile and desktop): render once and restyle with CSS [S] | Code
- REF-03 | 3 | `Reveal` wrapper for the repeated framer-motion props (about 12 copies); then make sections server components, keep `"use client"` only where needed (Header menu, Reveal) [M] | Code
- REF-04 | 3 | Remove dead code: `hero.imagePlaceholder`, `footer.sections/subtext/qrCode`, `SECTION.header.wrapper`, unused type imports, redundant `slate` block in `colors.ts` [S] | Code
- REF-05 | 2 | Move hardcoded copy and `aria-label`/`alt` texts into `CONTENT`; replace hex values in shadows with tokens; hoist the repeated `h2` class and use `GLOBAL.container` everywhere [M] | Code
- REF-06 | 4 | Tailwind v4 `@theme` in CSS; delete `tailwind.config.ts`, `colors.ts`, `typography.ts` [M] | Code
- REF-07 | 4 | Small fixes: `inline-flex` base button (drop `!inline-flex`), stable list keys, footer year, per-member About image, rename "placeholder" classes, tsconfig target and `allowJs`, `typecheck` script, `engines` [S] | Code
- REF-08 | 4 | Playwright smoke test and Lighthouse CI in the pipeline [M] | Code
- REF-09 | 4 | Dependency check (`npm outdated`) and CI Node 20 → 22 [S] | Code

## UI improvements (UI)
- UI-01 | 4 | General UI tweaks: small style improvements to be listed by the owner over time; none are blockers [M] | Code
- UI-02 | 2 | WhatsApp links with a prefilled message (`?text=`), plus a `tel:` link next to the number [S] | Code
- UI-03 | 3 | Sticky WhatsApp button on mobile [S] | Code
- UI-04 | 4 | Emergency/urgency messaging ("atendemos urgências?") once the clinic confirms the policy [S] | Code
- UI-05 | 4 | Social proof strip (reviews), depends on SEO-05 [M] | Code

## Partners (PLF)
First partner: PetLife, an animal health plan provider that has a partnership with the clinic. The section must be generic so a future partnership is just a new entry.
- PLF-01 | 3 | `PARTNERS` list in constants with an interface (name, logo, short description, link, CTA label); the section hides when the list is empty [S] | Code
- PLF-02 | 3 | Partners section component and nav link, using the list from PLF-01 [M] | Code
- PLF-03 | 3 | PetLife content from the owner's mother: logo and permission to use it, plan wording, link or WhatsApp message, anything legally sensitive about health plan claims [S] | Docs

## Reusable template (TPL)
Key requirement: clone the folder, change mostly `src/constants/` and `src/design-system/` (plus images in `public/`), and get a new site for a different business. Editing the site must stay easy.
- TPL-01 | 2 | Single source of truth for business data: name, domain, metadata, SEO text, structured hours, map embed URL, social links, JSON-LD fields. `layout.tsx`, `sitemap`, `robots` and the schema derive from constants; hours are structured once and rendered as text and as schema [M] | Code
- TPL-02 | 3 | Image manifest in constants (src, alt, width, height) instead of names tied to array order (`service-${index}.webp`); swapping an image means replacing a file and editing one entry [M] | Code
- TPL-03 | 3 | Rebrand by tokens only: colors and fonts in `src/design-system/`; no hex in classes or shadows (see REF-05, REF-06) [M] | Code
- TPL-04 | 3 | Sections configured from constants (enable, disable, order), so a business without a team or partners section just turns it off [M] | Code
- TPL-05 | 3 | "Rebrand checklist" in the README: files to edit, images to replace, domain, Cloudflare and CI steps [S] | Docs
- TPL-06 | 4 | Rebrand dry run: clone as a fake business and confirm only constants, design-system and `public/` change; add a grep check that business names and numbers appear nowhere else [S] | Code
- TPL-07 | 4 | Mark the GitHub repo as a template repository [S] | Ops

## Analytics (ANA)
Decide with effort versus return in mind. The aim is to know whether the site brings leads, not to build a dashboard.
- ANA-01 | 3 | Cloudflare Web Analytics: free, cookie-less, no banner needed; the site is already on Cloudflare. Return: visits and top pages. Effort: S (a toggle or one script tag) [S] | Ops
- ANA-02 | 4 | WhatsApp/Instagram click tracking (custom events). Return: the only way to count leads. Effort: M, needs a tool beyond ANA-01 (for example Plausible or GA4) and possibly a consent notice. Decide after ANA-01 shows real traffic [M] | Code

## Infrastructure (INF)
- INF-03 | 4 | Cloudflare build consistency: pin `NODE_VERSION` (CI uses 20, Cloudflare uses its v3 default) and optionally switch the build command from `npx next build` to `npm run build` [S] | Ops

## DONE
- INF-01 | 2026-08-25 | GitHub Actions CI: lint, type-check and static export build | Code
- DOC-01 | 2026-10-23 | Migrate documentation to the `_starter` structure | Docs
- DOC-02 | 2026-10-23 | Reconcile `README.md` and `.agent/agent-rules.md` with the code | Docs
- INF-02 | 2026-12-19 | Cloudflare setup confirmed: build output `out`, auto-deploy from `main`, HTTP to HTTPS redirect; `www` added (proxied DNS record + 301 redirect rule to apex) | Ops

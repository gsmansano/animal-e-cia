# Architecture

Stable, project-wide. One line per rule. `[built]` = in the code today; `[target]` = decided, not built yet.
Reasons and history: `DECISIONS.md` (read on demand). Code is the source of truth; flag any disagreement.

## Product
- [built] Static single-page landing site for the Animal & Cia veterinary clinic in Brumado, BA, focused on local SEO and accessibility.
- [built] Sections: Header, Hero, Services (`#servicos`), About (`#sobre`), Location (`#localizacao`), FAQ (`#duvidas`), Contact and Footer (`#contato`). Blueprint and clinic data: `.agent/ui-spec.md`.

## Topology and hosting
- [built] Single repo, public on GitHub. Branch `main`.
- [built] GitHub Actions (`.github/workflows/ci.yml`) on Node 24 (`.nvmrc`) runs lint, type-check, the static export build, a smoke test (`scripts/smoke-test.mjs`) and Lighthouse CI (`lighthouserc.json`).
- [built] Hosting on Cloudflare, serving the `/out` export at https://animalecia.vet.br/. Every update to `main` is picked up and published automatically. Domain registered at registro.br, DNS on Cloudflare; `www` redirects (301) to the apex.

## Frontend / Modules
- [built] Next.js App Router with `output: 'export'` and `images.unoptimized: true`. No backend, API routes, database or runtime server code.
- [built] TypeScript strict, zero `any`. Tailwind CSS v4. No animation library: scroll reveal is CSS plus one IntersectionObserver.
- [built] Components live in `src/components/<section>/`: about, contact, hero, layout, location, seo, services. Shared pieces: `icons/` (raw SVG icons), `ui/` (`WhatsAppButton`, `SocialLinks`, `Reveal`, `RevealObserver`, `StaticImage`, `BackToTopButton`) and `src/hooks/`.
- [built] Sections and `Reveal` are server components; `"use client"` only in `Header` (with `useActiveSection`), `RevealObserver` and `BackToTopButton`.
- [built] All UI copy lives in the `CONTENT` constant in `src/constants/content.ts`. Business data (address, WhatsApp, hours) lives in `src/constants/clinic-info.ts`. Never hardcode copy in components.
- [built] Global constants are typed with explicit interfaces from `src/types/index.ts`, not just `as const`.
- [built] Design tokens (colors, fonts, shadows) are Tailwind v4 `@theme` variables in `src/design-system/theme.css`; reusable Tailwind class strings live in `src/design-system/classes.ts`. No arbitrary hex values in components.
- [built] Only visual tokens go into `classes.ts`. Structural layout classes (grid, flex, margins, padding) stay inline in the JSX.
- [built] Tailwind is written mobile-first (`md:`, `lg:`, `xl:` to scale up).
- [built] Icons are raw inline SVGs. `lucide-react` and other icon libraries are banned.
- [built] Images use native `<img>` through `StaticImage` with explicit `width`/`height`, manual `.webp` assets and manual `-600.webp` variants for `srcset`, all listed in the `IMAGES` manifest. Do not rely on `next/image` optimization.
- [built] Local SEO through a JSON-LD `@graph` (VeterinaryCare, WebSite, FAQPage) in `LocalBusinessSchema.tsx`, metadata from `constants/seo.ts` in `layout.tsx`, `robots.ts`, `sitemap.ts`, `lang="pt-BR"`.

- [target] Reusable template: a new business site is made by changing mostly `src/constants/` and `src/design-system/` (plus images in `public/`). No business-specific text, number, URL or color outside those folders. Not met yet; see TPL items in `BACKLOG.md`.
- [target] Partnerships (first: PetLife) are entries in a generic `PARTNERS` list in constants; the section hides when the list is empty.

## Data
- [built] No user data, forms, cookies or analytics. Everything shipped is public clinic information.

## Security and privacy
- [built] No secrets in the project. `.env*` stays ignored.
- [built] Accessibility: semantic HTML5 landmarks, valid heading hierarchy, descriptive `aria-label` on interactive elements.
- [built] Lighthouse: Accessibility, Best Practices and SEO at 100, enforced in CI. [target] Mobile performance as high as Next.js allows (73–74 on the local build).

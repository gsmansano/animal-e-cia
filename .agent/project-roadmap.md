# Animal & Cia Landing Page - Roadmap

Current plan: site v2, derived from `.docs/BACKLOG.md` (IDs refer to it; scores and effort live there). Single branch `feat/site-v2` (renamed from `chore/project-cleanup-refactor-upgrade`), shipped as one PR. Every merge to `main` publishes to https://animalecia.vet.br/ through Cloudflare.

Priorities, in order: SEO above anything, then UI/UX polish, then template reuse. The site has no backend, so v2 is mostly SEO, UI and UX.

Key requirement: the site stays easy to edit and reusable as a template. A new business site should need changes mostly in `src/constants/`, `src/design-system/` and `public/`.

Working rules for v2:
- Stop at every checkpoint (CP) for the owner's review; one commit per approved checkpoint.
- Every checkpoint passes lint, `tsc --noEmit` and `npm run build`; visual checkpoints include before/after screenshots.
- Brand colors stay (pink, dark green, light green); only lighter and darker shades are added.
- Services keep the zigzag layout (the owner's mother likes it); polish only.
- Copy may change for SEO; all copy stays in `CONTENT`. `clinic-info.ts`, `next.config.ts`, `.github/workflows/` and dependencies still need approval first.

## Phase 0 - Quick confirmations (no code, in parallel)
- INF-02: done.
- SEO-05: Google Business Profile access (owner side).
- PLF-03: PetLife logo, permission, wording and link (owner side).

## Phase 1 - Cleanup foundation
- REF-04: remove dead code (done, `c3dbe46`).
- CP1: REF-01 icons and `WhatsAppButton`, REF-02 Footer renders once.
- CP2: REF-03 `Reveal` wrapper (respects `prefers-reduced-motion`), sections become server components (less JS, better Core Web Vitals).

## Phase 2 - Single source of truth
- CP3: REF-06 tokens in Tailwind v4 `@theme` (brand shades, radii, shadows), REF-05 hex values out of classes, repeated `h2` hoisted.
- CP4: TPL-01 business data in constants (site URL, structured hours, socials, map), REF-05 copy, `alt` and `aria-label` text into `CONTENT`, TPL-02 image manifest.

## Phase 3 - Technical SEO
- CP5: SEO-01 `metadataBase`, canonical, `robots.ts`, `sitemap.ts`; SEO-09 remove `keywords` meta; full metadata derived from constants.
- CP6: SEO-02 JSON-LD (`VeterinaryCare`) built from constants: `url`, `sameAs`, `areaServed`, `hasMap`, `geo`, `openingHoursSpecification`.
- CP7: SEO-04 OG/Twitter image (1200x630) and favicon set; SEO-07 single logo image; hero LCP preload and font loading check.

## Phase 4 - On-page SEO content (owner reviews the copy)
- CP8: SEO-03 keyword H1 ("veterinário em Brumado"), SEO-06 keyword-aware service titles and descriptive `alt` text, section intros that name the city.
- CP9: SEO-08 FAQ block with `FAQPage` schema (answers confirmed by the clinic).
- Decision for the owner: one static page per service (e.g. `/servicos/vacinas`) for more long-tail search reach. Not planned yet.

## Phase 5 - Visual upgrade
- CP10: visual base (type scale, section spacing, soft brand backgrounds, optional wave dividers) and Hero (trust chips with hours and address, "Ver serviços" link, softer image frame).
- CP11: Services zigzag polish (token shadows, icon or number per service, tighter rhythm on mobile) and About (role label, credential badges).
- CP12: Location bento (map, address, hours, "Como chegar") and Contact band with UI-02 prefilled WhatsApp message and `tel:` link.
- CP13: Header active-section indicator and mobile drawer; UI-03 sticky WhatsApp button on mobile.

## Phase 6 - Quality and release
- CP14: REF-07 small fixes; accessibility pass (contrast, focus states, landmarks); Lighthouse run on the build.
- CP15: optional with approval: REF-09 CI Node 22, REF-08 smoke test and Lighthouse CI. Then open the v2 PR.

## Later (after v2)
- PLF-01, PLF-02 partners (after PLF-03); TPL-04 to TPL-07; ANA-01, ANA-02; UI-01, UI-04, UI-05 (after SEO-05).

---

# History: completed milestones (original roadmap)

### Milestone 1 - Preflight & Architecture (The Foundation)

- **Step 1:** Create the AI workspace: /.agent and /.agent/.logs.
- **Step 2:** Initialize the local Git repository, create the .gitignore file (to protect our logs), and set up the public GitHub repository.
- **Step 3:** Initialize the Next.js App Router project (TypeScript, Tailwind, ESLint) in the current directory.
- **Step 4:** Strip out all default Next.js boilerplate.
- **Step 5:** Create the core application directory structure (/design-system, /components, /constants, etc.).

### Milestone 2 - The Custom Chassis (Design System & Core Shell)

- **Step 1:** Define the clinic's design tokens (colors, typography, spacing) inside the `/design-system` folder.
- **Step 2:** Configure `tailwind.config.ts` to strictly consume those custom tokens, ensuring a single source of truth for all styles.
- **Step 3:** Install Framer Motion and create reusable global animation wrappers (e.g., a fade-in-up component) inside `/components`.
- **Step 4:** Implement localized Next.js Metadata in `layout.tsx` for core SEO.
- **Step 5:** Build a bespoke, responsive Header/Navbar (e.g., sticky or transparent-to-solid on scroll).
- **Step 6:** Build the base Footer containing standard copyright and quick links.

### Milestone 2.5 - Design System Refactoring

- **Step 1:** Update roadmap and agent rules.
- **Step 2:** Create `src/design-system/classes.ts` for centralizing UI string constants.
- **Step 3:** Refactor Header and Footer (and any other necessary files) components to use these centralized classes.

### Milestone 3 - Premium Frontpage Assembly (The UI)

- **Step 1:** Build the **Hero Section**: Implement an asymmetrical layout with a strong CTA and Framer Motion animations.
- **Step 2:** Build the **Services Section**: Map over strictly-typed data to generate a custom, alternating zig-zag layout.
- **Step 3:** Build the **About Us Section**: Implement a scalable team array focusing on a warm founder profile design.
- **Step 4:** Build the **Location Section**: Implement a bento-box layout with business hours, a direct routing CTA, and an embedded Google Map.
- **Step 5:** Verify the **Footer & Contact**: Ensure the pre-built footer integrates properly with the new design system classes.

### Milestone 3.5 - Architecture Refactor & Audit Remediation

- **Step 1:** Documentation Sync (Updating rules/constraints).
- **Step 2:** Enforce Type Contracts (Strict TS interfaces for constants).
- **Step 3:** De-abstract Structural Tailwind (Move layout classes back to JSX).
- **Step 4:** Accessibility (a11y) Patch (ARIA attributes for interactive UI).
- **Step 5:** Static Image Prep (Prepare img tags for `output: 'export'`).

### Milestone 4 - Infrastructure Core & Local SEO

- **Step 1:** Local SEO (JSON-LD) Injection
- **Step 2:** Static Export Configuration
- **Step 3:** Dead Code & Project Audit

### Milestone 5 - Brand Identity, UI Polish & Finalization

- **Step 1:** Header Overhaul (Implement `Animal e Cia Logo Horizontal sem centro.png` for desktop and `Animal e Cia Logo Coração.png` for mobile).
- **Step 2:** Global CTA Standardization (Update all primary buttons to "Fale com a gente!" paired with a WhatsApp icon).
- **Step 3:** Color System Enforcement (Apply the "White Buffer Rule," alternate clean off-white backgrounds, and enforce strict data/presentation architecture in constants).
- **Step 4:** Footer Restructure (Shrink the footer to be lean, simple, and compact, featuring only logo, copyright, and pure SVG socials).
- **Step 5:** Section-by-Section Polish
  - _Services:_ Reduce vertical padding to shorten the section and implement a soft border/shadow structure for the images.
  - _Location:_ Add "Como chegar" instructional text and reorganize the operating hours for a cleaner view.
  - _Hero:_ Explore a cooler layout, potentially implementing a smooth image carousel.
- **Step 6:** Final Copywriting (Review and finalize all text content across every section, ensuring it is all centralized in `constants`).
- **Step 7:** Codebase Cleanup & Lighthouse Polish (Run a final code sweep to remove unused files/trash, verify all final WebP assets, and run the ultimate 100/100 Lighthouse performance audit).

### Milestone 6 - CI/CD & Production Deployment

- **Step 1:** Continuous Integration (GitHub Actions for automated linting and type-checking).
- **Step 2:** Production Deployment (Connect repository to Cloudflare Pages for static export).
- **Step 3:** Domain & DNS Configuration (Connect production domain and verify SSL).

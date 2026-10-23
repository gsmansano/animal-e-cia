# Animal & Cia Landing Page - Roadmap

Current plan, derived from `.docs/BACKLOG.md` (IDs refer to it; scores and effort live there). Single branch: `chore/project-cleanup-refactor-upgrade`. The site is non-critical and handles no sensitive data, so a temporary broken deploy is acceptable. Every merge to `main` still publishes to https://animalecia.vet.br/ through Cloudflare.

Key requirement: the site stays easy to edit and reusable as a template. A new business site should need changes mostly in `src/constants/`, `src/design-system/` and `public/`.

## Phase 0 - Quick confirmations (no code, in parallel)
- INF-02: check Cloudflare (output `out`, SSL, `www` redirect).
- SEO-05: request access to the Google Business Profile from the owner's brother.
- PLF-03: get the PetLife logo, permission, wording and link from the owner's mother.

## Phase 1 - Cleanup foundation
- REF-04: remove dead code.
- REF-01: extract icons and a `WhatsAppButton`.
- REF-02: fix the Footer's duplicated DOM.
- REF-03: `Reveal` wrapper, then server components.

## Phase 2 - Template-ready data
- TPL-01 and REF-05: single source of truth for business data; copy, `alt` text and hex values out of components.
- TPL-02: image manifest.
- TPL-03: rebrand by tokens only (with REF-06, Tailwind v4 `@theme`, if included in this pass).

## Phase 3 - SEO and conversion (the site's purpose)
- SEO-01: `metadataBase`, canonical, `robots`, `sitemap`.
- SEO-02: JSON-LD fix.
- SEO-03: keyword H1.
- SEO-04: OG image and favicon.
- UI-02: prefilled WhatsApp message and `tel:` link.
- SEO-07: single logo image.
- SEO-06: keyword-aware service titles and `alt` text.
- UI-03: sticky mobile WhatsApp button.

## Phase 4 - Features
- PLF-01, PLF-02: partners list and section, PetLife first (content depends on PLF-03).
- TPL-04: sections toggled from constants.
- ANA-01: Cloudflare Web Analytics.

## Phase 5 - Polish and later
- TPL-05: README rebrand checklist.
- TPL-06, TPL-07: rebrand dry run, GitHub template repo.
- REF-07: small fixes. REF-08: smoke test and Lighthouse CI. REF-09: dependency check.
- UI-01: general UI tweaks as the owner collects them.
- SEO-08: FAQ block. SEO-09: remove `keywords` meta.
- UI-04: emergency messaging. UI-05: social proof (after SEO-05).
- ANA-02: click tracking, decided after ANA-01 shows real traffic.

Ordering note: SEO-02 and SEO-03 are score 2 but come after Phase 2 so the schema and metadata are written once, from the single source of truth.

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

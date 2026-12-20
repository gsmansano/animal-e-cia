# Rules & Guardrails - Animal & Cia

Precedence: the code is the source of truth. Where this file disagrees with the code, the code wins; flag the difference and fix this file. Session workflow, git rules and the "ask before touching" list live in `CLAUDE.md`. Stable architecture lives in `.docs/ARCHITECTURE.md`.

## 1. Core Stack & Constraints

- **Framework:** Next.js 16 (App Router), purely static export (`output: 'export'`, `images.unoptimized: true`).
- **Language:** TypeScript 5, strict mode, zero `any`.
- **Styling & Motion:** Tailwind CSS v4 (CSS-first: `@theme` tokens in `src/design-system/theme.css`, imported by `globals.css`); scroll reveal is CSS (`[data-reveal]`) plus `RevealObserver`, no animation library.
- **Backend & Database:** None. No backend APIs, databases or runtime server dependencies.

## 2. Localization & Clean Code Standards

- **UI copy:** clean, warm, accessible PT-BR targeting local SEO (Brumado/BA).
- **Codebase:** 100% English for file names, directories, components, types and functions.
- **Comments:** no comments inside source files. Explain implementation details in PR descriptions, session logs or chat.

## 3. UI Architecture & Performance

- **Design system:** colors, fonts and shadows are `@theme` tokens in `src/design-system/theme.css`. No arbitrary hex values in components.
- **Class strings:** reusable visual class strings (colors, typography, buttons, wrappers) live in `src/design-system/classes.ts`. Structural layout classes (grid, flex, margins, padding) stay inline in the JSX.
- **Content dictionary:** UI text lives in the `CONTENT` constant in `src/constants/content.ts`. Business data (address, WhatsApp, hours, social) lives in `src/constants/clinic-info.ts`. Never hardcode copy in components.
- **Typing:** global constants are typed with explicit interfaces from `src/types/index.ts`, not just `as const`.
- **Accessibility:** semantic HTML5 landmarks, valid heading hierarchy (h1 → h2 → h3), descriptive `aria-label` on interactive elements, `lang="pt-BR"`.
- **Images:** native `<img>` with explicit `width` and `height`, manual `.webp` assets in `public/images/`, `loading` and `fetchPriority` set deliberately (eager and high priority above the fold, lazy elsewhere). Do not use `next/image`.
- **Icons:** raw inline SVGs only. No icon libraries (`lucide-react` was removed).
- **Mobile-first:** base classes target mobile; `md:`, `lg:`, `xl:` scale up.
- **Performance:** target Lighthouse 100/100. No unused dependencies or files.

## 4. Directory Map

```text
animal-e-cia/
├── .agent/                 # legacy agent docs (rules, roadmap, ui-spec)
├── .agents/logs/           # session logs (git-ignored)
├── .claude/commands/       # /catchup, /wrap
├── .docs/                  # IN_DEVELOPMENT, ARCHITECTURE, BACKLOG, DECISIONS
├── .github/workflows/      # ci.yml
├── public/images/          # WebP assets, QR code
├── src/
│   ├── app/                # layout.tsx, page.tsx, globals.css
│   ├── components/         # about, contact, hero, icons, layout, location, seo, services, ui
│   ├── constants/          # clinic-info.ts, content.ts
│   ├── design-system/      # classes.ts, theme.css
│   └── types/              # index.ts
├── next.config.ts
└── tsconfig.json
```

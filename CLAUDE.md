# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md
@.docs/IN_DEVELOPMENT.md
@.docs/ARCHITECTURE.md

<!-- Nota: IN_DEVELOPMENT.md e ARCHITECTURE.md são importados inteiros a cada sessão. Fique de olho no tamanho; se crescerem demais, troque o @import por um caminho simples e deixe o /catchup fazer a leitura. BACKLOG.md e DECISIONS.md NÃO são importados: leia só quando pedido. -->

## Start of every session

Work from the project root. The project commands `/catchup` and `/wrap` live in `.claude/commands/`. `IN_DEVELOPMENT.md` (work in flight, repo state, active risks) and `ARCHITECTURE.md` (project-wide architecture and rules) are imported above; run `/catchup` for a report. Read only when asked: `.docs/BACKLOG.md` (scored features and tasks) and `.docs/DECISIONS.md` (reasons and history). Session history: `.agents/logs/`.

## Project

Animal & Cia: static landing page for a veterinary clinic in Brumado, BA. Next.js (App Router, static export), React, TypeScript strict, Tailwind CSS v4, CSS scroll reveal (no animation library). Section blueprint and clinic data: `.agent/ui-spec.md`. Roadmap: `.agent/project-roadmap.md`.

## Hard rules

- **Never commit to `main`.** Check the branch first and switch to a feature branch if needed. Do not `git add` or commit until I have reviewed; after an approved commit, run `/wrap` (or note it for the end-of-session `/wrap`). `/wrap` is the only place that writes `.agents/logs/` entries; never edit existing entries.
- **Work one coherent task at a time** (it can span several files), then stop and wait for review before any commit.
- **Ask before touching:** `next.config.ts` (static export), `.github/workflows/`, `package.json` dependencies, and `src/constants/clinic-info.ts` (real clinic phone, address and hours).
- **Secrets and data:** never read, print or commit `.env` values, secrets or tokens. Never put real personal data in logs, commits, docs, tests or chat. Production data writes are manual and need my explicit approval.
- When docs and code disagree, the code is the truth; flag the contradiction instead of silently fixing it.
- No comments inside source code files. Explain in the PR description, logs or chat instead.

## Git

- Commits: Conventional Commits, English, lowercase, concise (`feat(api): add rate limiting`).
- Git flow: feature branch → PR → squash merge to `main`; hotfixes use the same flow. Keep branches and PRs small and short-lived. The PR description says what changed and why.

## Commands

- `npm install`: install dependencies.
- `npm run dev`: dev server at http://localhost:3000.
- `npm run build`: static export to `/out`; also the check that no dynamic logic leaked in.
- `npm run lint`: ESLint.
- Type-check: `npm run typecheck`.
- Smoke test (after a build): `npm run test:smoke`.
- Lighthouse CI (after a build): `npm run lighthouse`.
- Node 24, pinned in `.nvmrc`.

## Architecture

See `.docs/ARCHITECTURE.md` (imported above).

## Conventions

- All file, directory, component, type and function names in English. UI copy in warm, accessible PT-BR (local SEO for Brumado/BA).
- Never hardcode UI text in components: use `CONTENT` from `src/constants/content.ts`.
- No arbitrary hex values in components: use tokens from `src/design-system/`. Reusable visual class strings go in `src/design-system/classes.ts`; structural layout classes stay inline.
- Mobile-first Tailwind. Semantic HTML5, valid heading order, `aria-label` on interactive elements.
- Raw SVG icons only (no `lucide-react`). Native `<img>` with `width`/`height`, `.webp` assets.

## Known debt

See `.docs/BACKLOG.md` (read only when asked). Active risks are listed in `.docs/IN_DEVELOPMENT.md`.

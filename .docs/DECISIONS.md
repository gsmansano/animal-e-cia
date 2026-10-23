# Decisions

Reasons and history. Newest last. Not imported at startup; read when asked.

## Decided
- 2026-08-20 **Pure static export, no backend.** Maximum performance and free hosting on any static provider.
- 2026-08-22 **Copy lives in `CONTENT`, business data in `clinic-info.ts`, tokens in `src/design-system/`.** One source of truth per kind of content; components stay presentational.
- 2026-08-22 **Only visual tokens are abstracted into `classes.ts`; layout classes stay inline.** Keeps JSX readable without premature component abstraction.
- 2026-08-25 **Raw SVG icons only; `lucide-react` removed.** Smaller client bundle for a static export.
- 2026-08-25 **Native `<img>` with explicit `width`/`height`.** `next/image` optimization is unavailable under `output: 'export'`; dimensions prevent layout shift.
- 2026-10-23 **Documentation moved to the `_starter` structure** (`.docs/`, `.agents/`, `.claude/commands/`). `.agent/` kept in place until the owner approves removal.
- 2026-10-23 **`agent-rules.md` and `README.md` reconciled with the code** (Next.js 16, Tailwind v4, `next.config.ts`, `src/design-system/`, native `<img>`, no `next/image`). Code wins over docs.
- 2026-10-23 **`.docs/` and `.claude/` are tracked; `.agents/logs/` stays private (git-ignored),** matching the earlier rule for `.agent/.logs/`.

## Open
- Remove `.agent/` (rules, roadmap, ui-spec, `.logs`) after review? Contents were folded or linked, originals kept.
- Status of Milestone 5 steps (hero carousel, final copy, Lighthouse run): TBD.

## Ideas (not decided)

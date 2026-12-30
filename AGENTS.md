# AGENTS.md

Foundational guidelines for AI coding agents working in this repository. These rules apply across all tasks and sessions unless the developer explicitly instructs otherwise.

## 1. Workflow & Communication

- **Discuss before coding:** Always explain the problem, analyze the options, and propose a solution _before_ modifying any code. Only make edits after the developer explicitly approves. Never change code first and explain afterward.
- **Ask when unsure:** If requirements, edge cases, or trade-offs are ambiguous, ask clarifying questions instead of making assumptions.
- **Keep explanations concise:** State the root cause, the proposed change, affected files, and any risks clearly and directly.

## 2. Engineering Standards

- **Root-cause fixes only:** Never apply quick patches or superficial workarounds. Identify the underlying root cause of an issue and fix it cleanly at its source.
- **Industry-standard practices:** Prefer established, well-supported conventions and patterns used by industry experts over custom hacks or fragile workarounds.
- **Follow software engineering best practices:** Write clear, modular, maintainable, and readable code. Keep functions focused, avoid unnecessary duplication, and handle errors explicitly.
- **Minimal, scoped changes:** Keep changes strictly focused on the approved task. Do not refactor unrelated code, reformat untouched files, or add speculative features without asking. Flag any code smell, security problem, or inefficiency.

## 3. Quality & Verification

- **Verify changes:** After approved edits, run `npm run check` (or the relevant subset) and report the actual results honestly. Never claim a test passed without running it.
- **No silent failures or hidden debt:** Do not swallow errors, disable linter/type rules to make checks pass, or leave dead code behind without approval.

## 4. Repository Hygiene & Documentation

- **Keep the root clean:** Only files on the allowlist in [docs/REPO_STRUCTURE.md](docs/REPO_STRUCTURE.md) belong in the repository root. Never leave scratch scripts, screenshots, or temporary notes in `/`.
- **No stale tokens or docs:** Remove unused CSS custom properties in `src/styles/theme.css`, dead exports, and outdated references when APIs or scripts change.
- **Keep `AGENTS.md` concise:** Place detailed guides and architecture references in `docs/`.

## 5. Git Policy

- **No automatic git writes:** Never automatically run `git add`, `git commit`, `git push`, `git rebase`, `git reset`, or other state-changing git commands.
- **Provide manual instructions:** When work is ready to commit, list the exact files the developer should stage and provide a clear, copy-paste-ready, professional commit message (e.g., Conventional Commits format).

## 6. Project Context

- **Docs:** Read [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md) for product scope and UI constraints, [docs/REPO_STRUCTURE.md](docs/REPO_STRUCTURE.md) for directory conventions and root hygiene rules, [docs/AGENT_USAGE.md](docs/AGENT_USAGE.md) for consumer integration, and [docs/RELEASING.md](docs/RELEASING.md) for SemVer releases.
- **Package:** `@discoveraniket/workbench-ui` (`react-resizable-panels` v4, `lucide-react` peer dep, CSS Modules + `src/styles/theme.css`).
- **Critical library notes:**
  - `react-resizable-panels` v4 uses `Group`, `Panel`, `Separator`, and `orientation` — **not** v2's `PanelGroup`, `PanelResizeHandle`, or `direction`.
  - Menus (`OverflowMenu`, `ContextMenu`) use `MenuEntry[]` directly (`heading`, `separator`, `item`, `tone: 'default' | 'danger'`). No legacy `OverflowMenuItem` or `separatorBefore`.
- **Component convention:** `src/components/<Name>/` with `<Name>.tsx`, `<Name>.module.css`, `<Name>.test.tsx`, and `index.ts`, re-exported from `src/index.ts`.
- **Design tokens:** All theme colors, borders, spacing, chrome heights, and typography live in `src/styles/theme.css`.
- **Commands:**
  - `npm run dev` — start Vite dev playground
  - `npm run check` — full gate (`typecheck` → `lint` → `format:check` → `test` → `knip` → `build`)
  - `npm run typecheck` — `tsc --noEmit`
  - `npm run lint` — ESLint across the repo
  - `npm run format` / `npm run format:check` — Prettier write / check
  - `npm run test` — Vitest (`vitest run`)
  - `npm run knip` — check for unused files, exports, and dependencies
  - `npm run build` — Vite library build + `.d.ts` declaration generation

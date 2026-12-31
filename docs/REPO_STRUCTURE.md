# Repository Structure & Root Maintenance Guide

This document defines how `@discoveraniket/workbench-ui` is organized and how to keep the repository root clean and agent-friendly over time.

## Root Directory Allowlist

Only standard project entry, configuration, and top-level documentation files belong in the repository root:

- `AGENTS.md` — concise rules, commands, and critical library/API notes for AI agents
- `CHANGELOG.md` — SemVer release notes (Keep a Changelog format)
- `LICENSE` — MIT license text
- `llms.txt` — concise AI-friendly documentation and API index
- `README.md` — project overview, quick start, scripts, and links to docs
- `index.html` — Vite playground entry HTML
- `package.json` / `package-lock.json` — dependencies, library `exports`, and scripts
- `knip.json` — Knip unused file, export, and dependency check configuration
- `tsconfig.json` — TypeScript configuration
- `vite.config.ts` — Vite app/library build and Vitest configuration
- `eslint.config.js` — ESLint 9 flat config
- `.prettierrc` / `.prettierignore` — Prettier formatting config
- `.editorconfig` — cross-editor indentation and line-ending rules
- `.gitignore` — ignored paths (`node_modules/`, `dist/`, logs, env/editor files)
- `.github/` — CI workflows (e.g. `workflows/ci.yml`)
- `docs/` — detailed reference documentation (`PROJECT_BRIEF.md`, `REPO_STRUCTURE.md`, `RELEASING.md`, `AGENT_USAGE.md`)
- `scripts/` — zero-dependency repo verification scripts (e.g. `check-repo-contracts.mjs`)
- `src/` — all source code, styles, and colocated tests
- Generated (ignored): `node_modules/`, `dist/`

### What Does NOT Belong in Root

- Scratch scripts, one-off test files, or debug dumps
- Screenshots, design exports, or temporary notes
- Additional ad-hoc config files when an existing config (such as `vite.config.ts`) already supports the tool

## Directory Layout

- `docs/` — persistent project documentation and architecture/maintenance guides.
- `src/index.ts` — public library entry point (exports all public components and prop types).
- `src/main.tsx` / `src/App.tsx` — minimal Vite dev playground preview (playground-only fixtures/styles in `src/playground/`; excluded from library `.d.ts` build).
- `src/styles/theme.css` — **single source of truth** for CSS custom properties (design tokens).
- `src/styles/global.css` — minimal box-sizing/reset and viewport base styles.
- `src/hooks/` — optional reusable React hooks (e.g. `useWorkbenchTheme`) with colocated unit tests.
- `src/utils/` — pure, DOM-free helper utilities with colocated unit tests.
- `src/test/setup.ts` — Vitest DOM setup and browser API stubs.
- `src/components/<PascalCase>/` — one directory per reusable component:
  - `<Name>.tsx` — component implementation with JSDoc on exported types/props
  - `<Name>.module.css` — scoped CSS Module using tokens from `src/styles/theme.css`
  - `<Name>.test.tsx` — colocated smoke/behavior tests
  - `index.ts` — barrel re-export of the component and its public types

## Maintenance Checklists

### Adding a New Component

1. Create `src/components/<Name>/` with `<Name>.tsx`, `<Name>.module.css`, `<Name>.test.tsx`, and `index.ts`.
2. Re-export the component and its prop types from `src/index.ts`.
3. Add concise JSDoc comments on exported props and types.
4. Reuse existing tokens from `src/styles/theme.css`; add new tokens only if actually referenced.
5. Update `README.md` (and `docs/PROJECT_BRIEF.md` if it changes the core shell slots).

### Single Source of Truth Rules

- Keep `AGENTS.md` concise and rule-focused; place detailed reference guides in `docs/`.
- Delete unused CSS custom properties, dead exports, and stale doc references immediately rather than leaving them behind.
- Keep package scripts, exported APIs, and `react-resizable-panels` version notes synchronized across `AGENTS.md`, `README.md`, and `docs/`.

### Root Hygiene Audit (Before Finishing File-Structure Changes)

1. Confirm no stray/temporary files were created in `/`.
2. Confirm every new root file is justified and listed in the Root Directory Allowlist above.
3. Confirm new components follow `src/components/<Name>/` and are exported from `src/index.ts`.
4. Run `npm run check` and confirm every step passes.

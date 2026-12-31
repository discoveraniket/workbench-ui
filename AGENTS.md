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

- **Package:** `@discoveraniket/workbench-ui` (`react-resizable-panels` v4, `lucide-react` peer dep, CSS Modules + `src/styles/theme.css`).
- **Scope boundary:** Library API lives in `src/index.ts`. `src/App.tsx`, `src/main.tsx`, and `src/playground/` are dev playground only (not published).
- **Enforced by tooling (do not duplicate in prose):** ESLint blocks legacy `react-resizable-panels` v2 imports; `npm run check:contracts` enforces CSS token hygiene, `docs/AGENT_USAGE.md` coverage, and version-tag consistency; `knip` catches dead files/exports/deps.
- **Component convention:** `src/components/<Name>/` with `<Name>.tsx`, `<Name>.module.css`, `<Name>.test.tsx`, and `index.ts`, re-exported from `src/index.ts`.
- **Inner-loop commands:**
  - Single test (quiet): `npx vitest run src/components/<Name>/<Name>.test.tsx --reporter=dot`
  - Fast loop: `npm run check:fast` (`typecheck` + `eslint` + `vitest --reporter=dot`)
  - Full gate (before finishing): `npm run check` (includes `format:check`, `knip`, `check:contracts`, and `build`)
- **Read docs on demand only:**

  | Task                                   | Read                                             |
  | -------------------------------------- | ------------------------------------------------ |
  | Adding/moving files or root config     | [docs/REPO_STRUCTURE.md](docs/REPO_STRUCTURE.md) |
  | UI scope / generic-shell questions     | [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md)   |
  | Consumer API, `MenuEntry[]`, or tokens | [docs/AGENT_USAGE.md](docs/AGENT_USAGE.md)       |
  | Versioning / npm publishing            | [docs/RELEASING.md](docs/RELEASING.md)           |

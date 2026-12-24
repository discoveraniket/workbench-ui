# AGENTS.md

Foundational guidelines for AI coding agents working in this repository. These rules apply across all tasks and sessions unless the developer explicitly instructs otherwise.

## 1. Workflow & Communication
- **Discuss before coding:** Always explain the problem, analyze the options, and propose a solution *before* modifying any code. Only make edits after the developer explicitly approves. Never change code first and explain afterward.
- **Ask when unsure:** If requirements, edge cases, or trade-offs are ambiguous, ask clarifying questions instead of making assumptions.
- **Keep explanations concise:** State the root cause, the proposed change, affected files, and any risks clearly and directly.

## 2. Engineering Standards
- **Root-cause fixes only:** Never apply quick patches or superficial workarounds. Identify the underlying root cause of an issue and fix it cleanly at its source.
- **Industry-standard practices:** Prefer established, well-supported conventions and patterns used by industry experts over custom hacks or fragile workarounds.
- **Follow software engineering best practices:** Write clear, modular, maintainable, and readable code. Keep functions focused, avoid unnecessary duplication, and handle errors explicitly.
- **Minimal, scoped changes:** Keep changes strictly focused on the approved task. Do not refactor unrelated code, reformat untouched files, or add speculative features without asking. Flag any code smell, security problem or inefficieny.

## 3. Quality & Verification
- **Verify changes:** After approved edits, run the relevant checks (tests, lint, typecheck, or build) when available, and report the actual results honestly. Never claim a test passed without running it.
- **No silent failures or hidden debt:** Do not swallow errors, disable linter/type rules to make checks pass, or leave dead code behind without approval.

## 5. Git Policy
- **No automatic git writes:** Never automatically run `git add`, `git commit`, `git push`, `git rebase`, `git reset`, or other state-changing git commands.
- **Provide manual instructions:** When work is ready to commit, list the exact files the developer should stage and provide a clear, copy-paste-ready, professional commit message (e.g., Conventional Commits format).

## 6. Project Context
- Project-specific setup commands, tech stack details, and architecture notes belong in dedicated sections below or in `docs/` as the project grows.
- For this workspace's purpose and UI constraints, read [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md) before making project changes.

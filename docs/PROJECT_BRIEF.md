# Project Brief: VS Code-Inspired UI Template

## Purpose

Create a reusable, non-functional UI template whose overall layout closely matches Visual Studio Code. It should provide a familiar editor-style frame that can be adapted to different projects.

## Scope

- Build the visual structure, layout and basic UI behaviour, not a working editor or IDE.
- Focus on the arrangement, proportions, and hierarchy of the main interface regions.
- Keep the shell generic and reusable; project-specific buttons, labels, icons, content, and behaviors can be added by a consuming project.
- Do not assume a particular project domain or populate the template with product-specific controls.
- **No backward compatibility / legacy fallbacks (`0.x`):** Breaking changes are fine while on `0.x` — do not add legacy fallbacks or shims. Follow [RELEASING.md](RELEASING.md) to bump the minor version, and record every break with a brief migration note in [CHANGELOG.md](../CHANGELOG.md).

## Reuse and Adaptation

- Keep layout structure separate from project-specific content wherever practical.
- Make major regions easy to populate, hide, or adapt without rebuilding the entire shell.
- Preserve the recognizable editor-workbench composition when adding project content.
- Treat interactions as presentation-only unless a future request explicitly expands the scope.

## Tech Stack

- **Core:** React + TypeScript (reusable, importable UI library consumed by separate web and desktop apps).
- **Build & Packaging:** Vite (Library Mode) with `vite-plugin-dts` for ESM/CJS output and type definitions; `react` and `react-dom` as `peerDependencies`.
- **Styling & Theming:** CSS Modules + CSS custom properties (design tokens in `src/styles/theme.css`) for zero-lock-in theming and full visual control.
- **Layout Primitives:** `react-resizable-panels` for resizable workbench regions. Built-in shell chrome uses `lucide-react` (peer dependency); consuming projects can supply custom icons via props/slots.
- **Preview & Testing:** Vite dev playground and Vitest + React Testing Library.
- **Architecture:** Slot/prop-driven shell (`titleBar`, `activityBar`, `primarySideBar`, `editorArea`, `bottomPanel`, `secondarySideBar`, `statusBar`) with minimal presentation-only UI state. No domain logic, database, or OCR/backend code belongs in this repository.

## Out of Scope

- Implementing editor behavior, file operations, terminals, source control, or command execution.
- Reproducing VS Code icons, product labels, or project-specific controls as fixed template content.
- Choosing a consuming project's features or domain-specific visual language in advance.

## Guidance for Future Agents

Before adding UI, consult this brief and preserve the generic, non-functional template goal. Prefer structural layout work over adding features. When a request calls for project-specific elements, keep them distinct from the reusable shell.

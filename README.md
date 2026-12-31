# @discoveraniket/workbench-ui

Reusable, generic VS Code-inspired workbench shell built with React, TypeScript, CSS Modules, and CSS custom properties.

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

| Command                   | Description                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `npm run dev`             | Start the local Vite playground                                                         |
| `npm run check`           | Run `typecheck`, `lint`, `format:check`, `test`, `knip`, `check:contracts`, and `build` |
| `npm run check:fast`      | Fast inner loop: `typecheck`, `lint`, and `vitest --reporter=dot`                       |
| `npm run check:contracts` | Verify CSS tokens, `docs/AGENT_USAGE.md` coverage, and version tags                     |
| `npm run typecheck`       | Run TypeScript type checking (`tsc --noEmit`)                                           |
| `npm run lint`            | Lint source and test files with ESLint                                                  |
| `npm run format`          | Format files with Prettier                                                              |
| `npm run format:check`    | Verify formatting with Prettier                                                         |
| `npm run test`            | Run component and utility tests with Vitest                                             |
| `npm run knip`            | Find unused files, exports, and dependencies                                            |
| `npm run build`           | Build ESM/CJS library bundles, CSS, and `.d.ts` declarations                            |

## Exports

All public components, hooks, and types are exported from `@discoveraniket/workbench-ui` ([src/index.ts](src/index.ts)) and documented in [docs/AGENT_USAGE.md](docs/AGENT_USAGE.md):

- **Layout primitives:** `WorkbenchShell`, `PaneCard`, `ResizeHandle`
- **Chrome & navigation:** `ActivityBar` / `ActivityBarItem`, `TabBar`, `PaneHeader`, `PaneControls`, `TitleBarControls`, `StatusBar` / `StatusBarItem`, `CollapsibleSection`
- **Actions & menus:** `ActionButton` (forwards `ref`), `FloatingSurface`, `OverflowMenu`, `ContextMenu`, `MenuEntry` types
- **Empty & start surfaces:** `EditorWatermark`, `WelcomePage`
- **Theming helpers:** `useWorkbenchTheme`, `resolveTheme`, `applyWorkbenchTheme` (and `ThemeMode` / `ResolvedTheme` types)
- **Shell state helpers:** `useWorkbenchState`, `workbenchStateReducer`, `createInitialWorkbenchState`, `isPrimarySideBarVisible`
- **Positioning helpers:** `computeFloatingPosition` (and `ComputeFloatingPositionParams`, `ComputedFloatingPosition`, `FloatingPlacement`, `FloatingPoint`, `FloatingRect` types)

Design tokens (`--vs-*`, dark and light themes) live in `src/styles/theme.css` (`dist/theme.css` when consumed as a package).

## Installing in Another Project

Install from public npm (or pin a GitHub release tag as a stepping stone):

```bash
# Public npm (recommended)
npm install @discoveraniket/workbench-ui

# Stepping stone via GitHub tag (replace <version> with the target release, e.g. 0.6.0)
npm install github:discoveraniket/workbench-ui#v<version>
```

## Usage Example

```tsx
import { WorkbenchShell } from '@discoveraniket/workbench-ui';
import '@discoveraniket/workbench-ui/theme.css';
import '@discoveraniket/workbench-ui/style.css';

export function MyApp() {
  return (
    <WorkbenchShell
      primarySideBar={<MySidebar />}
      editorArea={<MyEditor />}
      bottomPanelPosition="full"
      showSecondarySideBar={false}
      layout={{
        primarySideBar: { defaultSize: '22%', minSize: 180, maxSize: '40%' },
      }}
    />
  );
}
```

## Theming

Switch themes by setting `data-theme="dark"` or `data-theme="light"` on `document.documentElement` (no provider required). Consuming apps can manage that directly or opt in to the exported `useWorkbenchTheme` hook (plus `resolveTheme` and `applyWorkbenchTheme` helpers).

Override any `--vs-*` custom property **after** importing `@discoveraniket/workbench-ui/theme.css`:

```css
:root {
  --vs-bg-workbench: #111111;
  --vs-bg-editor: #1a1a1a;
  --vs-border-subtle: #333333;
  --vs-panel-radius: 6px;
}
```

## Documentation

- [AGENTS.md](AGENTS.md) — rules, commands, and critical library notes for AI coding agents
- [llms.txt](llms.txt) — concise AI-friendly documentation and API index
- [CHANGELOG.md](CHANGELOG.md) — release history (Keep a Changelog / SemVer)
- [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md) — project purpose, scope, and constraints
- [docs/REPO_STRUCTURE.md](docs/REPO_STRUCTURE.md) — root allowlist, directory conventions, and maintenance checklists
- [docs/RELEASING.md](docs/RELEASING.md) — SemVer versioning and publishing checklist

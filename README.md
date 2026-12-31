# @discoveraniket/workbench-ui

Reusable, generic VS Code-inspired workbench shell built with React, TypeScript, CSS Modules, and CSS custom properties.

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

| Command                | Description                                                          |
| ---------------------- | -------------------------------------------------------------------- |
| `npm run dev`          | Start the local Vite playground                                      |
| `npm run check`        | Run `typecheck`, `lint`, `format:check`, `test`, `knip`, and `build` |
| `npm run typecheck`    | Run TypeScript type checking (`tsc --noEmit`)                        |
| `npm run lint`         | Lint source and test files with ESLint                               |
| `npm run format`       | Format files with Prettier                                           |
| `npm run format:check` | Verify formatting with Prettier                                      |
| `npm run test`         | Run component and utility tests with Vitest                          |
| `npm run knip`         | Find unused files, exports, and dependencies                         |
| `npm run build`        | Build ESM/CJS library bundles, CSS, and `.d.ts` declarations         |

## Exports

Import components and types from `@discoveraniket/workbench-ui` (`src/index.ts`):

- **`WorkbenchShell`** — Full-viewport VS Code-style shell with optional slots (`titleBar`, `activityBar`, `primarySideBar`, `editorArea`, `bottomPanel`, `secondarySideBar`, `statusBar`), visibility flags (`show*`), `bottomPanelPosition` (`'center' | 'full'`), `maximizedPane`, `collapsible`, `layout` sizing config, and draggable panes powered by `react-resizable-panels` v4.
- **`PaneCard`** — Reusable rounded, bordered surface container (`variant="surface" | "editor"`).
- **`ResizeHandle`** — Presentation wrapper around `react-resizable-panels` v4 `Separator` with a subtle 3-dot grip (`orientation="vertical" | "horizontal"`), `hideGrip`, and `onDoubleClick`.
- **`ActionButton`** — Compact square icon button (`size="sm" | "md"`) for toolbars and pane headers.
- **`OverflowMenu`** — Portal-rendered trigger menu backed by `MenuPanel` and `MenuEntry[]` (custom `triggerIcon`, `placement`, viewport flip/clamp).
- **`ContextMenu`** — Cursor-anchored portal context menu backed by `MenuPanel` and `MenuEntry[]`.
- **`MenuEntry` types** — `MenuEntry`, `MenuActionItem`, `MenuHeadingItem`, `MenuSeparatorItem`, `MenuItemTone` (`'default' | 'danger'`).
- **`PaneControls`** — Shared right-side action group (`actions`, `...` menu, vertical divider, maximize, close) used by `PaneHeader` and `TabBar`.
- **`PaneHeader`** — Reusable pane header with title slot and `PaneControls`.
- **`TitleBarControls`** — Right-aligned title bar layout toggles with filled/outline state icons and customizable toggle labels (`primaryToggleLabel`, `bottomToggleLabel`, `secondaryToggleLabel`).
- **`TabBar`** — Centralized horizontal tab strip with concave active tabs, inactive `|` dividers, `ResizeObserver` inline overflow menu, optional `title`/`suffix`/`className` per item, and `PaneControls`.
- **`ActivityBar` / `ActivityBarItem`** — Vertical icon rail split into top/bottom groups with rounded active highlight and badge support.
- **`CollapsibleSection`** — Uncontrolled or controlled accordion section for sidebars.
- **`StatusBar` / `StatusBarItem`** — Compact full-width status bar split into `left`, optional `center`, and `right` item groups.
- **`EditorWatermark`** — Centered empty-editor watermark with dimmed action rows and bordered `<kbd>` shortcut chips.
- **`WelcomePage`** — Responsive two-column welcome page canvas (header, Start actions, Recent items, optional Cards, and `showOnStartup` checkbox).
- **Positioning types** — `FloatingPlacement`, `FloatingPoint`.

Design tokens (including semantic feedback tokens `--vs-fg-danger`, `--vs-bg-danger-hover`, `--vs-fg-success`, `--vs-fg-warning`, `--vs-fg-info`, `--vs-border-separator`, `--vs-shadow-popover`) live in `src/styles/theme.css` (`dist/theme.css` when consumed as a package).

## Installing in Another Project

Install from public npm (or pin a GitHub release tag as a stepping stone):

```bash
# Public npm (recommended)
npm install @discoveraniket/workbench-ui

# Stepping stone via GitHub tag
npm install github:discoveraniket/workbench-ui#v0.2.0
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

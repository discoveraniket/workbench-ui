# VS UI

Reusable, generic VS Code-inspired workbench shell built with React, TypeScript, CSS Modules, and CSS custom properties.

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

| Command                | Description                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `npm run dev`          | Start the local Vite playground                              |
| `npm run check`        | Run `typecheck`, `lint`, `format:check`, `test`, and `build` |
| `npm run typecheck`    | Run TypeScript type checking (`tsc --noEmit`)                |
| `npm run lint`         | Lint source and test files with ESLint                       |
| `npm run format`       | Format files with Prettier                                   |
| `npm run format:check` | Verify formatting with Prettier                              |
| `npm run test`         | Run component tests with Vitest                              |
| `npm run build`        | Build ESM/CJS library bundles, CSS, and `.d.ts` declarations |

## Exports

Import components from `vs-ui` (`src/index.ts`):

- **`WorkbenchShell`** — Full-viewport VS Code-style shell with optional slots (`titleBar`, `activityBar`, `primarySideBar`, `editorArea`, `bottomPanel`, `secondarySideBar`, `statusBar`), visibility flags (`show*`), `layout` sizing config, and draggable panes powered by `react-resizable-panels` v4.
- **`PaneCard`** — Reusable rounded, bordered surface container (`variant="surface" | "editor"`).
- **`ResizeHandle`** — Presentation wrapper around `react-resizable-panels` v4 `Separator` with a subtle 3-dot grip (`orientation="vertical" | "horizontal"`).
- **`ActionButton`** — Compact square icon button (`size="sm" | "md"`) for toolbars and pane headers.
- **`OverflowMenu`** — Reusable `...` dropdown menu trigger with outside-click and `Escape` dismissal.
- **`PaneControls`** — Shared right-side action group (`actions`, `...` menu, vertical divider, maximize, close) used by `PaneHeader` and `TabBar`.
- **`PaneHeader`** — Reusable pane header with title slot and `PaneControls`.
- **`TitleBarControls`** — Right-aligned title bar layout toggles (`PanelLeft`, `PanelBottom`, `PanelRight`).
- **`TabBar`** — Centralized horizontal tab strip with concave active tabs, inactive `|` dividers, `ResizeObserver` inline overflow menu, and right-side panel controls.
- **`ActivityBar` / `ActivityBarItem`** — Vertical icon rail split into top/bottom groups with rounded active highlight and badge support.
- **`CollapsibleSection`** — Uncontrolled or controlled accordion section for sidebars.
- **`StatusBar` / `StatusBarItem`** — Compact full-width status bar split into left and right item groups.

Design tokens live in `src/styles/theme.css` (`dist/theme.css` when consumed as a package).

## Installing in Another Project

Build `dist/` first (`npm run build` inside `VS_UI`), then install it in the consuming React 18/19 project:

```bash
# Local folder
npm install ../VS_UI

# Or from Git
npm install git+https://github.com/<your-user>/VS_UI.git
```

## Usage Example

```tsx
import { WorkbenchShell } from 'vs-ui';
import 'vs-ui/theme.css';
import 'vs-ui/style.css';

export function MyApp() {
  return (
    <WorkbenchShell
      primarySideBar={<MySidebar />}
      editorArea={<MyEditor />}
      showSecondarySideBar={false}
      showBottomPanel={false}
      layout={{
        primarySideBar: { defaultSize: '22%', minSize: 180, maxSize: '40%' },
      }}
    />
  );
}
```

## Theming

Override any `--vs-*` custom property from `src/styles/theme.css` **after** importing `vs-ui/theme.css`:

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
- [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md) — project purpose, scope, and constraints
- [docs/REPO_STRUCTURE.md](docs/REPO_STRUCTURE.md) — root allowlist, directory conventions, and maintenance checklists

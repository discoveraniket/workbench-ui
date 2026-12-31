# Agent Usage Guide (`@discoveraniket/workbench-ui`)

Reference guide for AI coding agents integrating **`@discoveraniket/workbench-ui`** into a consuming React 18/19 project.

## 1. Install

```bash
npm install @discoveraniket/workbench-ui lucide-react
```

_(Peer dependencies: `react` `^18 || ^19`, `react-dom` `^18 || ^19`, `lucide-react` `>=0.400.0 || ^1.0.0`.)_

## 2. Import Styles Once (App Entry)

```tsx
import '@discoveraniket/workbench-ui/theme.css'; // VS Code Dark Modern --vs-* tokens
import '@discoveraniket/workbench-ui/style.css'; // Component styles
```

Override any `--vs-*` custom property in your own CSS **after** importing `theme.css`. Do **not** hardcode hex colors on shell chrome when a `--vs-*` token already exists.

## 3. Core Components

Import everything from `@discoveraniket/workbench-ui`:

| Component                         | Purpose                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `WorkbenchShell`                  | Full-viewport shell with optional slots (`titleBar`, `activityBar`, `primarySideBar`, `editorArea`, `bottomPanel`, `secondarySideBar`, `statusBar`), `show*` flags, `bottomPanelPosition` (`'center' \| 'full'`), `maximizedPane` (`'editorArea' \| 'bottomPanel' \| 'secondarySideBar' \| null`), `collapsible` (default `true`), `on*CollapseChange`, and `layout` size config. Persists pane ratios across maximize/restore.                                                                                                                                                  |
| `PaneCard`                        | Rounded, bordered container (`variant="surface" \| "editor"`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `ResizeHandle`                    | Gutter handle wrapping `react-resizable-panels` v4 `Separator` (`orientation`, `hideGrip`, `onDoubleClick`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `ActionButton`                    | Compact square icon button (`size="sm" \| "md"`, `label`, `icon`, `active`). Forwards `ref` to the underlying `<button>` (React 18 and 19 safe).                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `FloatingSurface`                 | Generic portal-rendered overlay container (`isOpen`, `anchorRef \| anchorRect \| anchorPoint`, `placement`, `offset`, `margin`, `backdrop`, `autoFocusFirst`, `returnFocusRef`, `closeOnEscape`, `closeOnOutsideClick`, `role`, `ariaLabel`, `className`, `onClose`, `children`). Uses `computeFloatingPosition` (with horizontal flip for cursor-anchored `anchorPoint`). When `backdrop` is `true`, it renders a **transparent** click/right-click catcher (`z-index: 999`); if your app needs a dimmed modal scrim, render your own dimmed backdrop using `--vs-bg-backdrop`. |
| `OverflowMenu`                    | Portal-rendered trigger menu (`items: MenuEntry[]`, `placement`, `align`, `triggerIcon`, `menuClassName`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `ContextMenu`                     | Cursor-anchored portal context menu (`isOpen`, `anchorPoint`, `items: MenuEntry[]`, `onClose`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `PaneControls`                    | Shared right-side header controls (`actions`, `menuItems`, `isMaximized`, `onToggleMaximize`, `onClose`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `PaneHeader`                      | Un-tabbed pane header (`title`, `bordered`, plus `PaneControls` props).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `TitleBarControls`                | Right-aligned panel toggles with filled/outline state icons and custom labels (`primaryToggleLabel`, `bottomToggleLabel`, `secondaryToggleLabel`).                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `TabBar`                          | Shared horizontal tab strip (`items`, `activeId`, `onSelect`, `onCloseTab`, `variant="editor" \| "panel"`, `ResizeObserver` inline overflow menu, plus `PaneControls` props). Each `TabBarItem` supports optional `title`, `suffix`, `className`, `closable`, `dirty`, `disabled`, `icon`.                                                                                                                                                                                                                                                                                       |
| `ActivityBar` / `ActivityBarItem` | Vertical icon rail split into `top` / `bottom` groups with rounded active highlight and optional `badge`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `CollapsibleSection`              | Uncontrolled or controlled accordion section (`title`, `badge`, `actions`, `defaultOpen`, `open`, `onToggle`, `bordered`).                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `StatusBar` / `StatusBarItem`     | Compact `22px` status bar with `left`, optional `center`, and `right` slots.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `EditorWatermark`                 | Empty editor watermark with centered dimmed actions and bordered `<kbd>` shortcut chips (`logo`, `items`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `WelcomePage`                     | Generic responsive 2-column welcome page (`title`, `subtitle`, `startItems`, `recentItems`, `recentEmptyText`, `cards`, `showOnStartup`, `onShowOnStartupChange`).                                                                                                                                                                                                                                                                                                                                                                                                               |

## 4. Menu Contract (`MenuEntry[]`)

Both `OverflowMenu` and `ContextMenu` use a single discriminated union:

```ts
import type { MenuEntry } from '@discoveraniket/workbench-ui';

const items: MenuEntry[] = [
  { kind: 'heading', id: 'h1', label: 'Actions' },
  { id: 'copy', label: 'Copy', shortcut: 'Ctrl+C', onSelect: handleCopy },
  {
    id: 'pin',
    label: 'Pinned',
    checked: true,
    keepOpenOnSelect: true,
    onSelect: togglePin,
  },
  {
    id: 'docs',
    label: 'Docs',
    href: 'https://example.com',
    external: true,
    badge: 'EXT',
  },
  { kind: 'separator', id: 'sep-1' },
  { id: 'delete', label: 'Delete', tone: 'danger', onSelect: handleDelete },
];
```

- **Do not** use legacy `OverflowMenuItem` or `separatorBefore` — they do not exist.
- `tone` supports `'default' | 'danger'`. Use `className` for rare custom emphasis.

## 5. Theme Tokens (`theme.css`)

- Surfaces: `--vs-bg-workbench`, `--vs-bg-surface`, `--vs-bg-editor`, `--vs-bg-tabbar`, `--vs-bg-menu`, `--vs-bg-hover`, `--vs-bg-active`, `--vs-bg-backdrop`
- Borders & framing: `--vs-border-subtle`, `--vs-border-menu`, `--vs-border-separator`, `--vs-shell-padding`, `--vs-shell-gap`, `--vs-panel-radius`, `--vs-radius-sm`, `--vs-radius-md`
- Shadows: `--vs-shadow-popover`
- Semantic: `--vs-accent`, `--vs-fg-on-accent`, `--vs-fg-danger`, `--vs-bg-danger-hover`, `--vs-fg-success`, `--vs-fg-warning`, `--vs-fg-info`, `--vs-fg-reasoning`
- Dimensions: `--vs-titlebar-height`, `--vs-pane-header-height`, `--vs-tabbar-height`, `--vs-statusbar-height`, `--vs-activitybar-width`
- Typography: `--vs-fg-primary`, `--vs-fg-active`, `--vs-fg-muted`, `--vs-font-ui`, `--vs-font-size-ui`

_(`--vs-fg-success`, `--vs-fg-warning`, `--vs-fg-info`, `--vs-bg-backdrop`, and `--vs-fg-reasoning` are marked `/* @public-token */` in `src/styles/theme.css` so consuming apps can rely on them.)_

### Switching Themes (`data-theme` & Optional `useWorkbenchTheme`)

The CSS contract uses `data-theme="dark" | "light"` on `:root` (`document.documentElement`) with matching `color-scheme` values. No React provider is required—consuming apps may toggle `document.documentElement.dataset.theme` directly, or adopt the optional helpers:

```tsx
import { useWorkbenchTheme } from '@discoveraniket/workbench-ui';

const { mode, resolvedTheme, setMode, toggleTheme } = useWorkbenchTheme({
  defaultMode: 'system', // 'dark' | 'light' | 'system' (default: 'system')
  storageKey: 'my-app-theme', // opt-in localStorage key (default: null)
});
```

Lower-level helpers `resolveTheme(mode)` and `applyWorkbenchTheme(theme, target?)` are also exported. To avoid a flash of the wrong theme before hydration, consuming apps can add a tiny inline script in `index.html`:

```html
<script>
  const m = localStorage.getItem('my-app-theme') || 'system';
  const t =
    m === 'system'
      ? matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : m;
  document.documentElement.dataset.theme = t;
</script>
```

## 6. Critical Gotchas

- **Drag-to-collapse sync:** Wire `onPrimarySideBarCollapseChange`, `onBottomPanelCollapseChange`, and `onSecondarySideBarCollapseChange` to set your matching `show*` state to `false` when `collapsed` is `true` so collapsed panes unmount cleanly with no leftover drag handle and top-right toggles restore them.
- **Controlled `maximizedPane` state:** `WorkbenchShell` preserves pane ratios across maximize/restore via `defaultLayout`/`onLayoutChanged`, while the consuming app owns clearing `maximizedPane` when closing a maximized pane or toggling a hidden pane back into view. Maximizing `editorArea` or `secondarySideBar` (in both `'center'` and `'full'` modes) keeps the `activityBar` visible.
- **`react-resizable-panels` v4:** If composing custom layouts with `ResizeHandle`, use `Group`, `Panel`, `Separator`, and `orientation` (not v2's `PanelGroup` / `PanelResizeHandle` / `direction`).
- **Keep domain logic outside the shell:** Product-specific modals, menus, shortcuts, icons, and labels belong in the consuming app—not in `@discoveraniket/workbench-ui`.
- **Positioning helper (`computeFloatingPosition`):** Exported alongside `ComputeFloatingPositionParams`, `ComputedFloatingPosition`, `FloatingPlacement`, `FloatingPoint`, and `FloatingRect` for custom overlay math. Cursor-anchored (`anchorPoint`) overlays flip both vertically and horizontally across overflowing edges; rect-anchored (`anchorRect`) overlays flip vertically (`bottom-*` / `top-*`) or horizontally (`right-start`) and clamp inside `margin`.

## 7. Optional Shell State Hook (`useWorkbenchState`)

To avoid re-implementing VS Code's toggle, active-view, maximize, and collapse rules in every app, opt in to `useWorkbenchState` (pure helpers `createInitialWorkbenchState`, `isPrimarySideBarVisible`, and `workbenchStateReducer` are also exported):

```tsx
import { useWorkbenchState } from '@discoveraniket/workbench-ui';

const shell = useWorkbenchState({
  activeViewId: 'files',
  bottomPanelPosition: 'center',
  storageKey: null, // opt-in localStorage key (never persists maximizedPane)
  enableShortcuts: false, // opt-in Ctrl/Cmd+B, Ctrl/Cmd+J, Ctrl/Cmd+Alt+B
});
```

- Pass `active={shell.isPrimarySideBarVisible && shell.activeViewId === view.id}` on each `ActivityBarItem` and `onClick={() => shell.selectActivityView(view.id)}` so clicking the active visible icon collapses the primary side bar and clears its active highlight.
- Wire `shell.setCollapseState('primary' | 'bottom' | 'secondary', collapsed)` to `WorkbenchShell`'s `on*CollapseChange` callbacks, and `shell.closeRegion(...)` to pane close buttons so `maximizedPane` clears atomically.

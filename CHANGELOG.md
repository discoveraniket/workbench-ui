<!-- markdownlint-configure-file { "MD024": { "siblings_only": true } } -->

# Changelog

All notable changes to `@discoveraniket/workbench-ui` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.6.0] - 2026-12-31

### Added

- `FloatingSurface` component extracted from `MenuPanel` for generic portal-rendered overlays (live `anchorRef` / `anchorRect` / `anchorPoint` positioning, `ResizeObserver` + scroll/resize tracking, off-screen initial measure pass, optional transparent `backdrop`, `autoFocusFirst`, `returnFocusRef`, `closeOnEscape`, and `closeOnOutsideClick`).
- Exported `computeFloatingPosition`, `ComputeFloatingPositionParams`, `ComputedFloatingPosition`, and `FloatingRect` from `src/index.ts`.
- Forwarded `ref` on `ActionButton` (`React.forwardRef<HTMLButtonElement, ActionButtonProps>`, compatible with React 18 and 19) with `displayName = 'ActionButton'`.

### Fixed

- `computeFloatingPosition`: cursor-anchored (`anchorPoint`) `bottom-start` / `top-start` and `bottom-end` / `top-end` placements now flip horizontally across overflowing viewport edges instead of clamping over the cursor.

### Changed

- Refactored internal `MenuPanel` to render inside `FloatingSurface` (single overlay engine, zero duplicated portal/positioning/dismissal code; `MenuPanel` remains internal).
- Documented `FloatingSurface`'s transparent `backdrop` default (and using `--vs-bg-backdrop` for dimmed modal scrims), `ActionButton` `ref` forwarding, and `computeFloatingPosition` flip rules in `docs/AGENT_USAGE.md` and `README.md`.

## [0.5.0] - 2026-12-31

### Added

- `useWorkbenchState` hook (opt-in `storageKey` that never persists `maximizedPane`, and opt-in `enableShortcuts` for `Ctrl/Cmd+B`, `Ctrl/Cmd+J`, and `Ctrl/Cmd+Alt+B`) plus pure state helpers (`createInitialWorkbenchState`, `isPrimarySideBarVisible`, `workbenchStateReducer`) implementing VS Code-standard Activity Bar active-icon toggling, occluded-pane maximize exit, close-clears-maximize, and drag-to-collapse sync.
- `ActivityBar` keyboard navigation (`ArrowDown`, `ArrowUp` wrap-around, `Home`, `End`) across enabled rail buttons.
- `useWorkbenchTheme` hook plus SSR-safe `resolveTheme` and `applyWorkbenchTheme` helpers (and `ThemeMode`, `ResolvedTheme`, `UseWorkbenchThemeOptions`, `UseWorkbenchThemeResult` types) for optional `dark` / `light` / `system` theme management.
- `WorkbenchShell` editor area maximize support (`maximizedPane="editorArea"`) and layout ratio preservation across maximize/restore (`defaultLayout` / `onLayoutChanged`).
- Repository quality and agent-experience tooling: `knip`, `scripts/check-repo-contracts.mjs` (`npm run check:contracts`), `npm run check:fast`, `llms.txt`, ESLint guardrails blocking legacy `react-resizable-panels` v2 imports, and `.github/workflows/ci.yml`.
- MIT `LICENSE` and `package.json` metadata (`"license": "MIT"`, `"sideEffects": ["*.css"]`, `"engines": { "node": ">=20.11" }`).
- Published `CHANGELOG.md`, `llms.txt`, and `docs/AGENT_USAGE.md` in the npm package tarball (`package.json` `"files"`).

### Changed

- Enabled `rollupTypes: true` in `vite-plugin-dts` to bundle public declarations into a single `dist/index.d.ts` (reducing the npm tarball to 11 files with no internal `.d.ts` leaks).
- Streamlined `AGENTS.md` with task-based doc routing and inner-loop commands, slimmed `README.md` to link to `docs/AGENT_USAGE.md` as the single canonical API reference, and aligned `docs/PROJECT_BRIEF.md` and `docs/RELEASING.md`.
- Decomposed `WorkbenchShell` internal types, layout helpers, and `useWorkbenchLayout` hook; extracted dev playground fixtures, styles, and demo content into `src/playground/` (and removed duplicate `src/playground/shellState.ts`).

### Fixed

- Excluded `src/**/*.test.ts`, `src/App.tsx`, `src/main.tsx`, and `src/playground/**` from `vite-plugin-dts` so test and playground declarations no longer ship in `dist/`.
- Installed a shared in-memory `localStorage` stub in `src/test/setup.ts` to eliminate the Node 26 `ExperimentalWarning: localStorage` message in tests.
- Replaced dangling `{@link MenuPanel}` and `{@link computeFloatingPosition}` JSDoc links with plain backticks.
- Fixed dev playground `<title>` in `index.html`.

### Removed

- **Breaking:** Removed unused `--vs-shadow-menu` CSS token from `src/styles/theme.css`.
  - **Migration:** Replace any `var(--vs-shadow-menu)` references or overrides in consuming apps with `var(--vs-shadow-popover)` (already used by `MenuPanel`).
- Removed redundant `--vs-bg-backdrop: #000000;` override from `:root[data-theme='light']` in `src/styles/theme.css` (inherited from `:root`).

## [0.4.0] - 2026-12-27

### Fixed

- `TabBar`: fixed `useLayoutEffect` infinite update loop ("Maximum update depth exceeded") when a parent re-renders with a new `items` array reference containing the same tabs. `setVisibleCount` now bails out via a functional update when the computed count is unchanged, and the layout effect keys on a serialized tab identity/label/flags string instead of raw `items` identity.

### Added

- Theme tokens `--vs-bg-backdrop` (`#000000`), `--vs-fg-reasoning` (`#a78bfa`), and `--vs-fg-on-accent` (`#ffffff`) in `src/styles/theme.css`.
- Built-in `:root[data-theme="light"]` overrides (VS Code Light Modern surfaces, borders, interactive states, shadows, semantic tokens, typography). `--vs-fg-on-accent` stays `#ffffff` in both themes.
- `MenuPanel` hover/focus states and `ActivityBar` badge now use `--vs-fg-on-accent` for foreground text on `--vs-accent` and `--vs-bg-danger-hover` backgrounds, keeping Light theme contrast crisp.

## [0.3.0] - 2026-12-26

### Added

- Generic `EditorWatermark` component (centered dimmed quick actions with bordered `<kbd>` keycap chips).
- Generic `WelcomePage` component (responsive 2-column Start/Recent/Cards layout with optional `showOnStartup` checkbox).

## [0.2.0] - 2026-12-26

### Added

- Semantic Dark Modern theme tokens (`--vs-fg-danger`, `--vs-bg-danger-hover`, `--vs-fg-success`, `--vs-fg-warning`, `--vs-fg-info`, `--vs-border-separator`, `--vs-shadow-popover`).
- Pure viewport positioning helper (`computeFloatingPosition`, `FloatingPlacement`, `FloatingPoint`).
- Unified portal-rendered `MenuPanel` and `MenuEntry` contract (`item`, `heading`, `separator`, shortcuts, badges, checkmarks, links, `tone: 'default' | 'danger'`, arrow-key navigation).
- Cursor-anchored `ContextMenu` component.
- `WorkbenchShell` `bottomPanelPosition?: 'center' | 'full'` layout mode.
- `TabBarItem` optional metadata hooks (`title`, `suffix`, `className`).
- `StatusBar` optional `center` slot.
- `TitleBarControls` customizable toggle labels (`primaryToggleLabel`, `bottomToggleLabel`, `secondaryToggleLabel`).
- Release and versioning guide (`docs/RELEASING.md`).
- Public npm metadata for `@discoveraniket/workbench-ui`.

### Changed

- **Breaking:** `OverflowMenu` now renders via portal (`MenuPanel`) and uses `MenuEntry[]` directly (`OverflowMenuItem` alias and `separatorBefore` removed).

## [0.1.0] - 2026-12-25

### Added

- Layer 1 layout primitives: `WorkbenchShell` (configurable visibility, drag-to-collapse on release, double-click sash reset, `maximizedPane`, `react-resizable-panels` v4), `PaneCard`, `ResizeHandle`.
- Layer 2 chrome primitives: `ActionButton`, `ActivityBar` / `ActivityBarItem`, `CollapsibleSection`, `OverflowMenu`, `PaneControls`, `PaneHeader`, `StatusBar` / `StatusBarItem`, `TabBar` (concave active tabs, inactive dividers, `ResizeObserver` overflow), `TitleBarControls` (filled/outline panel toggle icons).
- VS Code Dark Modern token stylesheet (`src/styles/theme.css`).

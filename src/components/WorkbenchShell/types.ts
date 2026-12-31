import type { ReactNode } from 'react';

/** Size constraints for a resizable workbench pane (numbers = px, strings = CSS units like '%'). */
export interface WorkbenchPaneSize {
  defaultSize?: number | string;
  minSize?: number | string;
  maxSize?: number | string;
}

/** Optional default sizes and bounds for resizable workbench regions. */
export interface WorkbenchLayoutConfig {
  primarySideBar?: WorkbenchPaneSize;
  /** Applied to the horizontal center column (editor area + optional bottom panel). */
  centerColumn?: Pick<WorkbenchPaneSize, 'minSize'>;
  editorArea?: WorkbenchPaneSize;
  bottomPanel?: WorkbenchPaneSize;
  secondarySideBar?: WorkbenchPaneSize;
}

/** Pane currently expanded to fill its container area. */
export type WorkbenchMaximizedPane =
  'editorArea' | 'bottomPanel' | 'secondarySideBar' | null;

/** Horizontal placement of the bottom panel (`center` between sidebars, `full` across entire width). */
export type WorkbenchBottomPanelPosition = 'center' | 'full';

/** Props for {@link WorkbenchShell}. All slots are optional; all regions show by default unless hidden via `show*={false}`. */
export interface WorkbenchShellProps {
  /** Full-width top chrome bar (`--vs-titlebar-height`). */
  titleBar?: ReactNode;
  /** Fixed-width icon rail inside the left pane card (`--vs-activitybar-width`). */
  activityBar?: ReactNode;
  /** Left sidebar next to the activity bar inside the left pane card. */
  primarySideBar?: ReactNode;
  /** Main center canvas (default 72% height of center column, min 20%). */
  editorArea?: ReactNode;
  /** Bottom panel beneath the editor area (default 28% height of center column, min 10%). */
  bottomPanel?: ReactNode;
  /** Right auxiliary sidebar (default 20% width, min 12%, max 45%). */
  secondarySideBar?: ReactNode;
  /** Full-width bottom status bar (`--vs-statusbar-height`). */
  statusBar?: ReactNode;
  /** Show or hide the top title bar (defaults to `true`). */
  showTitleBar?: boolean;
  /** Show or hide the left activity bar rail (defaults to `true`). */
  showActivityBar?: boolean;
  /** Show or hide the left primary side bar (defaults to `true`). */
  showPrimarySideBar?: boolean;
  /** Show or hide the bottom panel (defaults to `true`). */
  showBottomPanel?: boolean;
  /** Show or hide the right secondary side bar (defaults to `true`). */
  showSecondarySideBar?: boolean;
  /** Show or hide the bottom status bar (defaults to `true`). */
  showStatusBar?: boolean;
  /** Enables VS Code-style drag-past-threshold snap-to-collapse on sidebars and bottom panel (defaults to `true`). */
  collapsible?: boolean;
  /** Horizontal span of the bottom panel (`'center'` or `'full'`). Defaults to `'center'`. */
  bottomPanelPosition?: WorkbenchBottomPanelPosition;
  /** Temporarily maximizes the editor area, bottom panel, or secondary side bar. */
  maximizedPane?: WorkbenchMaximizedPane;
  /** Called when the primary side bar collapses or expands via dragging. */
  onPrimarySideBarCollapseChange?: (collapsed: boolean) => void;
  /** Called when the bottom panel collapses or expands via dragging. */
  onBottomPanelCollapseChange?: (collapsed: boolean) => void;
  /** Called when the secondary side bar collapses or expands via dragging. */
  onSecondarySideBarCollapseChange?: (collapsed: boolean) => void;
  /** Optional size defaults and min/max bounds for resizable panes. */
  layout?: WorkbenchLayoutConfig;
  /** Optional additional CSS class name merged onto the root shell element. */
  className?: string;
}

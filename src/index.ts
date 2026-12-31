export { ActionButton } from './components/ActionButton';
export type {
  ActionButtonProps,
  ActionButtonSize,
} from './components/ActionButton';

export { ActivityBar, ActivityBarItem } from './components/ActivityBar';
export type {
  ActivityBarItemProps,
  ActivityBarProps,
} from './components/ActivityBar';

export { CollapsibleSection } from './components/CollapsibleSection';
export type { CollapsibleSectionProps } from './components/CollapsibleSection';

export { ContextMenu } from './components/ContextMenu';
export type { ContextMenuProps } from './components/ContextMenu';

export { EditorWatermark } from './components/EditorWatermark';
export type {
  EditorWatermarkItem,
  EditorWatermarkProps,
} from './components/EditorWatermark';

export { FloatingSurface } from './components/FloatingSurface';
export type { FloatingSurfaceProps } from './components/FloatingSurface';

export type {
  MenuActionItem,
  MenuEntry,
  MenuHeadingItem,
  MenuItemTone,
  MenuSeparatorItem,
} from './components/Menu';

export { OverflowMenu } from './components/OverflowMenu';
export type { OverflowMenuProps } from './components/OverflowMenu';

export { PaneCard } from './components/PaneCard';
export type { PaneCardProps, PaneCardVariant } from './components/PaneCard';

export { PaneControls } from './components/PaneControls';
export type { PaneControlsProps } from './components/PaneControls';

export { PaneHeader } from './components/PaneHeader';
export type { PaneHeaderProps } from './components/PaneHeader';

export { ResizeHandle } from './components/ResizeHandle';
export type {
  ResizeHandleProps,
  ResizeHandleOrientation,
} from './components/ResizeHandle';

export { StatusBar, StatusBarItem } from './components/StatusBar';
export type {
  StatusBarItemProps,
  StatusBarProps,
} from './components/StatusBar';

export { TabBar } from './components/TabBar';
export type {
  TabBarItem,
  TabBarProps,
  TabBarVariant,
} from './components/TabBar';

export { TitleBarControls } from './components/TitleBarControls';
export type { TitleBarControlsProps } from './components/TitleBarControls';

export { WelcomePage } from './components/WelcomePage';
export type {
  WelcomeActionItem,
  WelcomeCardItem,
  WelcomePageProps,
  WelcomeRecentItem,
} from './components/WelcomePage';

export { WorkbenchShell } from './components/WorkbenchShell';
export type {
  WorkbenchBottomPanelPosition,
  WorkbenchLayoutConfig,
  WorkbenchMaximizedPane,
  WorkbenchPaneSize,
  WorkbenchShellProps,
} from './components/WorkbenchShell';

export {
  applyWorkbenchTheme,
  resolveTheme,
  useWorkbenchState,
  useWorkbenchTheme,
} from './hooks';
export type {
  ResolvedTheme,
  ThemeMode,
  UseWorkbenchStateOptions,
  UseWorkbenchStateResult,
  UseWorkbenchThemeOptions,
  UseWorkbenchThemeResult,
} from './hooks';

export {
  createInitialWorkbenchState,
  isPrimarySideBarVisible,
  workbenchStateReducer,
} from './utils/workbenchState';
export type {
  WorkbenchRegion,
  WorkbenchState,
  WorkbenchStateAction,
} from './utils/workbenchState';

export { computeFloatingPosition } from './utils/floatingPosition';
export type {
  ComputedFloatingPosition,
  ComputeFloatingPositionParams,
  FloatingPlacement,
  FloatingPoint,
  FloatingRect,
} from './utils/floatingPosition';

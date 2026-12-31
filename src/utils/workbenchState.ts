import type {
  WorkbenchBottomPanelPosition,
  WorkbenchMaximizedPane,
} from '../components/WorkbenchShell';

/** Resizable shell region identifier used by toggle, close, and collapse actions. */
export type WorkbenchRegion = 'primary' | 'bottom' | 'secondary';

/** Serializable layout and active-view state for a workbench shell. */
export interface WorkbenchState {
  /** Currently selected activity bar view ID, or `null` when none is selected. */
  activeViewId: string | null;
  /** Whether the primary (left) side bar is enabled. */
  showPrimarySideBar: boolean;
  /** Whether the bottom panel is enabled. */
  showBottomPanel: boolean;
  /** Whether the secondary (right) side bar is enabled. */
  showSecondarySideBar: boolean;
  /** Horizontal span of the bottom panel (`'center'` or `'full'`). */
  bottomPanelPosition: WorkbenchBottomPanelPosition;
  /** Currently maximized pane, or `null`. */
  maximizedPane: WorkbenchMaximizedPane;
}

/** Discriminated union of actions handled by {@link workbenchStateReducer}. */
export type WorkbenchStateAction =
  | { type: 'selectActivityView'; viewId: string }
  | { type: 'toggleRegion'; region: WorkbenchRegion }
  | { type: 'closeRegion'; region: WorkbenchRegion }
  | { type: 'toggleMaximize'; pane: WorkbenchMaximizedPane }
  | { type: 'setCollapseState'; region: WorkbenchRegion; collapsed: boolean }
  | { type: 'setBottomPanelPosition'; position: WorkbenchBottomPanelPosition };

/** Builds a default {@link WorkbenchState} with partial overrides. */
export function createInitialWorkbenchState(
  overrides: Partial<WorkbenchState> = {}
): WorkbenchState {
  return {
    activeViewId: overrides.activeViewId ?? null,
    showPrimarySideBar: overrides.showPrimarySideBar ?? true,
    showBottomPanel: overrides.showBottomPanel ?? true,
    showSecondarySideBar: overrides.showSecondarySideBar ?? true,
    bottomPanelPosition: overrides.bottomPanelPosition ?? 'center',
    maximizedPane: overrides.maximizedPane ?? null,
  };
}

function isPrimaryOccludedByMaximize(state: WorkbenchState): boolean {
  if (state.maximizedPane === 'editorArea') return true;
  if (
    state.maximizedPane === 'secondarySideBar' &&
    state.showSecondarySideBar
  ) {
    return true;
  }
  if (
    state.bottomPanelPosition === 'full' &&
    state.maximizedPane === 'bottomPanel' &&
    state.showBottomPanel
  ) {
    return true;
  }
  return false;
}

function isSecondaryOccludedByMaximize(state: WorkbenchState): boolean {
  if (state.maximizedPane === 'editorArea') return true;
  if (
    state.bottomPanelPosition === 'full' &&
    state.maximizedPane === 'bottomPanel' &&
    state.showBottomPanel
  ) {
    return true;
  }
  return false;
}

/**
 * Returns `true` when the primary side bar is actually visible (enabled and
 * not occluded by a maximized editor area, secondary side bar, or full-width
 * bottom panel). Matches `WorkbenchShell` mounting rules exactly.
 */
export function isPrimarySideBarVisible(state: WorkbenchState): boolean {
  return state.showPrimarySideBar && !isPrimaryOccludedByMaximize(state);
}

function selectActivityView(
  state: WorkbenchState,
  viewId: string
): WorkbenchState {
  if (viewId === state.activeViewId && isPrimarySideBarVisible(state)) {
    return { ...state, showPrimarySideBar: false };
  }

  return {
    ...state,
    activeViewId: viewId,
    showPrimarySideBar: true,
    maximizedPane: isPrimaryOccludedByMaximize(state)
      ? null
      : state.maximizedPane,
  };
}

function toggleRegion(
  state: WorkbenchState,
  region: WorkbenchRegion
): WorkbenchState {
  if (region === 'primary') {
    if (isPrimaryOccludedByMaximize(state)) {
      return { ...state, maximizedPane: null, showPrimarySideBar: true };
    }
    return { ...state, showPrimarySideBar: !state.showPrimarySideBar };
  }

  if (region === 'bottom') {
    if (
      state.maximizedPane === 'editorArea' ||
      (state.maximizedPane === 'secondarySideBar' && state.showSecondarySideBar)
    ) {
      return { ...state, maximizedPane: null, showBottomPanel: true };
    }
    if (state.maximizedPane === 'bottomPanel' && state.showBottomPanel) {
      return { ...state, maximizedPane: null, showBottomPanel: false };
    }
    return { ...state, showBottomPanel: !state.showBottomPanel };
  }

  if (isSecondaryOccludedByMaximize(state)) {
    return { ...state, maximizedPane: null, showSecondarySideBar: true };
  }
  if (
    state.maximizedPane === 'secondarySideBar' &&
    state.showSecondarySideBar
  ) {
    return { ...state, maximizedPane: null, showSecondarySideBar: false };
  }
  return { ...state, showSecondarySideBar: !state.showSecondarySideBar };
}

function closeRegion(
  state: WorkbenchState,
  region: WorkbenchRegion
): WorkbenchState {
  if (region === 'primary') {
    return { ...state, showPrimarySideBar: false };
  }
  if (region === 'bottom') {
    return {
      ...state,
      showBottomPanel: false,
      maximizedPane:
        state.maximizedPane === 'bottomPanel' ? null : state.maximizedPane,
    };
  }
  return {
    ...state,
    showSecondarySideBar: false,
    maximizedPane:
      state.maximizedPane === 'secondarySideBar' ? null : state.maximizedPane,
  };
}

function toggleMaximize(
  state: WorkbenchState,
  pane: WorkbenchMaximizedPane
): WorkbenchState {
  if (pane === null) {
    return state.maximizedPane === null
      ? state
      : { ...state, maximizedPane: null };
  }
  if (state.maximizedPane === pane) {
    return { ...state, maximizedPane: null };
  }
  if (pane === 'bottomPanel') {
    return { ...state, showBottomPanel: true, maximizedPane: 'bottomPanel' };
  }
  if (pane === 'secondarySideBar') {
    return {
      ...state,
      showSecondarySideBar: true,
      maximizedPane: 'secondarySideBar',
    };
  }
  return { ...state, maximizedPane: 'editorArea' };
}

/**
 * Pure reducer implementing VS Code-standard workbench layout transitions:
 * active Activity Bar icon toggling, maximize exit on occluded pane reveal,
 * automatic maximize clearing on pane close, and drag-to-collapse syncing.
 */
export function workbenchStateReducer(
  state: WorkbenchState,
  action: WorkbenchStateAction
): WorkbenchState {
  switch (action.type) {
    case 'selectActivityView':
      return selectActivityView(state, action.viewId);
    case 'toggleRegion':
      return toggleRegion(state, action.region);
    case 'closeRegion':
      return closeRegion(state, action.region);
    case 'toggleMaximize':
      return toggleMaximize(state, action.pane);
    case 'setCollapseState':
      return action.collapsed ? closeRegion(state, action.region) : state;
    case 'setBottomPanelPosition':
      return state.bottomPanelPosition === action.position
        ? state
        : { ...state, bottomPanelPosition: action.position };
  }
}

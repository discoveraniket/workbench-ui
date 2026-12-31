import type { WorkbenchMaximizedPane } from '../components/WorkbenchShell';

export interface PlaygroundShellState {
  showPrimarySideBar: boolean;
  showBottomPanel: boolean;
  showSecondarySideBar: boolean;
  maximizedPane: WorkbenchMaximizedPane;
}

export type PlaygroundRegion = 'primary' | 'bottom' | 'secondary';

/**
 * Computes the next visibility and maximize state when toggling a region from
 * the title bar, matching VS Code behavior (exits maximize when revealing a
 * hidden pane or toggling the currently maximized pane).
 */
export function getNextRegionState(
  state: PlaygroundShellState,
  region: PlaygroundRegion
): PlaygroundShellState {
  const { maximizedPane } = state;

  if (region === 'primary') {
    if (
      maximizedPane === 'editorArea' ||
      maximizedPane === 'secondarySideBar'
    ) {
      return { ...state, maximizedPane: null, showPrimarySideBar: true };
    }
    return { ...state, showPrimarySideBar: !state.showPrimarySideBar };
  }

  if (region === 'bottom') {
    if (
      maximizedPane === 'editorArea' ||
      maximizedPane === 'secondarySideBar'
    ) {
      return { ...state, maximizedPane: null, showBottomPanel: true };
    }
    if (maximizedPane === 'bottomPanel') {
      return { ...state, maximizedPane: null, showBottomPanel: false };
    }
    return { ...state, showBottomPanel: !state.showBottomPanel };
  }

  if (maximizedPane === 'editorArea') {
    return { ...state, maximizedPane: null, showSecondarySideBar: true };
  }
  if (maximizedPane === 'secondarySideBar') {
    return { ...state, maximizedPane: null, showSecondarySideBar: false };
  }
  return { ...state, showSecondarySideBar: !state.showSecondarySideBar };
}

import { useCallback, useEffect, useReducer } from 'react';
import type {
  WorkbenchBottomPanelPosition,
  WorkbenchMaximizedPane,
} from '../components/WorkbenchShell';
import {
  createInitialWorkbenchState,
  isPrimarySideBarVisible,
  workbenchStateReducer,
  type WorkbenchRegion,
  type WorkbenchState,
} from '../utils/workbenchState';

/** Options for {@link useWorkbenchState}. */
export interface UseWorkbenchStateOptions extends Partial<WorkbenchState> {
  /**
   * Optional `localStorage` key for persisting active view, visibility flags,
   * and `bottomPanelPosition` (`maximizedPane` is never persisted).
   * Defaults to `null` (no storage access unless opted in).
   */
  storageKey?: string | null;
  /**
   * Enables standard VS Code frame shortcuts (`Ctrl/Cmd+B` primary side bar,
   * `Ctrl/Cmd+J` bottom panel, `Ctrl/Cmd+Alt+B` secondary side bar).
   * Defaults to `false`.
   */
  enableShortcuts?: boolean;
}

/** Return value of {@link useWorkbenchState}. */
export interface UseWorkbenchStateResult extends WorkbenchState {
  /** Derived flag: `true` only when the primary side bar is mounted and unoccluded. */
  isPrimarySideBarVisible: boolean;
  /** Selects a view on the activity bar; clicking the active visible view toggles the primary side bar closed. */
  selectActivityView: (viewId: string) => void;
  /** Toggles a region following VS Code maximize/reveal rules. */
  toggleRegion: (region: WorkbenchRegion) => void;
  /** Hides a region and clears `maximizedPane` if that region was maximized. */
  closeRegion: (region: WorkbenchRegion) => void;
  /** Toggles maximize for a pane (or clears maximize when passed `null`). */
  toggleMaximize: (pane: WorkbenchMaximizedPane) => void;
  /** Adapter for `WorkbenchShell`'s `on*CollapseChange` callbacks. */
  setCollapseState: (region: WorkbenchRegion, collapsed: boolean) => void;
  /** Switches the bottom panel span between `'center'` and `'full'`. */
  setBottomPanelPosition: (position: WorkbenchBottomPanelPosition) => void;
}

type PersistedWorkbenchState = Pick<
  WorkbenchState,
  | 'activeViewId'
  | 'showPrimarySideBar'
  | 'showBottomPanel'
  | 'showSecondarySideBar'
  | 'bottomPanelPosition'
>;

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

function readStoredState(
  storageKey: string | null | undefined,
  fallback: WorkbenchState
): WorkbenchState {
  if (!storageKey || typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;
    const record = parsed as Record<string, unknown>;
    return {
      ...fallback,
      activeViewId:
        typeof record.activeViewId === 'string' || record.activeViewId === null
          ? record.activeViewId
          : fallback.activeViewId,
      showPrimarySideBar:
        typeof record.showPrimarySideBar === 'boolean'
          ? record.showPrimarySideBar
          : fallback.showPrimarySideBar,
      showBottomPanel:
        typeof record.showBottomPanel === 'boolean'
          ? record.showBottomPanel
          : fallback.showBottomPanel,
      showSecondarySideBar:
        typeof record.showSecondarySideBar === 'boolean'
          ? record.showSecondarySideBar
          : fallback.showSecondarySideBar,
      bottomPanelPosition:
        record.bottomPanelPosition === 'center' ||
        record.bottomPanelPosition === 'full'
          ? record.bottomPanelPosition
          : fallback.bottomPanelPosition,
    };
  } catch {
    return fallback;
  }
}

function writeStoredState(
  storageKey: string | null | undefined,
  state: WorkbenchState
): void {
  if (!storageKey || typeof window === 'undefined') return;
  const payload: PersistedWorkbenchState = {
    activeViewId: state.activeViewId,
    showPrimarySideBar: state.showPrimarySideBar,
    showBottomPanel: state.showBottomPanel,
    showSecondarySideBar: state.showSecondarySideBar,
    bottomPanelPosition: state.bottomPanelPosition,
  };
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(payload));
  } catch {
    // Ignore storage errors (private mode, restricted contexts, quota limits).
  }
}

/**
 * Optional hook managing VS Code-standard workbench shell state (active view
 * toggling, region visibility, maximize/restore, drag-to-collapse sync,
 * opt-in `localStorage` persistence, and opt-in keyboard shortcuts).
 */
export function useWorkbenchState(
  options: UseWorkbenchStateOptions = {}
): UseWorkbenchStateResult {
  const {
    storageKey = null,
    enableShortcuts = false,
    activeViewId,
    showPrimarySideBar,
    showBottomPanel,
    showSecondarySideBar,
    bottomPanelPosition,
    maximizedPane,
  } = options;

  const [state, dispatch] = useReducer(workbenchStateReducer, undefined, () => {
    const initial = createInitialWorkbenchState({
      activeViewId,
      showPrimarySideBar,
      showBottomPanel,
      showSecondarySideBar,
      bottomPanelPosition,
      maximizedPane,
    });
    return readStoredState(storageKey, initial);
  });

  useEffect(() => {
    writeStoredState(storageKey, state);
  }, [storageKey, state]);

  useEffect(() => {
    if (!enableShortcuts || typeof window === 'undefined') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || isEditableTarget(event.target)) return;
      const mod = event.ctrlKey || event.metaKey;
      if (!mod || event.shiftKey) return;

      const key = event.key.toLowerCase();
      if (key === 'b' && !event.altKey) {
        event.preventDefault();
        dispatch({ type: 'toggleRegion', region: 'primary' });
      } else if (key === 'b' && event.altKey) {
        event.preventDefault();
        dispatch({ type: 'toggleRegion', region: 'secondary' });
      } else if (key === 'j' && !event.altKey) {
        event.preventDefault();
        dispatch({ type: 'toggleRegion', region: 'bottom' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enableShortcuts]);

  const selectActivityView = useCallback((viewId: string) => {
    dispatch({ type: 'selectActivityView', viewId });
  }, []);

  const toggleRegion = useCallback((region: WorkbenchRegion) => {
    dispatch({ type: 'toggleRegion', region });
  }, []);

  const closeRegion = useCallback((region: WorkbenchRegion) => {
    dispatch({ type: 'closeRegion', region });
  }, []);

  const toggleMaximize = useCallback((pane: WorkbenchMaximizedPane) => {
    dispatch({ type: 'toggleMaximize', pane });
  }, []);

  const setCollapseState = useCallback(
    (region: WorkbenchRegion, collapsed: boolean) => {
      dispatch({ type: 'setCollapseState', region, collapsed });
    },
    []
  );

  const setBottomPanelPosition = useCallback(
    (position: WorkbenchBottomPanelPosition) => {
      dispatch({ type: 'setBottomPanelPosition', position });
    },
    []
  );

  return {
    ...state,
    isPrimarySideBarVisible: isPrimarySideBarVisible(state),
    selectActivityView,
    toggleRegion,
    closeRegion,
    toggleMaximize,
    setCollapseState,
    setBottomPanelPosition,
  };
}

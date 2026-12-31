import { describe, expect, it } from 'vitest';
import {
  createInitialWorkbenchState,
  isPrimarySideBarVisible,
  workbenchStateReducer,
} from './workbenchState';

describe('workbenchState', () => {
  it('toggles primary side bar when clicking the active activity bar icon', () => {
    const initial = createInitialWorkbenchState({ activeViewId: 'files' });

    const closed = workbenchStateReducer(initial, {
      type: 'selectActivityView',
      viewId: 'files',
    });
    expect(closed.showPrimarySideBar).toBe(false);
    expect(closed.activeViewId).toBe('files');
    expect(isPrimarySideBarVisible(closed)).toBe(false);

    const reopened = workbenchStateReducer(closed, {
      type: 'selectActivityView',
      viewId: 'files',
    });
    expect(reopened.showPrimarySideBar).toBe(true);
    expect(isPrimarySideBarVisible(reopened)).toBe(true);
  });

  it('switches view and opens primary side bar when clicking an inactive icon', () => {
    const closed = createInitialWorkbenchState({
      activeViewId: 'files',
      showPrimarySideBar: false,
    });

    const next = workbenchStateReducer(closed, {
      type: 'selectActivityView',
      viewId: 'search',
    });
    expect(next.activeViewId).toBe('search');
    expect(next.showPrimarySideBar).toBe(true);
  });

  it('reveals primary side bar and exits maximize when occluded', () => {
    const occludedCases = [
      createInitialWorkbenchState({
        activeViewId: 'files',
        maximizedPane: 'editorArea',
      }),
      createInitialWorkbenchState({
        activeViewId: 'files',
        maximizedPane: 'secondarySideBar',
      }),
      createInitialWorkbenchState({
        activeViewId: 'files',
        bottomPanelPosition: 'full',
        maximizedPane: 'bottomPanel',
      }),
    ];

    for (const state of occludedCases) {
      expect(isPrimarySideBarVisible(state)).toBe(false);
      const next = workbenchStateReducer(state, {
        type: 'selectActivityView',
        viewId: 'files',
      });
      expect(next.showPrimarySideBar).toBe(true);
      expect(next.maximizedPane).toBeNull();
      expect(isPrimarySideBarVisible(next)).toBe(true);
    }
  });

  it('keeps center-mode bottom panel maximized when toggling active icon', () => {
    const state = createInitialWorkbenchState({
      activeViewId: 'files',
      bottomPanelPosition: 'center',
      maximizedPane: 'bottomPanel',
    });
    expect(isPrimarySideBarVisible(state)).toBe(true);

    const hidden = workbenchStateReducer(state, {
      type: 'selectActivityView',
      viewId: 'files',
    });
    expect(hidden.showPrimarySideBar).toBe(false);
    expect(hidden.maximizedPane).toBe('bottomPanel');

    const switched = workbenchStateReducer(hidden, {
      type: 'selectActivityView',
      viewId: 'search',
    });
    expect(switched.activeViewId).toBe('search');
    expect(switched.showPrimarySideBar).toBe(true);
    expect(switched.maximizedPane).toBe('bottomPanel');
  });

  it('exits full-mode bottom maximize when toggling secondary side bar', () => {
    const state = createInitialWorkbenchState({
      bottomPanelPosition: 'full',
      maximizedPane: 'bottomPanel',
      showSecondarySideBar: false,
    });

    const next = workbenchStateReducer(state, {
      type: 'toggleRegion',
      region: 'secondary',
    });
    expect(next.maximizedPane).toBeNull();
    expect(next.showSecondarySideBar).toBe(true);
  });

  it('clears maximizedPane when closing or collapsing the maximized pane', () => {
    const state = createInitialWorkbenchState({
      maximizedPane: 'bottomPanel',
    });

    const kept = workbenchStateReducer(state, {
      type: 'closeRegion',
      region: 'secondary',
    });
    expect(kept.showSecondarySideBar).toBe(false);
    expect(kept.maximizedPane).toBe('bottomPanel');

    const collapsed = workbenchStateReducer(state, {
      type: 'setCollapseState',
      region: 'bottom',
      collapsed: true,
    });
    expect(collapsed.showBottomPanel).toBe(false);
    expect(collapsed.maximizedPane).toBeNull();

    expect(
      workbenchStateReducer(state, {
        type: 'setCollapseState',
        region: 'bottom',
        collapsed: false,
      })
    ).toBe(state);
  });

  it('toggles maximize and auto-shows hidden pane when maximizing it', () => {
    const hidden = createInitialWorkbenchState({ showBottomPanel: false });

    const maximized = workbenchStateReducer(hidden, {
      type: 'toggleMaximize',
      pane: 'bottomPanel',
    });
    expect(maximized.showBottomPanel).toBe(true);
    expect(maximized.maximizedPane).toBe('bottomPanel');

    const restored = workbenchStateReducer(maximized, {
      type: 'toggleMaximize',
      pane: 'bottomPanel',
    });
    expect(restored.maximizedPane).toBeNull();
  });
});

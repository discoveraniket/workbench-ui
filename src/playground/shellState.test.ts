import { describe, expect, it } from 'vitest';
import { getNextRegionState, type PlaygroundShellState } from './shellState';

const baseState: PlaygroundShellState = {
  showPrimarySideBar: true,
  showBottomPanel: true,
  showSecondarySideBar: true,
  maximizedPane: null,
};

describe('playground shellState', () => {
  it('toggles region visibility normally when no pane is maximized', () => {
    expect(getNextRegionState(baseState, 'primary').showPrimarySideBar).toBe(
      false
    );
    expect(getNextRegionState(baseState, 'bottom').showBottomPanel).toBe(false);
    expect(
      getNextRegionState(baseState, 'secondary').showSecondarySideBar
    ).toBe(false);
  });

  it('exits maximize and shows target when toggling primary while secondary is maximized', () => {
    const next = getNextRegionState(
      {
        ...baseState,
        showPrimarySideBar: false,
        maximizedPane: 'secondarySideBar',
      },
      'primary'
    );
    expect(next.maximizedPane).toBeNull();
    expect(next.showPrimarySideBar).toBe(true);
  });

  it('keeps bottom maximized when toggling primary in center mode', () => {
    const next = getNextRegionState(
      { ...baseState, maximizedPane: 'bottomPanel' },
      'primary'
    );
    expect(next.maximizedPane).toBe('bottomPanel');
    expect(next.showPrimarySideBar).toBe(false);
  });

  it('exits maximize and hides the pane when toggling the maximized pane itself', () => {
    expect(
      getNextRegionState(
        { ...baseState, maximizedPane: 'bottomPanel' },
        'bottom'
      )
    ).toMatchObject({ maximizedPane: null, showBottomPanel: false });
    expect(
      getNextRegionState(
        { ...baseState, maximizedPane: 'secondarySideBar' },
        'secondary'
      )
    ).toMatchObject({ maximizedPane: null, showSecondarySideBar: false });
  });
});

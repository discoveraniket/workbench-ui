import { act, fireEvent, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useWorkbenchState } from './useWorkbenchState';

describe('useWorkbenchState', () => {
  it('toggles primary side bar when clicking the active view icon', () => {
    const { result } = renderHook(() =>
      useWorkbenchState({ activeViewId: 'files' })
    );

    expect(result.current.isPrimarySideBarVisible).toBe(true);

    act(() => {
      result.current.selectActivityView('files');
    });
    expect(result.current.showPrimarySideBar).toBe(false);
    expect(result.current.isPrimarySideBarVisible).toBe(false);

    act(() => {
      result.current.selectActivityView('search');
    });
    expect(result.current.activeViewId).toBe('search');
    expect(result.current.showPrimarySideBar).toBe(true);
    expect(result.current.isPrimarySideBarVisible).toBe(true);
  });

  it('does not touch localStorage when storageKey is null', () => {
    const setItemSpy = vi.spyOn(window.localStorage, 'setItem');
    const { result } = renderHook(() =>
      useWorkbenchState({ activeViewId: 'files', storageKey: null })
    );

    act(() => {
      result.current.toggleRegion('bottom');
    });

    expect(setItemSpy).not.toHaveBeenCalled();
    setItemSpy.mockRestore();
  });

  it('persists layout flags without persisting maximizedPane and ignores corrupt JSON', () => {
    const key = 'test-workbench-state';
    const first = renderHook(() =>
      useWorkbenchState({ activeViewId: 'files', storageKey: key })
    );

    act(() => {
      first.result.current.selectActivityView('search');
      first.result.current.toggleRegion('bottom');
      first.result.current.toggleMaximize('editorArea');
      first.result.current.setBottomPanelPosition('full');
    });
    first.unmount();

    const second = renderHook(() =>
      useWorkbenchState({ activeViewId: 'files', storageKey: key })
    );
    expect(second.result.current.activeViewId).toBe('search');
    expect(second.result.current.showBottomPanel).toBe(false);
    expect(second.result.current.bottomPanelPosition).toBe('full');
    expect(second.result.current.maximizedPane).toBeNull();
    second.unmount();

    window.localStorage.setItem(key, '{bad-json');
    const third = renderHook(() =>
      useWorkbenchState({ activeViewId: 'files', storageKey: key })
    );
    expect(third.result.current.activeViewId).toBe('files');
    expect(third.result.current.showBottomPanel).toBe(true);
  });

  it('handles opt-in Ctrl/Cmd shortcuts and ignores editable inputs', () => {
    const disabledHook = renderHook(() => useWorkbenchState());
    fireEvent.keyDown(window, { key: 'b', ctrlKey: true });
    expect(disabledHook.result.current.showPrimarySideBar).toBe(true);
    disabledHook.unmount();

    const enabledHook = renderHook(() =>
      useWorkbenchState({ enableShortcuts: true })
    );
    fireEvent.keyDown(window, { key: 'b', ctrlKey: true });
    expect(enabledHook.result.current.showPrimarySideBar).toBe(false);

    fireEvent.keyDown(window, { key: 'j', ctrlKey: true });
    expect(enabledHook.result.current.showBottomPanel).toBe(false);

    fireEvent.keyDown(window, { key: 'b', ctrlKey: true, altKey: true });
    expect(enabledHook.result.current.showSecondarySideBar).toBe(false);

    const input = document.createElement('input');
    document.body.appendChild(input);
    fireEvent.keyDown(input, { key: 'b', ctrlKey: true });
    expect(enabledHook.result.current.showPrimarySideBar).toBe(false);
    input.remove();
  });
});

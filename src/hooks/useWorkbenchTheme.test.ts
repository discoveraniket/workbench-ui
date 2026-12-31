import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  applyWorkbenchTheme,
  resolveTheme,
  useWorkbenchTheme,
} from './useWorkbenchTheme';

interface MockMatchMedia {
  setMatches: (next: boolean) => void;
}

function installMatchMedia(initialDark: boolean): MockMatchMedia {
  let matches = initialDark;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      get matches() {
        return matches;
      },
      media: query,
      onchange: null,
      addEventListener: (
        _event: string,
        listener: (event: MediaQueryListEvent) => void
      ) => {
        listeners.add(listener);
      },
      removeEventListener: (
        _event: string,
        listener: (event: MediaQueryListEvent) => void
      ) => {
        listeners.delete(listener);
      },
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  return {
    setMatches(next: boolean) {
      matches = next;
      const event = { matches: next } as MediaQueryListEvent;
      listeners.forEach((listener) => listener(event));
    },
  };
}

describe('useWorkbenchTheme', () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    delete document.documentElement.dataset.theme;
  });

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: originalMatchMedia,
    });
  });

  it('defaults to system mode and tracks prefers-color-scheme changes', () => {
    const media = installMatchMedia(true);
    const { result } = renderHook(() => useWorkbenchTheme());

    expect(result.current.mode).toBe('system');
    expect(result.current.resolvedTheme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');

    act(() => {
      media.setMatches(false);
    });

    expect(result.current.mode).toBe('system');
    expect(result.current.resolvedTheme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('switches modes and toggles from the resolved theme', () => {
    installMatchMedia(false);
    const { result } = renderHook(() => useWorkbenchTheme());

    expect(result.current.resolvedTheme).toBe('light');

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.mode).toBe('dark');
    expect(result.current.resolvedTheme).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');

    act(() => {
      result.current.setMode('light');
    });

    expect(result.current.mode).toBe('light');
    expect(result.current.resolvedTheme).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('does not touch localStorage when storageKey is null', () => {
    installMatchMedia(true);
    const setItemSpy = vi.spyOn(window.localStorage, 'setItem');
    const { result } = renderHook(() =>
      useWorkbenchTheme({ storageKey: null })
    );

    act(() => {
      result.current.setMode('light');
    });

    expect(setItemSpy).not.toHaveBeenCalled();
    setItemSpy.mockRestore();
  });

  it('persists and restores valid values when storageKey is provided', () => {
    installMatchMedia(true);
    const key = 'test-theme-mode';

    const first = renderHook(() => useWorkbenchTheme({ storageKey: key }));
    act(() => {
      first.result.current.setMode('light');
    });
    expect(window.localStorage.getItem(key)).toBe('light');
    first.unmount();

    const second = renderHook(() => useWorkbenchTheme({ storageKey: key }));
    expect(second.result.current.mode).toBe('light');
    expect(second.result.current.resolvedTheme).toBe('light');
    second.unmount();

    window.localStorage.setItem(key, 'invalid-value');
    const third = renderHook(() =>
      useWorkbenchTheme({ storageKey: key, defaultMode: 'dark' })
    );
    expect(third.result.current.mode).toBe('dark');
  });

  it('exports SSR-safe resolveTheme and applyWorkbenchTheme helpers', () => {
    const customTarget = document.createElement('div');
    applyWorkbenchTheme('light', customTarget);
    expect(customTarget.dataset.theme).toBe('light');
    expect(resolveTheme('dark')).toBe('dark');
    expect(resolveTheme('light')).toBe('light');
  });
});

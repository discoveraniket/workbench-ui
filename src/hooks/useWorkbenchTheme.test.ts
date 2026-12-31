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

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

describe('useWorkbenchTheme', () => {
  const originalMatchMedia = window.matchMedia;
  const originalLocalStorageDescriptor = Object.getOwnPropertyDescriptor(
    window,
    'localStorage'
  );
  let memoryStorage: Storage;

  beforeEach(() => {
    memoryStorage = createMemoryStorage();
    Object.defineProperty(window, 'localStorage', {
      writable: true,
      configurable: true,
      value: memoryStorage,
    });
    delete document.documentElement.dataset.theme;
  });

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: originalMatchMedia,
    });
    if (originalLocalStorageDescriptor) {
      Object.defineProperty(
        window,
        'localStorage',
        originalLocalStorageDescriptor
      );
    }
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
    const setItemSpy = vi.spyOn(memoryStorage, 'setItem');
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

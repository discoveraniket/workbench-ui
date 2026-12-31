import { useCallback, useEffect, useState } from 'react';

/** User-selected theme preference. `'system'` tracks `prefers-color-scheme`. */
export type ThemeMode = 'dark' | 'light' | 'system';

/** Effective visual theme applied to the DOM via `data-theme`. */
export type ResolvedTheme = 'dark' | 'light';

/** Options for {@link useWorkbenchTheme}. */
export interface UseWorkbenchThemeOptions {
  /** Initial fallback when no stored preference exists. Defaults to `'system'`. */
  defaultMode?: ThemeMode;
  /**
   * Optional `localStorage` key used to persist `ThemeMode`.
   * Defaults to `null` (library does not touch `localStorage` unless opted in).
   */
  storageKey?: string | null;
  /**
   * Target element receiving the `data-theme` attribute.
   * Defaults to `document.documentElement` when running in a browser.
   */
  target?: HTMLElement | null;
}

/** Return value of {@link useWorkbenchTheme}. */
export interface UseWorkbenchThemeResult {
  /** Current preference (`'dark' | 'light' | 'system'`). */
  mode: ThemeMode;
  /** Effective applied theme (`'dark' | 'light'`). */
  resolvedTheme: ResolvedTheme;
  /** Updates `mode`, persists if `storageKey` is set, and updates `data-theme`. */
  setMode: (mode: ThemeMode) => void;
  /** Convenience toggle between `'light'` and `'dark'` based on `resolvedTheme`. */
  toggleTheme: () => void;
}

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';

function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'dark' || value === 'light' || value === 'system';
}

function getSystemTheme(): ResolvedTheme {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return 'dark';
  }
  return window.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light';
}

function readStoredMode(
  storageKey: string | null | undefined,
  fallback: ThemeMode
): ThemeMode {
  if (!storageKey || typeof window === 'undefined') {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    return isThemeMode(raw) ? raw : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredMode(
  storageKey: string | null | undefined,
  mode: ThemeMode
): void {
  if (!storageKey || typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(storageKey, mode);
  } catch {
    // Ignore storage errors (private mode, restricted contexts, quota limits).
  }
}

/**
 * Resolves a {@link ThemeMode} preference to a concrete `'dark' | 'light'` theme.
 * Falls back to `'dark'` when `window.matchMedia` is unavailable (e.g. SSR/jsdom).
 */
export function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode === 'system') {
    return getSystemTheme();
  }
  return mode;
}

/**
 * Applies a {@link ResolvedTheme} to the DOM by setting `data-theme` on `target`
 * (defaults to `document.documentElement`).
 */
export function applyWorkbenchTheme(
  theme: ResolvedTheme,
  target?: HTMLElement | null
): void {
  const element =
    target ??
    (typeof document !== 'undefined' ? document.documentElement : null);
  if (!element) {
    return;
  }
  element.dataset.theme = theme;
}

/**
 * Optional hook implementing the standard `data-theme` contract for `@discoveraniket/workbench-ui`.
 * Consuming apps may adopt this hook, use {@link applyWorkbenchTheme} / {@link resolveTheme} directly,
 * or manage `document.documentElement.dataset.theme` on their own.
 */
export function useWorkbenchTheme(
  options: UseWorkbenchThemeOptions = {}
): UseWorkbenchThemeResult {
  const { defaultMode = 'system', storageKey = null, target } = options;

  const [mode, setModeState] = useState<ThemeMode>(() =>
    readStoredMode(storageKey, defaultMode)
  );
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    resolveTheme(mode)
  );

  useEffect(() => {
    const nextResolved = resolveTheme(mode);
    setResolvedTheme(nextResolved);
    applyWorkbenchTheme(nextResolved, target);

    if (
      mode !== 'system' ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const mediaQuery = window.matchMedia(DARK_MEDIA_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      const updated: ResolvedTheme = event.matches ? 'dark' : 'light';
      setResolvedTheme(updated);
      applyWorkbenchTheme(updated, target);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [mode, target]);

  const setMode = useCallback(
    (nextMode: ThemeMode) => {
      setModeState(nextMode);
      writeStoredMode(storageKey, nextMode);
    },
    [storageKey]
  );

  const toggleTheme = useCallback(() => {
    setModeState((current) => {
      const next: ThemeMode =
        resolveTheme(current) === 'dark' ? 'light' : 'dark';
      writeStoredMode(storageKey, next);
      return next;
    });
  }, [storageKey]);

  return { mode, resolvedTheme, setMode, toggleTheme };
}

import { useEffect, useState } from 'react';
import {
  usePanelRef,
  type Layout,
  type LayoutChangedMeta,
} from 'react-resizable-panels';
import { layoutsEqual, type SavedLayouts } from './layoutState';

interface UseWorkbenchLayoutOptions {
  showPrimarySideBar: boolean;
  showBottomPanel: boolean;
  showSecondarySideBar: boolean;
  isFullBottom: boolean;
  isEditorMaximized: boolean;
  isSecondaryMaximized: boolean;
  isBottomMaximized: boolean;
  onPrimarySideBarCollapseChange?: (collapsed: boolean) => void;
  onBottomPanelCollapseChange?: (collapsed: boolean) => void;
  onSecondarySideBarCollapseChange?: (collapsed: boolean) => void;
}

/**
 * Manages panel refs, collapse state, and saved layout ratios across
 * maximize/restore cycles for {@link WorkbenchShell}.
 */
export function useWorkbenchLayout({
  showPrimarySideBar,
  showBottomPanel,
  showSecondarySideBar,
  isFullBottom,
  isEditorMaximized,
  isSecondaryMaximized,
  isBottomMaximized,
  onPrimarySideBarCollapseChange,
  onBottomPanelCollapseChange,
  onSecondarySideBarCollapseChange,
}: UseWorkbenchLayoutOptions) {
  const primaryRef = usePanelRef();
  const bottomRef = usePanelRef();
  const secondaryRef = usePanelRef();

  const [isPrimaryCollapsed, setIsPrimaryCollapsed] = useState(false);
  const [isBottomCollapsed, setIsBottomCollapsed] = useState(false);
  const [isSecondaryCollapsed, setIsSecondaryCollapsed] = useState(false);
  const [savedLayouts, setSavedLayouts] = useState<SavedLayouts>({});

  const isPrimaryMounted =
    showPrimarySideBar &&
    !isEditorMaximized &&
    !isSecondaryMaximized &&
    !(isFullBottom && isBottomMaximized);
  const isBottomMounted =
    showBottomPanel && !isEditorMaximized && !isSecondaryMaximized;
  const isSecondaryMounted =
    showSecondarySideBar &&
    !isEditorMaximized &&
    !(isFullBottom && isBottomMaximized);

  useEffect(() => {
    if (!isPrimaryMounted) setIsPrimaryCollapsed(false);
  }, [isPrimaryMounted]);

  useEffect(() => {
    if (!isBottomMounted) setIsBottomCollapsed(false);
  }, [isBottomMounted]);

  useEffect(() => {
    if (!isSecondaryMounted) setIsSecondaryCollapsed(false);
  }, [isSecondaryMounted]);

  const saveLayout = (key: keyof SavedLayouts, next: Layout) => {
    setSavedLayouts((prev) =>
      layoutsEqual(prev[key], next) ? prev : { ...prev, [key]: next }
    );
  };

  const handleBottomLayoutChanged = (
    key: 'center' | 'outer',
    nextLayout: Layout,
    meta: LayoutChangedMeta
  ) => {
    const next = Boolean(bottomRef.current?.isCollapsed());
    if (!next) {
      saveLayout(key, meta.requestedLayout ?? nextLayout);
    }
    setIsBottomCollapsed((prev) => {
      if (prev !== next) {
        onBottomPanelCollapseChange?.(next);
      }
      return next;
    });
  };

  const handleMiddleLayoutChanged = (
    nextLayout: Layout,
    meta: LayoutChangedMeta
  ) => {
    const nextPrimary = showPrimarySideBar
      ? Boolean(primaryRef.current?.isCollapsed())
      : false;
    const nextSecondary = showSecondarySideBar
      ? Boolean(secondaryRef.current?.isCollapsed())
      : false;

    if (!nextPrimary && !nextSecondary) {
      saveLayout('middle', meta.requestedLayout ?? nextLayout);
    }

    if (showPrimarySideBar) {
      setIsPrimaryCollapsed((prev) => {
        if (prev !== nextPrimary) {
          onPrimarySideBarCollapseChange?.(nextPrimary);
        }
        return nextPrimary;
      });
    }
    if (showSecondarySideBar) {
      setIsSecondaryCollapsed((prev) => {
        if (prev !== nextSecondary) {
          onSecondarySideBarCollapseChange?.(nextSecondary);
        }
        return nextSecondary;
      });
    }
  };

  return {
    primaryRef,
    bottomRef,
    secondaryRef,
    isPrimaryCollapsed,
    setIsPrimaryCollapsed,
    isBottomCollapsed,
    setIsBottomCollapsed,
    isSecondaryCollapsed,
    setIsSecondaryCollapsed,
    savedLayouts,
    handleBottomLayoutChanged,
    handleMiddleLayoutChanged,
  };
}

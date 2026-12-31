import { useEffect, useState } from 'react';
import {
  Group,
  Panel,
  usePanelRef,
  type Layout,
  type LayoutChangedMeta,
} from 'react-resizable-panels';
import { PaneCard } from '../PaneCard';
import { ResizeHandle } from '../ResizeHandle';
import {
  getValidDefaultLayout,
  layoutsEqual,
  type SavedLayouts,
} from './layoutState';
import type { WorkbenchShellProps } from './types';
import styles from './WorkbenchShell.module.css';

/**
 * Full-viewport VS Code-inspired workbench shell with configurable region visibility,
 * drag-to-collapse, double-click sash reset, maximize/restore, and draggable panes
 * backed by `react-resizable-panels` v4 (`Group`, `Panel`, `Separator`).
 */
export function WorkbenchShell({
  titleBar,
  activityBar,
  primarySideBar,
  editorArea,
  bottomPanel,
  secondarySideBar,
  statusBar,
  showTitleBar = true,
  showActivityBar = true,
  showPrimarySideBar = true,
  showBottomPanel = true,
  showSecondarySideBar = true,
  showStatusBar = true,
  collapsible = true,
  bottomPanelPosition = 'center',
  maximizedPane = null,
  onPrimarySideBarCollapseChange,
  onBottomPanelCollapseChange,
  onSecondarySideBarCollapseChange,
  layout,
  className,
}: WorkbenchShellProps) {
  const primaryRef = usePanelRef();
  const bottomRef = usePanelRef();
  const secondaryRef = usePanelRef();

  const [isPrimaryCollapsed, setIsPrimaryCollapsed] = useState(false);
  const [isBottomCollapsed, setIsBottomCollapsed] = useState(false);
  const [isSecondaryCollapsed, setIsSecondaryCollapsed] = useState(false);
  const [savedLayouts, setSavedLayouts] = useState<SavedLayouts>({});

  const primaryDefault = layout?.primarySideBar?.defaultSize ?? '20%';
  const editorDefault = layout?.editorArea?.defaultSize ?? '72%';
  const bottomDefault = layout?.bottomPanel?.defaultSize ?? '28%';
  const secondaryDefault = layout?.secondarySideBar?.defaultSize ?? '20%';

  const isFullBottom = bottomPanelPosition === 'full';
  const isEditorMaximized = maximizedPane === 'editorArea';
  const isSecondaryMaximized =
    maximizedPane === 'secondarySideBar' && showSecondarySideBar;
  const isBottomMaximized = maximizedPane === 'bottomPanel' && showBottomPanel;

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

  const rootClassName = className
    ? `${styles.container} ${className}`
    : styles.container;

  const hasHorizontalSides = showPrimarySideBar || showSecondarySideBar;

  const standaloneActivityRail = showActivityBar ? (
    <PaneCard variant="surface" className={styles.activityRailCard}>
      <nav className={styles.activityBarSolo} aria-label="Activity bar">
        {activityBar}
      </nav>
    </PaneCard>
  ) : null;

  const editorCard = (
    <PaneCard variant="editor" className={styles.panelFill}>
      <main className={styles.editorContent} aria-label="Editor area">
        {editorArea}
      </main>
    </PaneCard>
  );

  const bottomCard = (
    <PaneCard variant="surface" className={styles.panelFill}>
      <section className={styles.panelContent} aria-label="Bottom panel">
        {bottomPanel}
      </section>
    </PaneCard>
  );

  const secondaryCard = (
    <PaneCard variant="surface" className={styles.panelFill}>
      <aside
        className={styles.secondaryContent}
        aria-label="Secondary side bar"
      >
        {secondarySideBar}
      </aside>
    </PaneCard>
  );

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

  const bottomHandle = (
    <ResizeHandle
      orientation="horizontal"
      hideGrip={isBottomCollapsed}
      title="Double-click to reset panel size"
      onDoubleClick={() => bottomRef.current?.resize(bottomDefault)}
    />
  );

  const bottomPanelNode = (
    <Panel
      id="bottom-panel"
      panelRef={bottomRef}
      collapsible={collapsible}
      defaultSize={bottomDefault}
      minSize={layout?.bottomPanel?.minSize ?? '10%'}
      maxSize={layout?.bottomPanel?.maxSize}
      onResize={() => {
        setIsBottomCollapsed(Boolean(bottomRef.current?.isCollapsed()));
      }}
    >
      {bottomCard}
    </Panel>
  );

  const middlePanelIds = [
    ...(showPrimarySideBar ? ['primary-sidebar'] : []),
    'center-column',
    ...(showSecondarySideBar ? ['secondary-sidebar'] : []),
  ];

  const renderCenterContent = () => {
    if (isBottomMaximized && !isFullBottom) {
      return <div className={styles.centerColumn}>{bottomCard}</div>;
    }

    if (!isFullBottom && showBottomPanel) {
      return (
        <Group
          id="vs-center-group"
          orientation="vertical"
          className={styles.centerColumn}
          defaultLayout={getValidDefaultLayout(savedLayouts.center, [
            'editor-area',
            'bottom-panel',
          ])}
          onLayoutChanged={(nextLayout, meta) =>
            handleBottomLayoutChanged('center', nextLayout, meta)
          }
        >
          <Panel
            id="editor-area"
            defaultSize={editorDefault}
            minSize={layout?.editorArea?.minSize ?? '20%'}
            maxSize={layout?.editorArea?.maxSize}
          >
            {editorCard}
          </Panel>

          {bottomHandle}
          {bottomPanelNode}
        </Group>
      );
    }

    return <div className={styles.centerColumn}>{editorCard}</div>;
  };

  const leftPanel = showPrimarySideBar ? (
    <Panel
      id="primary-sidebar"
      panelRef={primaryRef}
      collapsible={collapsible}
      collapsedSize={showActivityBar ? 50 : 0}
      defaultSize={primaryDefault}
      minSize={layout?.primarySideBar?.minSize ?? '12%'}
      maxSize={layout?.primarySideBar?.maxSize ?? '45%'}
      onResize={() => {
        setIsPrimaryCollapsed(Boolean(primaryRef.current?.isCollapsed()));
      }}
    >
      <PaneCard variant="surface" className={styles.panelFill}>
        {showActivityBar && (
          <nav
            className={
              isPrimaryCollapsed ? styles.activityBarSolo : styles.activityBar
            }
            aria-label="Activity bar"
          >
            {activityBar}
          </nav>
        )}
        {!isPrimaryCollapsed && (
          <aside
            className={styles.primarySideBar}
            aria-label="Primary side bar"
          >
            {primarySideBar}
          </aside>
        )}
      </PaneCard>
    </Panel>
  ) : null;

  const rightPanel = showSecondarySideBar ? (
    <Panel
      id="secondary-sidebar"
      panelRef={secondaryRef}
      collapsible={collapsible}
      defaultSize={secondaryDefault}
      minSize={layout?.secondarySideBar?.minSize ?? '12%'}
      maxSize={layout?.secondarySideBar?.maxSize ?? '45%'}
      onResize={() => {
        setIsSecondaryCollapsed(Boolean(secondaryRef.current?.isCollapsed()));
      }}
    >
      {secondaryCard}
    </Panel>
  ) : null;

  const centerContent = renderCenterContent();

  const upperRow = (
    <div className={styles.middleRowWrapper}>
      {!showPrimarySideBar && standaloneActivityRail}

      {hasHorizontalSides ? (
        <Group
          id="vs-middle-group"
          orientation="horizontal"
          className={styles.middleRow}
          defaultLayout={getValidDefaultLayout(
            savedLayouts.middle,
            middlePanelIds
          )}
          onLayoutChanged={handleMiddleLayoutChanged}
        >
          {leftPanel}
          {showPrimarySideBar && (
            <ResizeHandle
              orientation="vertical"
              hideGrip={isPrimaryCollapsed}
              title="Double-click to reset sidebar size"
              onDoubleClick={() => primaryRef.current?.resize(primaryDefault)}
            />
          )}

          <Panel
            id="center-column"
            minSize={layout?.centerColumn?.minSize ?? '25%'}
          >
            {centerContent}
          </Panel>

          {showSecondarySideBar && (
            <ResizeHandle
              orientation="vertical"
              hideGrip={isSecondaryCollapsed}
              title="Double-click to reset sidebar size"
              onDoubleClick={() =>
                secondaryRef.current?.resize(secondaryDefault)
              }
            />
          )}
          {rightPanel}
        </Group>
      ) : (
        <div className={styles.middleRow}>{centerContent}</div>
      )}
    </div>
  );

  const renderMainContent = () => {
    if (isEditorMaximized) {
      return (
        <div className={styles.middleRowWrapper}>
          {standaloneActivityRail}
          <div className={styles.middleRow}>{editorCard}</div>
        </div>
      );
    }

    if (isSecondaryMaximized) {
      return (
        <div className={styles.middleRowWrapper}>
          {standaloneActivityRail}
          <div className={styles.middleRow}>{secondaryCard}</div>
        </div>
      );
    }

    if (isFullBottom && isBottomMaximized) {
      return (
        <div className={styles.middleRowWrapper}>
          <div className={styles.middleRow}>{bottomCard}</div>
        </div>
      );
    }

    if (isFullBottom && showBottomPanel) {
      return (
        <Group
          id="vs-outer-vertical-group"
          orientation="vertical"
          className={styles.middleRow}
          defaultLayout={getValidDefaultLayout(savedLayouts.outer, [
            'upper-workbench-row',
            'bottom-panel',
          ])}
          onLayoutChanged={(nextLayout, meta) =>
            handleBottomLayoutChanged('outer', nextLayout, meta)
          }
        >
          <Panel
            id="upper-workbench-row"
            defaultSize={editorDefault}
            minSize={layout?.editorArea?.minSize ?? '20%'}
          >
            {upperRow}
          </Panel>

          {bottomHandle}

          <Panel
            id="bottom-panel"
            panelRef={bottomRef}
            collapsible={collapsible}
            defaultSize={bottomDefault}
            minSize={layout?.bottomPanel?.minSize ?? '10%'}
            maxSize={layout?.bottomPanel?.maxSize}
            onResize={() => {
              setIsBottomCollapsed(Boolean(bottomRef.current?.isCollapsed()));
            }}
          >
            <div className={styles.fullBottomWrap}>{bottomCard}</div>
          </Panel>
        </Group>
      );
    }

    return upperRow;
  };

  const mainContent = renderMainContent();

  return (
    <div className={rootClassName}>
      {showTitleBar && (
        <header className={styles.titleBar} aria-label="Title bar">
          {titleBar}
        </header>
      )}

      {mainContent}

      {showStatusBar && (
        <footer className={styles.statusBar} aria-label="Status bar">
          {statusBar}
        </footer>
      )}
    </div>
  );
}

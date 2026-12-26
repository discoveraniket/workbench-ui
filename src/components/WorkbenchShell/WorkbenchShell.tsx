import { useEffect, useState, type ReactNode } from 'react';
import { Group, Panel, usePanelRef } from 'react-resizable-panels';
import { PaneCard } from '../PaneCard';
import { ResizeHandle } from '../ResizeHandle';
import styles from './WorkbenchShell.module.css';

/** Size constraints for a resizable workbench pane (numbers = px, strings = CSS units like '%'). */
export interface WorkbenchPaneSize {
  defaultSize?: number | string;
  minSize?: number | string;
  maxSize?: number | string;
}

/** Optional default sizes and bounds for resizable workbench regions. */
export interface WorkbenchLayoutConfig {
  primarySideBar?: WorkbenchPaneSize;
  /** Applied to the horizontal center column (editor area + optional bottom panel). */
  centerColumn?: Pick<WorkbenchPaneSize, 'minSize'>;
  editorArea?: WorkbenchPaneSize;
  bottomPanel?: WorkbenchPaneSize;
  secondarySideBar?: WorkbenchPaneSize;
}

/** Pane currently expanded to fill its container area. */
export type WorkbenchMaximizedPane = 'bottomPanel' | 'secondarySideBar' | null;

/** Horizontal placement of the bottom panel (`center` between sidebars, `full` across entire width). */
export type WorkbenchBottomPanelPosition = 'center' | 'full';

/** Props for {@link WorkbenchShell}. All slots are optional; all regions show by default unless hidden via `show*={false}`. */
export interface WorkbenchShellProps {
  /** Full-width top chrome bar (`--vs-titlebar-height`). */
  titleBar?: ReactNode;
  /** Fixed-width icon rail inside the left pane card (`--vs-activitybar-width`). */
  activityBar?: ReactNode;
  /** Left sidebar next to the activity bar inside the left pane card. */
  primarySideBar?: ReactNode;
  /** Main center canvas (default 72% height of center column, min 20%). */
  editorArea?: ReactNode;
  /** Bottom panel beneath the editor area (default 28% height of center column, min 10%). */
  bottomPanel?: ReactNode;
  /** Right auxiliary sidebar (default 20% width, min 12%, max 45%). */
  secondarySideBar?: ReactNode;
  /** Full-width bottom status bar (`--vs-statusbar-height`). */
  statusBar?: ReactNode;
  /** Show or hide the top title bar (defaults to `true`). */
  showTitleBar?: boolean;
  /** Show or hide the left activity bar rail (defaults to `true`). */
  showActivityBar?: boolean;
  /** Show or hide the left primary side bar (defaults to `true`). */
  showPrimarySideBar?: boolean;
  /** Show or hide the bottom panel (defaults to `true`). */
  showBottomPanel?: boolean;
  /** Show or hide the right secondary side bar (defaults to `true`). */
  showSecondarySideBar?: boolean;
  /** Show or hide the bottom status bar (defaults to `true`). */
  showStatusBar?: boolean;
  /** Enables VS Code-style drag-past-threshold snap-to-collapse on sidebars and bottom panel (defaults to `true`). */
  collapsible?: boolean;
  /** Horizontal span of the bottom panel (`'center'` or `'full'`). Defaults to `'center'`. */
  bottomPanelPosition?: WorkbenchBottomPanelPosition;
  /** Temporarily maximizes the bottom panel or secondary side bar. */
  maximizedPane?: WorkbenchMaximizedPane;
  /** Called when the primary side bar collapses or expands via dragging. */
  onPrimarySideBarCollapseChange?: (collapsed: boolean) => void;
  /** Called when the bottom panel collapses or expands via dragging. */
  onBottomPanelCollapseChange?: (collapsed: boolean) => void;
  /** Called when the secondary side bar collapses or expands via dragging. */
  onSecondarySideBarCollapseChange?: (collapsed: boolean) => void;
  /** Optional size defaults and min/max bounds for resizable panes. */
  layout?: WorkbenchLayoutConfig;
  /** Optional additional CSS class name merged onto the root shell element. */
  className?: string;
}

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

  useEffect(() => {
    if (!showPrimarySideBar) setIsPrimaryCollapsed(false);
  }, [showPrimarySideBar]);

  useEffect(() => {
    if (!showBottomPanel) setIsBottomCollapsed(false);
  }, [showBottomPanel]);

  useEffect(() => {
    if (!showSecondarySideBar) setIsSecondaryCollapsed(false);
  }, [showSecondarySideBar]);

  const primaryDefault = layout?.primarySideBar?.defaultSize ?? '20%';
  const editorDefault = layout?.editorArea?.defaultSize ?? '72%';
  const bottomDefault = layout?.bottomPanel?.defaultSize ?? '28%';
  const secondaryDefault = layout?.secondarySideBar?.defaultSize ?? '20%';

  const isSecondaryMaximized =
    maximizedPane === 'secondarySideBar' && showSecondarySideBar;
  const isBottomMaximized = maximizedPane === 'bottomPanel' && showBottomPanel;

  const rootClassName = className
    ? `${styles.container} ${className}`
    : styles.container;

  const effectivePrimaryVisible = showPrimarySideBar && !isSecondaryMaximized;
  const effectiveActivityVisible = showActivityBar && !isSecondaryMaximized;
  const hasHorizontalSides = effectivePrimaryVisible || showSecondarySideBar;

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

  const isFullBottom = bottomPanelPosition === 'full';

  const handleBottomLayoutChanged = () => {
    const next = Boolean(bottomRef.current?.isCollapsed());
    setIsBottomCollapsed((prev) => {
      if (prev !== next) {
        onBottomPanelCollapseChange?.(next);
      }
      return next;
    });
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

  const centerContent =
    isBottomMaximized && !isFullBottom ? (
      <div className={styles.centerColumn}>{bottomCard}</div>
    ) : !isFullBottom && showBottomPanel ? (
      <Group
        id="vs-center-group"
        orientation="vertical"
        className={styles.centerColumn}
        onLayoutChanged={handleBottomLayoutChanged}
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
    ) : (
      <div className={styles.centerColumn}>{editorCard}</div>
    );

  const leftPanel = effectivePrimaryVisible ? (
    <Panel
      id="primary-sidebar"
      panelRef={primaryRef}
      collapsible={collapsible}
      collapsedSize={effectiveActivityVisible ? 50 : 0}
      defaultSize={primaryDefault}
      minSize={layout?.primarySideBar?.minSize ?? '12%'}
      maxSize={layout?.primarySideBar?.maxSize ?? '45%'}
      onResize={() => {
        setIsPrimaryCollapsed(Boolean(primaryRef.current?.isCollapsed()));
      }}
    >
      <PaneCard variant="surface" className={styles.panelFill}>
        {effectiveActivityVisible && (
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

  const upperRow = (
    <div className={styles.middleRowWrapper}>
      {effectiveActivityVisible && !effectivePrimaryVisible && (
        <PaneCard variant="surface" className={styles.activityRailCard}>
          <nav className={styles.activityBarSolo} aria-label="Activity bar">
            {activityBar}
          </nav>
        </PaneCard>
      )}

      {isSecondaryMaximized ? (
        <div className={styles.middleRow}>{secondaryCard}</div>
      ) : hasHorizontalSides ? (
        <Group
          id="vs-middle-group"
          orientation="horizontal"
          className={styles.middleRow}
          onLayoutChanged={() => {
            if (effectivePrimaryVisible) {
              const nextPrimary = Boolean(primaryRef.current?.isCollapsed());
              setIsPrimaryCollapsed((prev) => {
                if (prev !== nextPrimary) {
                  onPrimarySideBarCollapseChange?.(nextPrimary);
                }
                return nextPrimary;
              });
            }
            if (showSecondarySideBar) {
              const nextSecondary = Boolean(
                secondaryRef.current?.isCollapsed()
              );
              setIsSecondaryCollapsed((prev) => {
                if (prev !== nextSecondary) {
                  onSecondarySideBarCollapseChange?.(nextSecondary);
                }
                return nextSecondary;
              });
            }
          }}
        >
          {leftPanel}
          {effectivePrimaryVisible && (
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

  const mainContent =
    isFullBottom && isBottomMaximized ? (
      <div className={styles.middleRowWrapper}>
        <div className={styles.middleRow}>{bottomCard}</div>
      </div>
    ) : isFullBottom && showBottomPanel ? (
      <Group
        id="vs-outer-vertical-group"
        orientation="vertical"
        className={styles.middleRow}
        onLayoutChanged={handleBottomLayoutChanged}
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
    ) : (
      upperRow
    );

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

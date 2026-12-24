import type { ReactNode } from 'react';
import { Group, Panel } from 'react-resizable-panels';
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
  /** Optional size defaults and min/max bounds for resizable panes. */
  layout?: WorkbenchLayoutConfig;
  /** Optional additional CSS class name merged onto the root shell element. */
  className?: string;
}

/**
 * Full-viewport VS Code-inspired workbench shell with configurable region visibility
 * and draggable panes backed by `react-resizable-panels` v4 (`Group`, `Panel`, `Separator`).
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
  layout,
  className,
}: WorkbenchShellProps) {
  const rootClassName = className
    ? `${styles.container} ${className}`
    : styles.container;

  const hasHorizontalSides = showPrimarySideBar || showSecondarySideBar;

  const editorCard = (
    <PaneCard variant="editor" className={styles.panelFill}>
      <main className={styles.editorContent} aria-label="Editor area">
        {editorArea}
      </main>
    </PaneCard>
  );

  const centerContent = showBottomPanel ? (
    <Group
      id="vs-center-group"
      orientation="vertical"
      className={styles.centerColumn}
    >
      <Panel
        id="editor-area"
        defaultSize={layout?.editorArea?.defaultSize ?? '72%'}
        minSize={layout?.editorArea?.minSize ?? '20%'}
        maxSize={layout?.editorArea?.maxSize}
      >
        {editorCard}
      </Panel>

      <ResizeHandle orientation="horizontal" />

      <Panel
        id="bottom-panel"
        defaultSize={layout?.bottomPanel?.defaultSize ?? '28%'}
        minSize={layout?.bottomPanel?.minSize ?? '10%'}
        maxSize={layout?.bottomPanel?.maxSize}
      >
        <PaneCard variant="surface" className={styles.panelFill}>
          <section className={styles.panelContent} aria-label="Bottom panel">
            {bottomPanel}
          </section>
        </PaneCard>
      </Panel>
    </Group>
  ) : (
    <div className={styles.centerColumn}>{editorCard}</div>
  );

  const leftPanel = showPrimarySideBar ? (
    <Panel
      id="primary-sidebar"
      defaultSize={layout?.primarySideBar?.defaultSize ?? '20%'}
      minSize={layout?.primarySideBar?.minSize ?? '12%'}
      maxSize={layout?.primarySideBar?.maxSize ?? '45%'}
    >
      <PaneCard variant="surface" className={styles.panelFill}>
        {showActivityBar && (
          <nav className={styles.activityBar} aria-label="Activity bar">
            {activityBar}
          </nav>
        )}
        <aside className={styles.primarySideBar} aria-label="Primary side bar">
          {primarySideBar}
        </aside>
      </PaneCard>
    </Panel>
  ) : null;

  const rightPanel = showSecondarySideBar ? (
    <Panel
      id="secondary-sidebar"
      defaultSize={layout?.secondarySideBar?.defaultSize ?? '20%'}
      minSize={layout?.secondarySideBar?.minSize ?? '12%'}
      maxSize={layout?.secondarySideBar?.maxSize ?? '45%'}
    >
      <PaneCard variant="surface" className={styles.panelFill}>
        <aside
          className={styles.secondaryContent}
          aria-label="Secondary side bar"
        >
          {secondarySideBar}
        </aside>
      </PaneCard>
    </Panel>
  ) : null;

  return (
    <div className={rootClassName}>
      {showTitleBar && (
        <header className={styles.titleBar} aria-label="Title bar">
          {titleBar}
        </header>
      )}

      <div className={styles.middleRowWrapper}>
        {showActivityBar && !showPrimarySideBar && (
          <PaneCard variant="surface" className={styles.activityRailCard}>
            <nav className={styles.activityBarSolo} aria-label="Activity bar">
              {activityBar}
            </nav>
          </PaneCard>
        )}

        {hasHorizontalSides ? (
          <Group
            id="vs-middle-group"
            orientation="horizontal"
            className={styles.middleRow}
          >
            {leftPanel}
            {showPrimarySideBar && <ResizeHandle orientation="vertical" />}

            <Panel
              id="center-column"
              minSize={layout?.centerColumn?.minSize ?? '25%'}
            >
              {centerContent}
            </Panel>

            {showSecondarySideBar && <ResizeHandle orientation="vertical" />}
            {rightPanel}
          </Group>
        ) : (
          <div className={styles.middleRow}>{centerContent}</div>
        )}
      </div>

      {showStatusBar && (
        <footer className={styles.statusBar} aria-label="Status bar">
          {statusBar}
        </footer>
      )}
    </div>
  );
}

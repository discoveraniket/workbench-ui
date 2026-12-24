import type { ReactNode } from 'react';
import { Group, Panel } from 'react-resizable-panels';
import { PaneCard } from '../PaneCard';
import { ResizeHandle } from '../ResizeHandle';
import styles from './WorkbenchShell.module.css';

/** Slot props for {@link WorkbenchShell}. All slots are optional and empty by default. */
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
  /** Optional additional CSS class name merged onto the root shell element. */
  className?: string;
}

/**
 * Full-viewport VS Code-inspired workbench shell with draggable panes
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
  className,
}: WorkbenchShellProps) {
  const rootClassName = className
    ? `${styles.container} ${className}`
    : styles.container;

  return (
    <div className={rootClassName}>
      <header className={styles.titleBar} aria-label="Title bar">
        {titleBar}
      </header>

      <Group orientation="horizontal" className={styles.middleRow}>
        <Panel defaultSize="20%" minSize="12%" maxSize="45%">
          <PaneCard variant="surface" className={styles.panelFill}>
            <nav className={styles.activityBar} aria-label="Activity bar">
              {activityBar}
            </nav>
            <aside
              className={styles.primarySideBar}
              aria-label="Primary side bar"
            >
              {primarySideBar}
            </aside>
          </PaneCard>
        </Panel>

        <ResizeHandle orientation="vertical" />

        <Panel minSize="25%">
          <Group orientation="vertical" className={styles.centerColumn}>
            <Panel defaultSize="72%" minSize="20%">
              <PaneCard variant="editor" className={styles.panelFill}>
                <main className={styles.editorContent} aria-label="Editor area">
                  {editorArea}
                </main>
              </PaneCard>
            </Panel>

            <ResizeHandle orientation="horizontal" />

            <Panel defaultSize="28%" minSize="10%">
              <PaneCard variant="surface" className={styles.panelFill}>
                <section
                  className={styles.panelContent}
                  aria-label="Bottom panel"
                >
                  {bottomPanel}
                </section>
              </PaneCard>
            </Panel>
          </Group>
        </Panel>

        <ResizeHandle orientation="vertical" />

        <Panel defaultSize="20%" minSize="12%" maxSize="45%">
          <PaneCard variant="surface" className={styles.panelFill}>
            <aside
              className={styles.secondaryContent}
              aria-label="Secondary side bar"
            >
              {secondarySideBar}
            </aside>
          </PaneCard>
        </Panel>
      </Group>

      <footer className={styles.statusBar} aria-label="Status bar">
        {statusBar}
      </footer>
    </div>
  );
}

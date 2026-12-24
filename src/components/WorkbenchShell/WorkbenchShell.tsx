import type { ReactNode } from 'react';
import { Group, Panel } from 'react-resizable-panels';
import { PaneCard } from '../PaneCard';
import { ResizeHandle } from '../ResizeHandle';
import styles from './WorkbenchShell.module.css';

export interface WorkbenchShellProps {
  titleBar?: ReactNode;
  activityBar?: ReactNode;
  primarySideBar?: ReactNode;
  editorArea?: ReactNode;
  bottomPanel?: ReactNode;
  secondarySideBar?: ReactNode;
  statusBar?: ReactNode;
  className?: string;
}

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
      <header className={styles.titleBar}>{titleBar}</header>

      <Group orientation="horizontal" className={styles.middleRow}>
        <Panel defaultSize="20%" minSize="12%" maxSize="45%">
          <PaneCard variant="surface" className={styles.panelFill}>
            <nav className={styles.activityBar}>{activityBar}</nav>
            <aside className={styles.primarySideBar}>{primarySideBar}</aside>
          </PaneCard>
        </Panel>

        <ResizeHandle orientation="vertical" />

        <Panel minSize="25%">
          <Group orientation="vertical" className={styles.centerColumn}>
            <Panel defaultSize="72%" minSize="20%">
              <PaneCard variant="editor" className={styles.panelFill}>
                <main className={styles.editorContent}>{editorArea}</main>
              </PaneCard>
            </Panel>

            <ResizeHandle orientation="horizontal" />

            <Panel defaultSize="28%" minSize="10%">
              <PaneCard variant="surface" className={styles.panelFill}>
                <section className={styles.panelContent}>{bottomPanel}</section>
              </PaneCard>
            </Panel>
          </Group>
        </Panel>

        <ResizeHandle orientation="vertical" />

        <Panel defaultSize="20%" minSize="12%" maxSize="45%">
          <PaneCard variant="surface" className={styles.panelFill}>
            <aside className={styles.secondaryContent}>{secondarySideBar}</aside>
          </PaneCard>
        </Panel>
      </Group>

      <footer className={styles.statusBar}>{statusBar}</footer>
    </div>
  );
}

import type { ReactNode } from 'react';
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

      <div className={styles.middleRow}>
        <PaneCard variant="surface" className={styles.leftGroup}>
          <nav className={styles.activityBar}>{activityBar}</nav>
          <aside className={styles.primarySideBar}>{primarySideBar}</aside>
        </PaneCard>

        <ResizeHandle orientation="vertical" />

        <div className={styles.centerColumn}>
          <PaneCard variant="editor" className={styles.editorArea}>
            <main className={styles.editorContent}>{editorArea}</main>
          </PaneCard>

          <ResizeHandle orientation="horizontal" />

          <PaneCard variant="surface" className={styles.bottomPanel}>
            <section className={styles.panelContent}>{bottomPanel}</section>
          </PaneCard>
        </div>

        <ResizeHandle orientation="vertical" />

        <PaneCard variant="surface" className={styles.secondarySideBar}>
          <aside className={styles.secondaryContent}>{secondarySideBar}</aside>
        </PaneCard>
      </div>

      <footer className={styles.statusBar}>{statusBar}</footer>
    </div>
  );
}

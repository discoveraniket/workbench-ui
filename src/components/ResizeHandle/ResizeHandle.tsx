import styles from './ResizeHandle.module.css';

export type ResizeHandleOrientation = 'vertical' | 'horizontal';

export interface ResizeHandleProps {
  orientation?: ResizeHandleOrientation;
  className?: string;
}

export function ResizeHandle({
  orientation = 'vertical',
  className,
}: ResizeHandleProps) {
  const classes = [styles.handle, styles[orientation], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      role="separator"
      aria-orientation={orientation}
    >
      <span className={styles.grip} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </span>
    </div>
  );
}

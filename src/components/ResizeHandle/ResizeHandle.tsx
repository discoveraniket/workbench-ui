import { Separator } from 'react-resizable-panels';
import styles from './ResizeHandle.module.css';

/** Layout direction of the resize gutter (`vertical` between columns, `horizontal` between rows). */
export type ResizeHandleOrientation = 'vertical' | 'horizontal';

/** Props for {@link ResizeHandle}. */
export interface ResizeHandleProps {
  /** Axis the handle spans (`vertical` for left/right panes, `horizontal` for top/bottom panes). */
  orientation?: ResizeHandleOrientation;
  /** Hides the 3-dot grip when the adjacent pane is collapsed. */
  hideGrip?: boolean;
  /** Optional handler invoked on double-click (e.g. reset adjacent pane to default size). */
  onDoubleClick?: () => void;
  /** Optional tooltip text for the resize handle. */
  title?: string;
  /** Optional additional CSS class name merged onto the separator element. */
  className?: string;
}

/**
 * Presentation wrapper around `react-resizable-panels` v4 `Separator` with a subtle 3-dot grip.
 * Must be rendered inside a `Group` from `react-resizable-panels`.
 */
export function ResizeHandle({
  orientation = 'vertical',
  hideGrip = false,
  onDoubleClick,
  title,
  className,
}: ResizeHandleProps) {
  const classes = [
    styles.handle,
    styles[orientation],
    hideGrip ? styles.hideGrip : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Separator className={classes} onDoubleClick={onDoubleClick} title={title}>
      <span className={styles.grip} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </span>
    </Separator>
  );
}

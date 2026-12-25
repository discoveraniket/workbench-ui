import type { ReactNode } from 'react';
import { PaneControls, type PaneControlsProps } from '../PaneControls';
import styles from './PaneHeader.module.css';

/** Props for {@link PaneHeader}. */
export interface PaneHeaderProps extends Omit<PaneControlsProps, 'className'> {
  /** Left-aligned title or header slot content. */
  title?: ReactNode;
  /** Renders a subtle bottom hairline border. Defaults to `false`. */
  bordered?: boolean;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Reusable workbench pane header used inside sidebars and un-tabbed panes.
 * Delegates right-side actions, overflow menu, divider, maximize, and close controls to {@link PaneControls}.
 */
export function PaneHeader({
  title,
  actions,
  menuItems,
  menuLabel,
  isMaximized,
  onToggleMaximize,
  onClose,
  bordered = false,
  className,
}: PaneHeaderProps) {
  const classes = [styles.header, bordered ? styles.bordered : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <div className={styles.title}>{title}</div>

      <PaneControls
        actions={actions}
        menuItems={menuItems}
        menuLabel={menuLabel}
        isMaximized={isMaximized}
        onToggleMaximize={onToggleMaximize}
        onClose={onClose}
      />
    </div>
  );
}

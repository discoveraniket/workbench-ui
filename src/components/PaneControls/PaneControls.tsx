import type { ReactNode } from 'react';
import { Maximize2, Minimize2, X } from 'lucide-react';
import { ActionButton } from '../ActionButton';
import type { MenuEntry } from '../Menu';
import { OverflowMenu } from '../OverflowMenu';
import styles from './PaneControls.module.css';

/** Props for {@link PaneControls}. */
export interface PaneControlsProps {
  /** Local action buttons rendered before the overflow menu (e.g. `+`, split view). */
  actions?: ReactNode;
  /** Entries for the optional `...` overflow menu trigger. */
  menuItems?: MenuEntry[];
  /** Accessible label for the `...` overflow menu. Defaults to `'More actions'`. */
  menuLabel?: string;
  /** Reflects maximized state when `onToggleMaximize` is provided. */
  isMaximized?: boolean;
  /** Shows a maximize/restore button when provided. */
  onToggleMaximize?: () => void;
  /** Shows a close (`×`) button when provided. */
  onClose?: () => void;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Shared right-side pane header controls used by {@link PaneHeader} and {@link TabBar}.
 * Automatically inserts a subtle vertical divider between local actions (`actions` / `menuItems`)
 * and pane controls (`onToggleMaximize` / `onClose`) when both groups are present.
 */
export function PaneControls({
  actions,
  menuItems,
  menuLabel = 'More actions',
  isMaximized = false,
  onToggleMaximize,
  onClose,
  className,
}: PaneControlsProps) {
  const hasMenu = Boolean(menuItems && menuItems.length > 0);
  const hasLocalActions = Boolean(actions) || hasMenu;
  const hasPaneControls = Boolean(onToggleMaximize) || Boolean(onClose);

  if (!hasLocalActions && !hasPaneControls) {
    return null;
  }

  const classes = [styles.controls, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {hasLocalActions && (
        <div className={styles.group}>
          {actions}
          {hasMenu && menuItems && (
            <OverflowMenu items={menuItems} label={menuLabel} />
          )}
        </div>
      )}

      {hasLocalActions && hasPaneControls && (
        <span className={styles.divider} aria-hidden="true" />
      )}

      {hasPaneControls && (
        <div className={styles.group}>
          {onToggleMaximize && (
            <ActionButton
              label={isMaximized ? 'Restore panel size' : 'Maximize panel'}
              icon={
                isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />
              }
              onClick={onToggleMaximize}
            />
          )}
          {onClose && (
            <ActionButton
              label="Close panel"
              icon={<X size={14} />}
              onClick={onClose}
            />
          )}
        </div>
      )}
    </div>
  );
}

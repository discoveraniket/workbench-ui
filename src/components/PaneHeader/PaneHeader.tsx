import type { ReactNode } from 'react';
import { Maximize2, Minimize2, X } from 'lucide-react';
import { ActionButton } from '../ActionButton';
import { OverflowMenu, type OverflowMenuItem } from '../OverflowMenu';
import styles from './PaneHeader.module.css';

/** Props for {@link PaneHeader}. */
export interface PaneHeaderProps {
  /** Left-aligned title or header slot content. */
  title?: ReactNode;
  /** Local action buttons rendered before the overflow menu (e.g. `+`, split view). */
  actions?: ReactNode;
  /** Items for the optional `...` overflow menu trigger. */
  menuItems?: OverflowMenuItem[];
  /** Accessible label for the `...` overflow menu. Defaults to `'More actions'`. */
  menuLabel?: string;
  /** Reflects maximized state when `onToggleMaximize` is provided. */
  isMaximized?: boolean;
  /** Shows a maximize/restore button when provided. */
  onToggleMaximize?: () => void;
  /** Shows a close (`×`) button when provided. */
  onClose?: () => void;
  /** Renders a subtle bottom hairline border. Defaults to `false`. */
  bordered?: boolean;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Reusable workbench pane header used inside sidebars, editor area, and bottom panel.
 * Automatically inserts a subtle vertical divider between local actions (`actions` / `menuItems`)
 * and pane controls (`onToggleMaximize` / `onClose`) when both groups are present.
 */
export function PaneHeader({
  title,
  actions,
  menuItems,
  menuLabel = 'More actions',
  isMaximized = false,
  onToggleMaximize,
  onClose,
  bordered = false,
  className,
}: PaneHeaderProps) {
  const hasMenu = Boolean(menuItems && menuItems.length > 0);
  const hasLocalActions = Boolean(actions) || hasMenu;
  const hasPaneControls = Boolean(onToggleMaximize) || Boolean(onClose);

  const classes = [styles.header, bordered ? styles.bordered : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <div className={styles.title}>{title}</div>

      {(hasLocalActions || hasPaneControls) && (
        <div className={styles.controls}>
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
                    isMaximized ? (
                      <Minimize2 size={14} />
                    ) : (
                      <Maximize2 size={14} />
                    )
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
      )}
    </div>
  );
}

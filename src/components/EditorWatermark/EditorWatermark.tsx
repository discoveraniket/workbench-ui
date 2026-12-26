import { Fragment, type ReactNode } from 'react';
import styles from './EditorWatermark.module.css';

/** Single quick-action row displayed inside {@link EditorWatermark}. */
export interface EditorWatermarkItem {
  /** Stable identifier for the action. */
  id: string;
  /** Visible action label. */
  label: string;
  /** Optional leading icon element. */
  icon?: ReactNode;
  /** Keycap parts rendered as bordered `<kbd>` chips joined by `+` (e.g. `['Ctrl', 'Shift', 'P']`). */
  shortcut?: string[];
  /** Disables interaction when rendered as a button. */
  disabled?: boolean;
  /** Makes the row interactive when supplied. */
  onClick?: () => void;
}

/** Props for {@link EditorWatermark}. */
export interface EditorWatermarkProps {
  /** Optional subtle mark/logo rendered above the action rows. */
  logo?: ReactNode;
  /** Ordered quick-action rows shown in the empty editor canvas. */
  items?: EditorWatermarkItem[];
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Empty editor canvas watermark styled after VS Code: centered dimmed actions
 * with optional leading icons and bordered `<kbd>` shortcut chips.
 */
export function EditorWatermark({
  logo,
  items = [],
  className,
}: EditorWatermarkProps) {
  const classes = [styles.watermark, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {logo && <div className={styles.logo}>{logo}</div>}

      {items.length > 0 && (
        <div className={styles.list}>
          {items.map((item) => {
            const content = (
              <>
                <span className={styles.action}>
                  {item.icon && (
                    <span className={styles.icon} aria-hidden="true">
                      {item.icon}
                    </span>
                  )}
                  <span className={styles.label}>{item.label}</span>
                </span>

                {item.shortcut && item.shortcut.length > 0 && (
                  <span className={styles.shortcut}>
                    {item.shortcut.map((part, index) => (
                      <Fragment key={`${item.id}-${part}-${index}`}>
                        {index > 0 && <span className={styles.plus}>+</span>}
                        <kbd className={styles.keycap}>{part}</kbd>
                      </Fragment>
                    ))}
                  </span>
                )}
              </>
            );

            if (item.onClick) {
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={item.disabled}
                  className={`${styles.row} ${styles.interactive}`}
                  onClick={item.onClick}
                >
                  {content}
                </button>
              );
            }

            return (
              <div key={item.id} className={styles.row}>
                {content}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

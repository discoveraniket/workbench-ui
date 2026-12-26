import type { ReactNode } from 'react';
import styles from './StatusBar.module.css';

/** Props for {@link StatusBar}. */
export interface StatusBarProps {
  /** Left-aligned status bar items. */
  left?: ReactNode;
  /** Optional center-aligned slot rendered between left and right groups. */
  center?: ReactNode;
  /** Right-aligned status bar items. */
  right?: ReactNode;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Compact full-width workbench status bar split into left, optional center, and right item groups.
 */
export function StatusBar({ left, center, right, className }: StatusBarProps) {
  const classes = [styles.bar, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <div className={styles.group}>{left}</div>
      {center && <div className={styles.center}>{center}</div>}
      <div className={styles.group}>{right}</div>
    </div>
  );
}

/** Props for {@link StatusBarItem}. */
export interface StatusBarItemProps {
  /** Optional leading icon element. */
  icon?: ReactNode;
  /** Text or compact node displayed inside the item. */
  children?: ReactNode;
  /** Accessible name (sets `aria-label` and `title`). */
  label?: string;
  /** Highlights the item as active/selected. */
  active?: boolean;
  /** Disables interaction when clickable. */
  disabled?: boolean;
  /** Makes the item interactive when provided. */
  onClick?: () => void;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Single compact item rendered inside a {@link StatusBar}.
 * Renders as a `<button>` when `onClick` is supplied, or a static `<span>` otherwise.
 */
export function StatusBarItem({
  icon,
  children,
  label,
  active = false,
  disabled = false,
  onClick,
  className,
}: StatusBarItemProps) {
  const content = (
    <>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </>
  );

  if (onClick) {
    const classes = [
      styles.item,
      styles.interactive,
      active ? styles.active : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        type="button"
        aria-label={label}
        aria-pressed={active || undefined}
        title={label}
        disabled={disabled}
        className={classes}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  const classes = [styles.item, className].filter(Boolean).join(' ');
  return (
    <span aria-label={label} title={label} className={classes}>
      {content}
    </span>
  );
}

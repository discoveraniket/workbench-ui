import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import styles from './ActivityBar.module.css';

/** Props for {@link ActivityBar}. */
export interface ActivityBarProps {
  /** Top-aligned primary navigation items. */
  top?: ReactNode;
  /** Bottom-aligned utility items. */
  bottom?: ReactNode;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Vertical icon rail container split into top and bottom groups.
 * Supports `ArrowDown`, `ArrowUp`, `Home`, and `End` focus navigation across enabled buttons.
 */
export function ActivityBar({ top, bottom, className }: ActivityBarProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const classes = [styles.rail, className].filter(Boolean).join(' ');

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const key = event.key;
    if (
      key !== 'ArrowDown' &&
      key !== 'ArrowUp' &&
      key !== 'Home' &&
      key !== 'End'
    ) {
      return;
    }

    const rail = railRef.current;
    if (!rail) return;
    const buttons = Array.from(
      rail.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')
    );
    const currentIndex = buttons.indexOf(
      document.activeElement as HTMLButtonElement
    );
    if (currentIndex === -1 || buttons.length === 0) return;

    let nextIndex = currentIndex;
    if (key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else if (key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    } else if (key === 'Home') {
      nextIndex = 0;
    } else {
      nextIndex = buttons.length - 1;
    }

    event.preventDefault();
    buttons[nextIndex].focus();
  };

  return (
    <div ref={railRef} className={classes} onKeyDown={handleKeyDown}>
      <div className={styles.group}>{top}</div>
      {bottom && <div className={styles.group}>{bottom}</div>}
    </div>
  );
}

/** Props for {@link ActivityBarItem}. */
export interface ActivityBarItemProps {
  /** Icon element rendered inside the rail button. */
  icon: ReactNode;
  /** Accessible name (sets `aria-label` and `title`). */
  label: string;
  /** Highlights the item with a subtle rounded background box. */
  active?: boolean;
  /** Optional compact badge displayed over the icon corner. */
  badge?: number | string;
  /** Disables interaction for this item. */
  disabled?: boolean;
  /** Click handler invoked when the item is activated. */
  onClick?: () => void;
  /** Optional additional CSS class name merged onto the button element. */
  className?: string;
}

/**
 * Single icon button inside an {@link ActivityBar} with active indicator bar and optional badge.
 */
export function ActivityBarItem({
  icon,
  label,
  active = false,
  badge,
  disabled = false,
  onClick,
  className,
}: ActivityBarItemProps) {
  const classes = [styles.item, active ? styles.active : '', className]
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
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      {badge !== undefined && badge !== '' && (
        <span className={styles.badge}>{badge}</span>
      )}
    </button>
  );
}

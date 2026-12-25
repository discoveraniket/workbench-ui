import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './ActionButton.module.css';

/** Square toolbar button size (`sm` = 22px for pane headers, `md` = 28px for title bars). */
export type ActionButtonSize = 'sm' | 'md';

/** Props for {@link ActionButton}. */
export interface ActionButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  /** Accessible name (sets `aria-label` and default `title`). */
  label: string;
  /** Icon element rendered inside the button. */
  icon: ReactNode;
  /** Visual size variant. Defaults to `'sm'`. */
  size?: ActionButtonSize;
  /** Highlights the button as toggled/selected and sets `aria-pressed`. */
  active?: boolean;
}

/**
 * Compact square icon button styled after VS Code workbench toolbar actions.
 */
export function ActionButton({
  label,
  icon,
  size = 'sm',
  active = false,
  type = 'button',
  title,
  className,
  ...rest
}: ActionButtonProps) {
  const classes = [
    styles.button,
    styles[size],
    active ? styles.active : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...rest}
      type={type}
      aria-label={label}
      aria-pressed={rest['aria-pressed'] ?? (active || undefined)}
      title={title ?? label}
      className={classes}
    >
      {icon}
    </button>
  );
}

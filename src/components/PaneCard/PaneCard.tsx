import type { ReactNode } from 'react';
import styles from './PaneCard.module.css';

/** Visual surface variant for a {@link PaneCard}. */
export type PaneCardVariant = 'surface' | 'editor';

/** Props for {@link PaneCard}. */
export interface PaneCardProps {
  /** Content rendered inside the card. */
  children?: ReactNode;
  /** Background surface token (`surface` for chrome/sidebars, `editor` for main canvas). */
  variant?: PaneCardVariant;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Reusable rounded, bordered container styled with VS Code Dark Modern tokens.
 */
export function PaneCard({
  children,
  variant = 'surface',
  className,
}: PaneCardProps) {
  const classes = [styles.card, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}

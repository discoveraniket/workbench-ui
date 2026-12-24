import type { ReactNode } from 'react';
import styles from './PaneCard.module.css';

export type PaneCardVariant = 'surface' | 'editor';

export interface PaneCardProps {
  children?: ReactNode;
  variant?: PaneCardVariant;
  className?: string;
}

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

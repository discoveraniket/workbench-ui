import type { ReactNode } from 'react';
import styles from './WorkbenchShell.module.css';

export interface WorkbenchShellProps {
  children?: ReactNode;
  className?: string;
}

export function WorkbenchShell({ children, className }: WorkbenchShellProps) {
  const rootClassName = className
    ? `${styles.container} ${className}`
    : styles.container;

  return <div className={rootClassName}>{children}</div>;
}

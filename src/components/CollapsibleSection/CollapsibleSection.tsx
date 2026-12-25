import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import styles from './CollapsibleSection.module.css';

/** Props for {@link CollapsibleSection}. */
export interface CollapsibleSectionProps {
  /** Header label or slot content. */
  title: ReactNode;
  /** Body content rendered when expanded. */
  children?: ReactNode;
  /** Optional compact count badge displayed beside the title. */
  badge?: number | string;
  /** Optional action buttons revealed on header hover or focus-within. */
  actions?: ReactNode;
  /** Initial expanded state for uncontrolled usage. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Controlled expanded state. */
  open?: boolean;
  /** Callback invoked when the header is toggled. */
  onToggle?: (open: boolean) => void;
  /** Renders a subtle top hairline divider. Defaults to `true`. */
  bordered?: boolean;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Reusable collapsible accordion section for workbench sidebars.
 * Supports both uncontrolled (`defaultOpen`) and controlled (`open` + `onToggle`) usage.
 */
export function CollapsibleSection({
  title,
  children,
  badge,
  actions,
  defaultOpen = false,
  open: controlledOpen,
  onToggle,
  bordered = true,
  className,
}: CollapsibleSectionProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const handleToggle = () => {
    const next = !isOpen;
    if (!isControlled) {
      setUncontrolledOpen(next);
    }
    onToggle?.(next);
  };

  const rootClasses = [
    styles.section,
    bordered ? styles.bordered : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClasses}>
      <div className={styles.header}>
        <button
          type="button"
          aria-expanded={isOpen}
          className={styles.trigger}
          onClick={handleToggle}
        >
          <span className={styles.chevron} aria-hidden="true">
            {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
          <span className={styles.title}>{title}</span>
          {badge !== undefined && badge !== '' && (
            <span className={styles.badge}>{badge}</span>
          )}
        </button>

        {actions && <div className={styles.actions}>{actions}</div>}
      </div>

      {isOpen && <div className={styles.body}>{children}</div>}
    </div>
  );
}

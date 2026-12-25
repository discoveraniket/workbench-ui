import { useEffect, useRef, useState, type ReactNode } from 'react';
import { MoreHorizontal } from 'lucide-react';
import { ActionButton, type ActionButtonSize } from '../ActionButton';
import styles from './OverflowMenu.module.css';

/** Single action item inside an {@link OverflowMenu}. */
export interface OverflowMenuItem {
  /** Stable identifier for the item. */
  id: string;
  /** Visible item label. */
  label: string;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Disables interaction for this item. */
  disabled?: boolean;
  /** Renders a subtle horizontal divider above this item. */
  separatorBefore?: boolean;
  /** Callback invoked when the item is selected. */
  onSelect?: () => void;
}

/** Props for {@link OverflowMenu}. */
export interface OverflowMenuProps {
  /** Menu items displayed inside the dropdown popover. */
  items: OverflowMenuItem[];
  /** Accessible label for the trigger button. Defaults to `'More actions'`. */
  label?: string;
  /** Horizontal alignment of the dropdown relative to the trigger. Defaults to `'right'`. */
  align?: 'left' | 'right';
  /** Trigger button size. Defaults to `'sm'`. */
  size?: ActionButtonSize;
  /** Optional additional CSS class name merged onto the wrapper element. */
  className?: string;
}

/**
 * Reusable `...` overflow menu trigger backed by {@link ActionButton} and `lucide-react`.
 * Handles presentation-only open/close state, outside-click dismissal, and `Escape` key closing.
 */
export function OverflowMenu({
  items,
  label = 'More actions',
  align = 'right',
  size = 'sm',
  className,
}: OverflowMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        const button = triggerRef.current?.querySelector('button');
        button?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const wrapperClasses = [styles.wrapper, className].filter(Boolean).join(' ');
  const menuClasses = [styles.menu, styles[align]].join(' ');

  return (
    <div ref={wrapperRef} className={wrapperClasses}>
      <div ref={triggerRef} className={styles.trigger}>
        <ActionButton
          label={label}
          size={size}
          active={open}
          aria-haspopup="menu"
          aria-expanded={open}
          icon={<MoreHorizontal size={size === 'sm' ? 14 : 16} />}
          onClick={() => setOpen((prev) => !prev)}
        />
      </div>

      {open && (
        <div role="menu" aria-label={label} className={menuClasses}>
          {items.map((item) => (
            <div key={item.id} className={styles.itemGroup}>
              {item.separatorBefore && (
                <div role="separator" className={styles.separator} />
              )}
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={styles.menuItem}
                onClick={() => {
                  item.onSelect?.();
                  setOpen(false);
                }}
              >
                {item.icon && (
                  <span className={styles.itemIcon} aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span className={styles.itemLabel}>{item.label}</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

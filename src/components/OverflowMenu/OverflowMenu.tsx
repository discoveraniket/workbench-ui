import { useRef, useState, type ReactNode } from 'react';
import { MoreHorizontal } from 'lucide-react';
import type {
  FloatingPlacement,
  FloatingRect,
} from '../../utils/floatingPosition';
import { ActionButton, type ActionButtonSize } from '../ActionButton';
import { MenuPanel, type MenuEntry } from '../Menu';
import styles from './OverflowMenu.module.css';

/** Props for {@link OverflowMenu}. */
export interface OverflowMenuProps {
  /** Menu entries displayed inside the portal popover. */
  items: MenuEntry[];
  /** Accessible label for the trigger button. Defaults to `'More actions'`. */
  label?: string;
  /** Horizontal alignment shortcut (`'right'` → `'bottom-end'`, `'left'` → `'bottom-start'`). */
  align?: 'left' | 'right';
  /** Explicit placement override relative to the trigger button. */
  placement?: FloatingPlacement;
  /** Optional custom icon for the trigger button (defaults to `MoreHorizontal`). */
  triggerIcon?: ReactNode;
  /** Trigger button size. Defaults to `'sm'`. */
  size?: ActionButtonSize;
  /** Optional CSS class name merged onto the trigger wrapper element. */
  className?: string;
  /** Optional CSS class name merged onto the floating menu panel. */
  menuClassName?: string;
}

/**
 * Reusable trigger menu backed by {@link ActionButton} and portal-rendered {@link MenuPanel}.
 * Never clips inside `overflow: hidden` containers and auto-flips near viewport edges.
 */
export function OverflowMenu({
  items,
  label = 'More actions',
  align = 'right',
  placement,
  triggerIcon,
  size = 'sm',
  className,
  menuClassName,
}: OverflowMenuProps) {
  const [open, setOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState<FloatingRect | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const resolvedPlacement: FloatingPlacement =
    placement ?? (align === 'left' ? 'bottom-start' : 'bottom-end');

  const wrapperClasses = [styles.wrapper, className].filter(Boolean).join(' ');

  const handleToggle = () => {
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setAnchorRect({
        top: rect.top,
        left: rect.left,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
      });
    }
    setOpen((prev) => !prev);
  };

  return (
    <div ref={triggerRef} className={wrapperClasses}>
      <ActionButton
        label={label}
        size={size}
        active={open}
        aria-haspopup="menu"
        aria-expanded={open}
        icon={triggerIcon ?? <MoreHorizontal size={size === 'sm' ? 14 : 16} />}
        onClick={handleToggle}
      />

      {open && (
        <MenuPanel
          items={items}
          ariaLabel={label}
          anchorRect={anchorRect}
          placement={resolvedPlacement}
          returnFocusRef={triggerRef}
          className={menuClassName}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}

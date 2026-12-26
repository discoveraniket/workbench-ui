import type { FloatingPoint } from '../../utils/floatingPosition';
import { MenuPanel, type MenuEntry } from '../Menu';

/** Props for {@link ContextMenu}. */
export interface ContextMenuProps {
  /** Controls visibility of the context menu. */
  isOpen: boolean;
  /** Viewport coordinates where the context menu should open. */
  anchorPoint: FloatingPoint | null;
  /** Ordered list of menu entries to display. */
  items: MenuEntry[];
  /** Accessible name for the menu. Defaults to `'Context menu'`. */
  ariaLabel?: string;
  /** Invoked when the menu should close (selection, Escape, backdrop click/right-click). */
  onClose: () => void;
  /** Optional CSS class name merged onto the floating menu surface. */
  className?: string;
}

/**
 * Generic cursor-anchored context menu rendered via portal with viewport clamping and flip.
 */
export function ContextMenu({
  isOpen,
  anchorPoint,
  items,
  ariaLabel = 'Context menu',
  onClose,
  className,
}: ContextMenuProps) {
  if (!isOpen || !anchorPoint) {
    return null;
  }

  return (
    <MenuPanel
      items={items}
      ariaLabel={ariaLabel}
      anchorPoint={anchorPoint}
      placement="bottom-start"
      offset={0}
      backdrop
      autoFocusFirst
      className={className}
      onClose={onClose}
    />
  );
}

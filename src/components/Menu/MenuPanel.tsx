import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from 'react';
import { Check } from 'lucide-react';
import type {
  FloatingPlacement,
  FloatingPoint,
  FloatingRect,
} from '../../utils/floatingPosition';
import { FloatingSurface } from '../FloatingSurface';
import type { MenuActionItem, MenuEntry } from './types';
import styles from './MenuPanel.module.css';

export interface MenuPanelProps {
  items: MenuEntry[];
  ariaLabel: string;
  anchorRect?: FloatingRect | null;
  anchorPoint?: FloatingPoint | null;
  placement?: FloatingPlacement;
  offset?: number;
  backdrop?: boolean;
  autoFocusFirst?: boolean;
  returnFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
  onClose: () => void;
}

/**
 * Shared portal-rendered menu surface backing `OverflowMenu` and `ContextMenu`.
 * Delegates portal positioning and dismissal to `FloatingSurface` and owns menu
 * entry rendering and arrow-key navigation.
 */
export function MenuPanel({
  items,
  ariaLabel,
  anchorRect,
  anchorPoint,
  placement = 'bottom-end',
  offset = 4,
  backdrop = false,
  autoFocusFirst = false,
  returnFocusRef,
  className,
  onClose,
}: MenuPanelProps) {
  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const focusables = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])'
      )
    );
    if (focusables.length === 0) return;

    const currentIndex = focusables.indexOf(
      document.activeElement as HTMLElement
    );

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next =
        currentIndex < 0 ? 0 : (currentIndex + 1) % focusables.length;
      focusables[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = currentIndex <= 0 ? focusables.length - 1 : currentIndex - 1;
      focusables[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusables[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      focusables[focusables.length - 1]?.focus();
    }
  };

  const renderActionItem = (item: MenuActionItem) => {
    const tone = item.tone ?? 'default';
    const hoverTone = item.hoverTone ?? tone;
    const isCheckbox = item.checked !== undefined;
    const itemClasses = [
      styles.menuItem,
      tone === 'danger' ? styles.danger : '',
      hoverTone === 'danger' ? styles.hoverDanger : '',
      item.className,
    ]
      .filter(Boolean)
      .join(' ');

    const content = (
      <>
        <span className={styles.leadingSlot} aria-hidden="true">
          {isCheckbox ? item.checked ? <Check size={13} /> : null : item.icon}
        </span>
        <span className={styles.itemLabel}>{item.label}</span>
        {item.badge && <span className={styles.badge}>{item.badge}</span>}
        {item.shortcut && (
          <span className={styles.shortcut}>{item.shortcut}</span>
        )}
        {item.trailingIcon && (
          <span className={styles.trailingIcon} aria-hidden="true">
            {item.trailingIcon}
          </span>
        )}
      </>
    );

    if (item.href) {
      return (
        <a
          key={item.id}
          role="menuitem"
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          title={item.title}
          className={itemClasses}
          onClick={() => {
            item.onSelect?.();
            if (!item.keepOpenOnSelect) {
              onClose();
            }
          }}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        role={isCheckbox ? 'menuitemcheckbox' : 'menuitem'}
        aria-checked={isCheckbox ? item.checked : undefined}
        disabled={item.disabled}
        title={item.title}
        className={itemClasses}
        onClick={() => {
          item.onSelect?.();
          if (!item.keepOpenOnSelect) {
            onClose();
          }
        }}
      >
        {content}
      </button>
    );
  };

  const panelClasses = [styles.menu, className].filter(Boolean).join(' ');

  return (
    <FloatingSurface
      isOpen
      role="menu"
      ariaLabel={ariaLabel}
      anchorRect={anchorRect}
      anchorPoint={anchorPoint}
      placement={placement}
      offset={offset}
      backdrop={backdrop}
      autoFocusFirst={autoFocusFirst}
      returnFocusRef={returnFocusRef}
      className={panelClasses}
      onKeyDown={handleMenuKeyDown}
      onClose={onClose}
    >
      {items.map((entry) => {
        if (entry.kind === 'heading') {
          return (
            <div key={entry.id} className={styles.heading}>
              {entry.label}
            </div>
          );
        }
        if (entry.kind === 'separator') {
          return <hr key={entry.id} className={styles.separator} />;
        }
        return renderActionItem(entry);
      })}
    </FloatingSurface>
  );
}

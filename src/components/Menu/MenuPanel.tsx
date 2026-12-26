import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { Check } from 'lucide-react';
import {
  computeFloatingPosition,
  type FloatingPlacement,
  type FloatingPoint,
  type FloatingRect,
} from '../../utils/floatingPosition';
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
 * Handles viewport clamping/flipping, Escape dismissal, outside click, and arrow-key navigation.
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
  const menuRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number }>({
    top: -9999,
    left: -9999,
  });

  const updatePosition = useCallback(() => {
    const node = menuRef.current;
    if (!node) return;

    const next = computeFloatingPosition({
      anchorRect,
      anchorPoint,
      placement,
      offset,
      menuWidth: node.offsetWidth,
      menuHeight: node.offsetHeight,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    });
    setPosition(next);
  }, [anchorPoint, anchorRect, offset, placement]);

  useLayoutEffect(() => {
    updatePosition();
  }, [updatePosition, items]);

  useEffect(() => {
    const node = menuRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(updatePosition);
    observer.observe(node);
    return () => observer.disconnect();
  }, [updatePosition]);

  useEffect(() => {
    const handleResizeOrScroll = () => updatePosition();
    window.addEventListener('resize', handleResizeOrScroll);
    window.addEventListener('scroll', handleResizeOrScroll, true);
    return () => {
      window.removeEventListener('resize', handleResizeOrScroll);
      window.removeEventListener('scroll', handleResizeOrScroll, true);
    };
  }, [updatePosition]);

  useEffect(() => {
    if (!autoFocusFirst) return;
    const first = menuRef.current?.querySelector<HTMLElement>(
      '[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])'
    );
    first?.focus();
  }, [autoFocusFirst]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        returnFocusRef?.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (backdrop) return;
      const target = event.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        !returnFocusRef?.current?.contains(target)
      ) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [backdrop, onClose, returnFocusRef]);

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const focusables = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])'
      ) ?? []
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

  const node = (
    <>
      {backdrop && (
        <div
          className={styles.backdrop}
          aria-hidden="true"
          onMouseDown={(event) => {
            event.preventDefault();
            onClose();
          }}
          onContextMenu={(event) => {
            event.preventDefault();
            onClose();
          }}
        />
      )}
      <div
        ref={menuRef}
        role="menu"
        aria-label={ariaLabel}
        className={panelClasses}
        style={{ top: position.top, left: position.left }}
        onKeyDown={handleMenuKeyDown}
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
      </div>
    </>
  );

  return createPortal(node, document.body);
}

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Maximize2, Minimize2, X } from 'lucide-react';
import { ActionButton } from '../ActionButton';
import { OverflowMenu, type OverflowMenuItem } from '../OverflowMenu';
import styles from './TabBar.module.css';

const OVERFLOW_TRIGGER_WIDTH = 28;

/** Single tab item rendered inside a {@link TabBar}. */
export interface TabBarItem {
  /** Stable unique identifier for the tab. */
  id: string;
  /** Visible tab label. */
  label: string;
  /** Optional leading icon element. */
  icon?: ReactNode;
  /** Shows a close (`×`) button when `onCloseTab` is provided. */
  closable?: boolean;
  /** Shows an unsaved dot indicator next to the tab label. */
  dirty?: boolean;
  /** Disables selection for this tab. */
  disabled?: boolean;
}

/** Visual body match for the active tab (`editor` = `--vs-bg-editor`, `panel` = `--vs-bg-surface`). */
export type TabBarVariant = 'editor' | 'panel';

/** Props for {@link TabBar}. */
export interface TabBarProps {
  /** Ordered list of tabs to display. */
  items: TabBarItem[];
  /** Currently active tab ID. */
  activeId: string;
  /** Callback invoked when a tab is selected. */
  onSelect: (id: string) => void;
  /** Callback invoked when a closable tab's close button is clicked. */
  onCloseTab?: (id: string) => void;
  /** Matches the active tab background to the pane body below it. Defaults to `'panel'`. */
  variant?: TabBarVariant;
  /** Local action buttons rendered on the right before the overflow menu. */
  actions?: ReactNode;
  /** Items for the right-side panel `...` overflow menu. */
  menuItems?: OverflowMenuItem[];
  /** Accessible label for the right-side overflow menu. Defaults to `'More actions'`. */
  menuLabel?: string;
  /** Reflects maximized state when `onToggleMaximize` is provided. */
  isMaximized?: boolean;
  /** Shows a maximize/restore button when provided. */
  onToggleMaximize?: () => void;
  /** Shows a close (`×`) panel button when provided. */
  onClose?: () => void;
  /** Accessible label for the `tablist`. Defaults to `'Tabs'`. */
  ariaLabel?: string;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Centralized horizontal tab bar shared by the editor area, bottom panel, and secondary side bar.
 * Features a shade-separated strip with no bottom border, rounded active tabs merging into the pane body,
 * automatic `ResizeObserver`-driven inline `...` overflow for squeezed tabs, and right-side panel controls.
 */
export function TabBar({
  items,
  activeId,
  onSelect,
  onCloseTab,
  variant = 'panel',
  actions,
  menuItems,
  menuLabel = 'More actions',
  isMaximized = false,
  onToggleMaximize,
  onClose,
  ariaLabel = 'Tabs',
  className,
}: TabBarProps) {
  const tabsAreaRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(items.length);

  const computeOverflow = useCallback(() => {
    const container = tabsAreaRef.current;
    const measure = measureRef.current;
    if (!container || !measure) {
      setVisibleCount(items.length);
      return;
    }

    const availableWidth = container.clientWidth;
    if (availableWidth <= 0) {
      setVisibleCount(items.length);
      return;
    }

    const tabNodes = Array.from(measure.children) as HTMLElement[];
    const widths = tabNodes.map((node) => node.offsetWidth);
    const totalWidth = widths.reduce((sum, w) => sum + w, 0);

    if (totalWidth <= availableWidth) {
      setVisibleCount(items.length);
      return;
    }

    const budget = Math.max(0, availableWidth - OVERFLOW_TRIGGER_WIDTH);
    let used = 0;
    let count = 0;

    for (const width of widths) {
      if (used + width <= budget) {
        used += width;
        count += 1;
      } else {
        break;
      }
    }

    setVisibleCount(Math.max(1, count));
  }, [items.length]);

  useLayoutEffect(() => {
    computeOverflow();
  }, [computeOverflow, items]);

  useEffect(() => {
    const container = tabsAreaRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      computeOverflow();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [computeOverflow]);

  const visibleItems = items.slice(0, visibleCount);
  const overflowItems = items.slice(visibleCount);

  const overflowMenuItems = useMemo<OverflowMenuItem[]>(
    () =>
      overflowItems.map((item) => ({
        id: item.id,
        label: item.label,
        icon: item.icon,
        disabled: item.disabled,
        onSelect: () => onSelect(item.id),
      })),
    [overflowItems, onSelect]
  );

  const hasMenu = Boolean(menuItems && menuItems.length > 0);
  const hasLocalActions = Boolean(actions) || hasMenu;
  const hasPaneControls = Boolean(onToggleMaximize) || Boolean(onClose);

  const rootClasses = [styles.bar, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClasses}>
      <div ref={tabsAreaRef} className={styles.tabsArea}>
        <div role="tablist" aria-label={ariaLabel} className={styles.tabList}>
          {visibleItems.map((item) => {
            const isActive = item.id === activeId;
            const tabClasses = [styles.tab, isActive ? styles.active : '']
              .filter(Boolean)
              .join(' ');

            return (
              <div key={item.id} className={tabClasses}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  disabled={item.disabled}
                  className={styles.tabButton}
                  onClick={() => onSelect(item.id)}
                >
                  {item.icon && (
                    <span className={styles.tabIcon} aria-hidden="true">
                      {item.icon}
                    </span>
                  )}
                  <span className={styles.tabLabel}>{item.label}</span>
                  {item.dirty && (
                    <span
                      className={styles.dirtyDot}
                      aria-label="Unsaved changes"
                    />
                  )}
                </button>

                {item.closable && onCloseTab && (
                  <button
                    type="button"
                    aria-label={`Close ${item.label}`}
                    className={styles.closeTabButton}
                    onClick={() => onCloseTab(item.id)}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {overflowItems.length > 0 && (
          <div className={styles.overflowTrigger}>
            <OverflowMenu
              items={overflowMenuItems}
              label="More tabs"
              align="left"
            />
          </div>
        )}

        <div
          ref={measureRef}
          className={styles.measureStrip}
          aria-hidden="true"
        >
          {items.map((item) => (
            <div key={item.id} className={styles.tab}>
              <span className={styles.tabButton}>
                {item.icon && (
                  <span className={styles.tabIcon}>{item.icon}</span>
                )}
                <span className={styles.tabLabel}>{item.label}</span>
                {item.dirty && <span className={styles.dirtyDot} />}
              </span>
              {item.closable && onCloseTab && (
                <span className={styles.closeTabButton}>
                  <X size={12} />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {(hasLocalActions || hasPaneControls) && (
        <div className={styles.controls}>
          {hasLocalActions && (
            <div className={styles.group}>
              {actions}
              {hasMenu && menuItems && (
                <OverflowMenu items={menuItems} label={menuLabel} />
              )}
            </div>
          )}

          {hasLocalActions && hasPaneControls && (
            <span className={styles.divider} aria-hidden="true" />
          )}

          {hasPaneControls && (
            <div className={styles.group}>
              {onToggleMaximize && (
                <ActionButton
                  label={isMaximized ? 'Restore panel size' : 'Maximize panel'}
                  icon={
                    isMaximized ? (
                      <Minimize2 size={14} />
                    ) : (
                      <Maximize2 size={14} />
                    )
                  }
                  onClick={onToggleMaximize}
                />
              )}
              {onClose && (
                <ActionButton
                  label="Close panel"
                  icon={<X size={14} />}
                  onClick={onClose}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

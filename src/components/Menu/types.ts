import type { ReactNode } from 'react';

/** Visual emphasis tone for a menu action item. */
export type MenuItemTone = 'default' | 'danger';

/** Interactive action or link entry inside a menu. */
export interface MenuActionItem {
  kind?: 'item';
  /** Stable identifier for the item. */
  id: string;
  /** Visible item label. */
  label: string;
  /** Optional leading icon element. */
  icon?: ReactNode;
  /** Optional trailing icon element. */
  trailingIcon?: ReactNode;
  /** Optional right-aligned shortcut hint (e.g. `'Ctrl+C'`, `'F2'`). */
  shortcut?: string;
  /** Optional compact badge displayed next to the label. */
  badge?: string;
  /** Optional native tooltip (`title`). */
  title?: string;
  /** When defined, renders `role="menuitemcheckbox"` with `aria-checked` and a checkmark icon when `true`. */
  checked?: boolean;
  /** Keeps the menu open after selecting this item (useful for checklists). */
  keepOpenOnSelect?: boolean;
  /** Disables interaction for this item. */
  disabled?: boolean;
  /** Visual emphasis tone. Defaults to `'default'`. */
  tone?: MenuItemTone;
  /** Hover highlight tone. Defaults to `tone`. */
  hoverTone?: MenuItemTone;
  /** Optional custom CSS class merged onto the item element. */
  className?: string;
  /** When provided, renders an accessible `<a>` link instead of a `<button>`. */
  href?: string;
  /** Opens `href` in a new tab with `rel="noopener noreferrer"`. */
  external?: boolean;
  /** Callback invoked when the item is selected. */
  onSelect?: () => void;
}

/** Non-interactive section heading inside a menu. */
export interface MenuHeadingItem {
  kind: 'heading';
  /** Stable identifier for the heading. */
  id: string;
  /** Visible uppercase section label. */
  label: string;
}

/** Horizontal visual divider between menu groups. */
export interface MenuSeparatorItem {
  kind: 'separator';
  /** Stable identifier for the separator. */
  id: string;
}

/** Discriminated union of all entries supported by `OverflowMenu` and `ContextMenu`. */
export type MenuEntry = MenuActionItem | MenuHeadingItem | MenuSeparatorItem;

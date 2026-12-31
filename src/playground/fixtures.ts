import type { MenuEntry } from '../components/Menu';
import type { TabBarItem } from '../components/TabBar';

export const sampleMenuItems: MenuEntry[] = [
  { kind: 'heading', id: 'grp-1', label: 'Actions' },
  { id: 'item-1', label: 'Option 1', shortcut: 'Ctrl+1' },
  { id: 'item-2', label: 'Option 2', badge: 'NEW', checked: true },
  { kind: 'separator', id: 'sep-1' },
  {
    id: 'item-3',
    label: 'Delete',
    tone: 'danger',
    title: 'Remove item',
  },
];

export const initialEditorTabs: TabBarItem[] = [
  { id: 'welcome', label: 'Welcome', closable: true },
  { id: 'ed-1', label: 'Tab 1', closable: true },
  { id: 'ed-2', label: 'Tab 2', closable: true, dirty: true },
];

export const bottomTabs: TabBarItem[] = [
  { id: 'bm-1', label: 'Tab 1' },
  { id: 'bm-2', label: 'Tab 2' },
  { id: 'bm-3', label: 'Tab 3' },
  { id: 'bm-4', label: 'Tab 4' },
  { id: 'bm-5', label: 'Tab 5' },
];

export const rightTabs: TabBarItem[] = [
  { id: 'rt-1', label: 'Tab 1' },
  { id: 'rt-2', label: 'Tab 2' },
  { id: 'rt-3', label: 'Tab 3' },
];

export interface ActivityViewConfig {
  id: string;
  label: string;
  badge?: number;
  withSections?: boolean;
}

export const activityViews: ActivityViewConfig[] = [
  { id: 'ico1', label: 'ico1', withSections: true },
  { id: 'ico2', label: 'ico2' },
  { id: 'ico3', label: 'ico3', badge: 3 },
  { id: 'ico4', label: 'ico4' },
];

import { useRef, useState, type CSSProperties } from 'react';
import {
  Columns2,
  FilePlus,
  FolderOpen,
  LayoutGrid,
  MessageSquare,
  Plus,
  Settings,
  Sparkles,
  Terminal,
  UserCircle,
} from 'lucide-react';
import { ActionButton } from './components/ActionButton';
import { ActivityBar, ActivityBarItem } from './components/ActivityBar';
import { CollapsibleSection } from './components/CollapsibleSection';
import { ContextMenu } from './components/ContextMenu';
import { EditorWatermark } from './components/EditorWatermark';
import type { MenuEntry } from './components/Menu';
import { PaneHeader } from './components/PaneHeader';
import { StatusBar, StatusBarItem } from './components/StatusBar';
import { TabBar, type TabBarItem } from './components/TabBar';
import { TitleBarControls } from './components/TitleBarControls';
import { WelcomePage } from './components/WelcomePage';
import {
  WorkbenchShell,
  type WorkbenchMaximizedPane,
} from './components/WorkbenchShell';
import { useWorkbenchTheme } from './hooks';

const sampleMenuItems: MenuEntry[] = [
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

const initialEditorTabs: TabBarItem[] = [
  { id: 'welcome', label: 'Welcome', closable: true },
  { id: 'ed-1', label: 'Tab 1', closable: true },
  { id: 'ed-2', label: 'Tab 2', closable: true, dirty: true },
];

const bottomTabs: TabBarItem[] = [
  { id: 'bm-1', label: 'Tab 1' },
  { id: 'bm-2', label: 'Tab 2' },
  { id: 'bm-3', label: 'Tab 3' },
  { id: 'bm-4', label: 'Tab 4' },
  { id: 'bm-5', label: 'Tab 5' },
];

const rightTabs: TabBarItem[] = [
  { id: 'rt-1', label: 'Tab 1' },
  { id: 'rt-2', label: 'Tab 2' },
  { id: 'rt-3', label: 'Tab 3' },
];

interface ActivityViewConfig {
  id: string;
  label: string;
  badge?: number;
  withSections?: boolean;
}

const activityViews: ActivityViewConfig[] = [
  { id: 'ico1', label: 'ico1', withSections: true },
  { id: 'ico2', label: 'ico2' },
  { id: 'ico3', label: 'ico3', badge: 3 },
  { id: 'ico4', label: 'ico4' },
];

const panelColumnStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  height: '100%',
};

const placeholderLabelStyle: CSSProperties = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--vs-fg-muted)',
  fontSize: 12,
  opacity: 0.65,
  letterSpacing: '0.02em',
};

const iconTextStyle: CSSProperties = {
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '-0.02em',
  lineHeight: 1,
};

function PanelLabel({ text }: { text: string }) {
  return <div style={placeholderLabelStyle}>{`<-${text}->`}</div>;
}

export function App() {
  const [showPrimarySideBar, setShowPrimarySideBar] = useState(true);
  const [showBottomPanel, setShowBottomPanel] = useState(true);
  const [showSecondarySideBar, setShowSecondarySideBar] = useState(true);
  const [maximizedPane, setMaximizedPane] =
    useState<WorkbenchMaximizedPane>(null);
  const [activeRail, setActiveRail] = useState(activityViews[0].id);
  const [editorTabs, setEditorTabs] = useState<TabBarItem[]>(initialEditorTabs);
  const [activeEditorTab, setActiveEditorTab] = useState('welcome');
  const [activeBottomTab, setActiveBottomTab] = useState('bm-1');
  const [activeRightTab, setActiveRightTab] = useState('rt-1');
  const [showOnStartup, setShowOnStartup] = useState(true);
  const { mode: themeMode, setMode: setThemeMode } = useWorkbenchTheme({
    defaultMode: 'system',
    storageKey: 'workbench-ui-theme',
  });
  const settingsAnchorRef = useRef<HTMLDivElement>(null);
  const [settingsMenuPoint, setSettingsMenuPoint] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [contextPoint, setContextPoint] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const settingsMenuItems: MenuEntry[] = [
    { kind: 'heading', id: 'theme-heading', label: 'Theme' },
    {
      id: 'theme-dark',
      label: 'Dark',
      checked: themeMode === 'dark',
      onSelect: () => setThemeMode('dark'),
    },
    {
      id: 'theme-light',
      label: 'Light',
      checked: themeMode === 'light',
      onSelect: () => setThemeMode('light'),
    },
    {
      id: 'theme-system',
      label: 'System',
      checked: themeMode === 'system',
      onSelect: () => setThemeMode('system'),
    },
  ];

  const handleOpenSettingsMenu = () => {
    const rect = settingsAnchorRef.current?.getBoundingClientRect();
    setSettingsMenuPoint(
      rect ? { x: rect.right + 4, y: rect.bottom } : { x: 52, y: 0 }
    );
  };

  const activeView =
    activityViews.find((view) => view.id === activeRail) ?? activityViews[0];

  const toggleMaximize = (pane: Exclude<WorkbenchMaximizedPane, null>) => {
    setMaximizedPane((prev) => (prev === pane ? null : pane));
  };

  const toggleRegion = (region: 'primary' | 'bottom' | 'secondary') => {
    if (region === 'primary') {
      if (
        maximizedPane === 'editorArea' ||
        maximizedPane === 'secondarySideBar'
      ) {
        setMaximizedPane(null);
        setShowPrimarySideBar(true);
        return;
      }
      setShowPrimarySideBar((prev) => !prev);
      return;
    }

    if (region === 'bottom') {
      if (
        maximizedPane === 'editorArea' ||
        maximizedPane === 'secondarySideBar'
      ) {
        setMaximizedPane(null);
        setShowBottomPanel(true);
        return;
      }
      if (maximizedPane === 'bottomPanel') {
        setMaximizedPane(null);
        setShowBottomPanel(false);
        return;
      }
      setShowBottomPanel((prev) => !prev);
      return;
    }

    if (maximizedPane === 'editorArea') {
      setMaximizedPane(null);
      setShowSecondarySideBar(true);
      return;
    }
    if (maximizedPane === 'secondarySideBar') {
      setMaximizedPane(null);
      setShowSecondarySideBar(false);
      return;
    }
    setShowSecondarySideBar((prev) => !prev);
  };

  const closeBottomPanel = () => {
    setShowBottomPanel(false);
    setMaximizedPane((prev) => (prev === 'bottomPanel' ? null : prev));
  };

  const closeSecondarySideBar = () => {
    setShowSecondarySideBar(false);
    setMaximizedPane((prev) => (prev === 'secondarySideBar' ? null : prev));
  };

  const handleCloseEditorTab = (tabId: string) => {
    setEditorTabs((prev) => {
      const idx = prev.findIndex((t) => t.id === tabId);
      const next = prev.filter((t) => t.id !== tabId);
      if (tabId === activeEditorTab) {
        const fallback = next[Math.min(idx, next.length - 1)];
        setActiveEditorTab(fallback?.id ?? '');
      }
      if (next.length === 0) {
        setMaximizedPane((current) =>
          current === 'editorArea' ? null : current
        );
      }
      return next;
    });
  };

  const handleOpenWelcome = () => {
    setEditorTabs((prev) =>
      prev.some((t) => t.id === 'welcome')
        ? prev
        : [{ id: 'welcome', label: 'Welcome', closable: true }, ...prev]
    );
    setActiveEditorTab('welcome');
  };

  return (
    <WorkbenchShell
      showPrimarySideBar={showPrimarySideBar}
      showBottomPanel={showBottomPanel}
      showSecondarySideBar={showSecondarySideBar}
      maximizedPane={maximizedPane}
      onPrimarySideBarCollapseChange={(collapsed) => {
        if (collapsed) setShowPrimarySideBar(false);
      }}
      onBottomPanelCollapseChange={(collapsed) => {
        if (collapsed) closeBottomPanel();
      }}
      onSecondarySideBarCollapseChange={(collapsed) => {
        if (collapsed) closeSecondarySideBar();
      }}
      titleBar={
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '0 8px 0 12px',
          }}
        >
          <span
            aria-label="App icon"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 22,
              height: 22,
              borderRadius: 'var(--vs-radius-sm)',
              backgroundColor: 'var(--vs-bg-active)',
              color: 'var(--vs-fg-primary)',
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: '-0.02em',
            }}
          >
            ico
          </span>

          <TitleBarControls
            showPrimarySideBar={showPrimarySideBar}
            onTogglePrimarySideBar={() => toggleRegion('primary')}
            showBottomPanel={showBottomPanel}
            onToggleBottomPanel={() => toggleRegion('bottom')}
            showSecondarySideBar={showSecondarySideBar}
            onToggleSecondarySideBar={() => toggleRegion('secondary')}
            leadingActions={
              <ActionButton
                label="Customize layout"
                icon={<LayoutGrid size={15} />}
              />
            }
          />
        </div>
      }
      activityBar={
        <ActivityBar
          top={activityViews.map((view) => (
            <ActivityBarItem
              key={view.id}
              label={view.label}
              icon={<span style={iconTextStyle}>{view.label}</span>}
              badge={view.badge}
              active={activeRail === view.id}
              onClick={() => setActiveRail(view.id)}
            />
          ))}
          bottom={
            <>
              <ActivityBarItem
                label="Account"
                icon={<UserCircle size={22} strokeWidth={1.5} />}
              />
              <div ref={settingsAnchorRef}>
                <ActivityBarItem
                  label="Settings"
                  active={settingsMenuPoint !== null}
                  icon={<Settings size={22} strokeWidth={1.5} />}
                  onClick={handleOpenSettingsMenu}
                />
              </div>
              <ContextMenu
                isOpen={settingsMenuPoint !== null}
                anchorPoint={settingsMenuPoint}
                ariaLabel="Settings menu"
                items={settingsMenuItems}
                onClose={() => setSettingsMenuPoint(null)}
              />
            </>
          }
        />
      }
      primarySideBar={
        <div style={panelColumnStyle}>
          <PaneHeader title={activeView.label} menuItems={sampleMenuItems} />
          {activeView.withSections ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <CollapsibleSection
                title="Section 1"
                badge={2}
                defaultOpen
                bordered={false}
                actions={
                  <ActionButton label="Add item" icon={<Plus size={12} />} />
                }
              >
                <PanelLabel text={`${activeView.label} Side Panel`} />
              </CollapsibleSection>
              <div style={{ flex: 1 }} />
              <CollapsibleSection title="Section 2" />
              <CollapsibleSection title="Section 3" />
            </div>
          ) : (
            <PanelLabel text={`${activeView.label} Side Panel`} />
          )}
        </div>
      }
      editorArea={
        <div
          style={panelColumnStyle}
          onContextMenu={(event) => {
            event.preventDefault();
            setContextPoint({ x: event.clientX, y: event.clientY });
          }}
        >
          {editorTabs.length > 0 && (
            <TabBar
              variant="editor"
              ariaLabel="Editor tabs"
              items={editorTabs}
              activeId={activeEditorTab}
              onSelect={setActiveEditorTab}
              onCloseTab={handleCloseEditorTab}
              actions={
                <ActionButton
                  label="Split editor"
                  icon={<Columns2 size={14} />}
                />
              }
              menuItems={sampleMenuItems}
              isMaximized={maximizedPane === 'editorArea'}
              onToggleMaximize={() => toggleMaximize('editorArea')}
            />
          )}

          {editorTabs.length === 0 ? (
            <EditorWatermark
              items={[
                {
                  id: 'welcome',
                  label: 'Open Welcome',
                  icon: <Sparkles size={15} />,
                  shortcut: ['Ctrl', 'Alt', 'I'],
                  onClick: handleOpenWelcome,
                },
                {
                  id: 'commands',
                  label: 'Show All Commands',
                  icon: <Terminal size={15} />,
                  shortcut: ['Ctrl', 'Shift', 'P'],
                },
                {
                  id: 'settings',
                  label: 'Open Settings',
                  icon: <Settings size={15} />,
                  shortcut: ['Ctrl', ','],
                },
              ]}
            />
          ) : activeEditorTab === 'welcome' ? (
            <WelcomePage
              title="Workbench UI"
              subtitle="Generic reusable shell template"
              startItems={[
                {
                  id: 'new',
                  label: 'New Item...',
                  icon: <FilePlus size={15} />,
                },
                {
                  id: 'open',
                  label: 'Open Workspace...',
                  icon: <FolderOpen size={15} />,
                },
              ]}
              recentEmptyText="No recent items yet."
              cards={[
                {
                  id: 'card-1',
                  title: 'Getting Started',
                  description: 'Explore reusable shell primitives and tokens.',
                  icon: <Sparkles size={16} />,
                },
                {
                  id: 'card-2',
                  title: 'Layout & Panes',
                  description: 'Resize, collapse, and configure any region.',
                  icon: <MessageSquare size={16} />,
                },
              ]}
              showOnStartup={showOnStartup}
              onShowOnStartupChange={setShowOnStartup}
            />
          ) : (
            <PanelLabel text="Editor Area" />
          )}

          <ContextMenu
            isOpen={contextPoint !== null}
            anchorPoint={contextPoint}
            items={sampleMenuItems}
            onClose={() => setContextPoint(null)}
          />
        </div>
      }
      bottomPanel={
        <div style={panelColumnStyle}>
          <TabBar
            variant="panel"
            ariaLabel="Bottom panel tabs"
            items={bottomTabs}
            activeId={activeBottomTab}
            onSelect={setActiveBottomTab}
            actions={
              <ActionButton label="New item" icon={<Plus size={14} />} />
            }
            menuItems={sampleMenuItems}
            isMaximized={maximizedPane === 'bottomPanel'}
            onToggleMaximize={() => toggleMaximize('bottomPanel')}
            onClose={closeBottomPanel}
          />
          <PanelLabel text="Bottom Panel" />
        </div>
      }
      secondarySideBar={
        <div style={panelColumnStyle}>
          <TabBar
            variant="panel"
            ariaLabel="Secondary side bar tabs"
            items={rightTabs}
            activeId={activeRightTab}
            onSelect={setActiveRightTab}
            actions={
              <ActionButton label="New item" icon={<Plus size={14} />} />
            }
            menuItems={sampleMenuItems}
            isMaximized={maximizedPane === 'secondarySideBar'}
            onToggleMaximize={() => toggleMaximize('secondarySideBar')}
            onClose={closeSecondarySideBar}
          />
          <PanelLabel text="Secondary Side Bar" />
        </div>
      }
      statusBar={
        <StatusBar
          left={
            <>
              <StatusBarItem label="Status 1" onClick={() => {}}>
                Status 1
              </StatusBarItem>
              <StatusBarItem>0 / 0</StatusBarItem>
            </>
          }
          center={<StatusBarItem>Center Slot</StatusBarItem>}
          right={
            <>
              <StatusBarItem label="Status 2" onClick={() => {}}>
                Status 2
              </StatusBarItem>
              <StatusBarItem>Info</StatusBarItem>
            </>
          }
        />
      }
    />
  );
}

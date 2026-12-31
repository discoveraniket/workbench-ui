import { useRef, useState } from 'react';
import { Columns2, LayoutGrid, Plus, Settings, UserCircle } from 'lucide-react';
import { ActionButton } from './components/ActionButton';
import { ActivityBar, ActivityBarItem } from './components/ActivityBar';
import { CollapsibleSection } from './components/CollapsibleSection';
import { ContextMenu } from './components/ContextMenu';
import type { MenuEntry } from './components/Menu';
import { PaneHeader } from './components/PaneHeader';
import { StatusBar, StatusBarItem } from './components/StatusBar';
import { TabBar, type TabBarItem } from './components/TabBar';
import { TitleBarControls } from './components/TitleBarControls';
import { WorkbenchShell } from './components/WorkbenchShell';
import { useWorkbenchState, useWorkbenchTheme } from './hooks';
import {
  EditorEmptyWatermark,
  PanelLabel,
  WelcomeDemoContent,
} from './playground/DemoContent';
import {
  activityViews,
  bottomTabs,
  initialEditorTabs,
  rightTabs,
  sampleMenuItems,
} from './playground/fixtures';
import { iconTextStyle, panelColumnStyle } from './playground/styles';

export function App() {
  const {
    activeViewId,
    showPrimarySideBar,
    showBottomPanel,
    showSecondarySideBar,
    maximizedPane,
    isPrimarySideBarVisible,
    selectActivityView,
    toggleRegion,
    closeRegion,
    toggleMaximize,
    setCollapseState,
  } = useWorkbenchState({
    activeViewId: activityViews[0].id,
    enableShortcuts: true,
  });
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
    activityViews.find((view) => view.id === activeViewId) ?? activityViews[0];

  const handleCloseEditorTab = (tabId: string) => {
    const idx = editorTabs.findIndex((t) => t.id === tabId);
    const next = editorTabs.filter((t) => t.id !== tabId);
    setEditorTabs(next);
    if (tabId === activeEditorTab) {
      const fallback = next[Math.min(idx, next.length - 1)];
      setActiveEditorTab(fallback?.id ?? '');
    }
    if (next.length === 0 && maximizedPane === 'editorArea') {
      toggleMaximize(null);
    }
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
      onPrimarySideBarCollapseChange={(collapsed) =>
        setCollapseState('primary', collapsed)
      }
      onBottomPanelCollapseChange={(collapsed) =>
        setCollapseState('bottom', collapsed)
      }
      onSecondarySideBarCollapseChange={(collapsed) =>
        setCollapseState('secondary', collapsed)
      }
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
              active={isPrimarySideBarVisible && activeViewId === view.id}
              onClick={() => selectActivityView(view.id)}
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
            <EditorEmptyWatermark onOpenWelcome={handleOpenWelcome} />
          ) : activeEditorTab === 'welcome' ? (
            <WelcomeDemoContent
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
            onClose={() => closeRegion('bottom')}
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
            onClose={() => closeRegion('secondary')}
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

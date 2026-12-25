import { useState, type CSSProperties } from 'react';
import { Columns2, LayoutGrid, Plus, Settings, UserCircle } from 'lucide-react';
import { ActionButton } from './components/ActionButton';
import { ActivityBar, ActivityBarItem } from './components/ActivityBar';
import { PaneHeader } from './components/PaneHeader';
import { TabBar } from './components/TabBar';
import { TitleBarControls } from './components/TitleBarControls';
import { WorkbenchShell } from './components/WorkbenchShell';

const sampleMenuItems = [
  { id: 'item-1', label: 'Option 1' },
  { id: 'item-2', label: 'Option 2' },
  { id: 'item-3', label: 'Option 3', separatorBefore: true, disabled: true },
];

const editorTabs = [
  { id: 'ed-1', label: 'Tab 1', closable: true },
  { id: 'ed-2', label: 'Tab 2', closable: true, dirty: true },
  { id: 'ed-3', label: 'Tab 3', closable: true },
];

const bottomTabs = [
  { id: 'bm-1', label: 'Tab 1' },
  { id: 'bm-2', label: 'Tab 2' },
  { id: 'bm-3', label: 'Tab 3' },
  { id: 'bm-4', label: 'Tab 4' },
  { id: 'bm-5', label: 'Tab 5' },
];

const rightTabs = [
  { id: 'rt-1', label: 'Tab 1' },
  { id: 'rt-2', label: 'Tab 2' },
  { id: 'rt-3', label: 'Tab 3' },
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
  const [activeRail, setActiveRail] = useState('ico1');
  const [activeEditorTab, setActiveEditorTab] = useState('ed-1');
  const [activeBottomTab, setActiveBottomTab] = useState('bm-1');
  const [activeRightTab, setActiveRightTab] = useState('rt-1');

  return (
    <WorkbenchShell
      showPrimarySideBar={showPrimarySideBar}
      showBottomPanel={showBottomPanel}
      showSecondarySideBar={showSecondarySideBar}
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
            onTogglePrimarySideBar={() =>
              setShowPrimarySideBar((prev) => !prev)
            }
            showBottomPanel={showBottomPanel}
            onToggleBottomPanel={() => setShowBottomPanel((prev) => !prev)}
            showSecondarySideBar={showSecondarySideBar}
            onToggleSecondarySideBar={() =>
              setShowSecondarySideBar((prev) => !prev)
            }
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
          top={
            <>
              <ActivityBarItem
                label="ico1"
                icon={<span style={iconTextStyle}>ico1</span>}
                active={activeRail === 'ico1'}
                onClick={() => setActiveRail('ico1')}
              />
              <ActivityBarItem
                label="ico2"
                icon={<span style={iconTextStyle}>ico2</span>}
                active={activeRail === 'ico2'}
                onClick={() => setActiveRail('ico2')}
              />
              <ActivityBarItem
                label="ico3"
                icon={<span style={iconTextStyle}>ico3</span>}
                badge={3}
                active={activeRail === 'ico3'}
                onClick={() => setActiveRail('ico3')}
              />
              <ActivityBarItem
                label="ico4"
                icon={<span style={iconTextStyle}>ico4</span>}
                active={activeRail === 'ico4'}
                onClick={() => setActiveRail('ico4')}
              />
            </>
          }
          bottom={
            <>
              <ActivityBarItem
                label="Account"
                icon={<UserCircle size={22} strokeWidth={1.5} />}
              />
              <ActivityBarItem
                label="Settings"
                icon={<Settings size={22} strokeWidth={1.5} />}
              />
            </>
          }
        />
      }
      primarySideBar={
        <div style={panelColumnStyle}>
          <PaneHeader title="Primary Side Bar" menuItems={sampleMenuItems} />
          <PanelLabel text="Primary Side Bar" />
        </div>
      }
      editorArea={
        <div style={panelColumnStyle}>
          <TabBar
            variant="editor"
            ariaLabel="Editor tabs"
            items={editorTabs}
            activeId={activeEditorTab}
            onSelect={setActiveEditorTab}
            onCloseTab={() => {}}
            actions={
              <ActionButton
                label="Split editor"
                icon={<Columns2 size={14} />}
              />
            }
            menuItems={sampleMenuItems}
          />
          <PanelLabel text="Editor Area" />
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
            onToggleMaximize={() => {}}
            onClose={() => setShowBottomPanel(false)}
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
            onToggleMaximize={() => {}}
            onClose={() => setShowSecondarySideBar(false)}
          />
          <PanelLabel text="Secondary Side Bar" />
        </div>
      }
    />
  );
}

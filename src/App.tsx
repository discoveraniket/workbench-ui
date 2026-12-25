import { useState } from 'react';
import { Columns2, LayoutGrid, Plus } from 'lucide-react';
import { ActionButton } from './components/ActionButton';
import { PaneHeader } from './components/PaneHeader';
import { TitleBarControls } from './components/TitleBarControls';
import { WorkbenchShell } from './components/WorkbenchShell';

const sampleMenuItems = [
  { id: 'item-1', label: 'Option 1' },
  { id: 'item-2', label: 'Option 2' },
  { id: 'item-3', label: 'Option 3', separatorBefore: true, disabled: true },
];

export function App() {
  const [showPrimarySideBar, setShowPrimarySideBar] = useState(true);
  const [showBottomPanel, setShowBottomPanel] = useState(true);
  const [showSecondarySideBar, setShowSecondarySideBar] = useState(true);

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
            justifyContent: 'flex-end',
            width: '100%',
            padding: '0 8px',
          }}
        >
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
      primarySideBar={
        <PaneHeader title="Primary Side Bar" menuItems={sampleMenuItems} />
      }
      editorArea={
        <PaneHeader
          title="Editor Area"
          bordered
          actions={
            <ActionButton label="Split editor" icon={<Columns2 size={14} />} />
          }
          menuItems={sampleMenuItems}
        />
      }
      bottomPanel={
        <PaneHeader
          title="Bottom Panel"
          bordered
          actions={<ActionButton label="New item" icon={<Plus size={14} />} />}
          menuItems={sampleMenuItems}
          onToggleMaximize={() => {}}
          onClose={() => setShowBottomPanel(false)}
        />
      }
      secondarySideBar={
        <PaneHeader
          title="Secondary Side Bar"
          bordered
          actions={<ActionButton label="New item" icon={<Plus size={14} />} />}
          menuItems={sampleMenuItems}
          onToggleMaximize={() => {}}
          onClose={() => setShowSecondarySideBar(false)}
        />
      }
    />
  );
}

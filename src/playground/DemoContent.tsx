import {
  FilePlus,
  FolderOpen,
  MessageSquare,
  Settings,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { EditorWatermark } from '../components/EditorWatermark';
import { WelcomePage } from '../components/WelcomePage';
import { placeholderLabelStyle } from './styles';

export function PanelLabel({ text }: { text: string }) {
  return <div style={placeholderLabelStyle}>{`<-${text}->`}</div>;
}

export function EditorEmptyWatermark({
  onOpenWelcome,
}: {
  onOpenWelcome: () => void;
}) {
  return (
    <EditorWatermark
      items={[
        {
          id: 'welcome',
          label: 'Open Welcome',
          icon: <Sparkles size={15} />,
          shortcut: ['Ctrl', 'Alt', 'I'],
          onClick: onOpenWelcome,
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
  );
}

export function WelcomeDemoContent({
  showOnStartup,
  onShowOnStartupChange,
}: {
  showOnStartup: boolean;
  onShowOnStartupChange: (next: boolean) => void;
}) {
  return (
    <WelcomePage
      title="Workbench UI"
      subtitle="Generic reusable shell template"
      startItems={[
        { id: 'new', label: 'New Item...', icon: <FilePlus size={15} /> },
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
      onShowOnStartupChange={onShowOnStartupChange}
    />
  );
}

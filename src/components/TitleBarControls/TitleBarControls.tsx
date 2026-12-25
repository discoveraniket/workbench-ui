import type { ReactNode } from 'react';
import { PanelBottom, PanelLeft, PanelRight } from 'lucide-react';
import { ActionButton } from '../ActionButton';
import styles from './TitleBarControls.module.css';

/** Props for {@link TitleBarControls}. */
export interface TitleBarControlsProps {
  /** Reflects visibility of the primary (left) side bar. */
  showPrimarySideBar?: boolean;
  /** Shows the primary side bar toggle button when provided. */
  onTogglePrimarySideBar?: () => void;
  /** Reflects visibility of the bottom panel. */
  showBottomPanel?: boolean;
  /** Shows the bottom panel toggle button when provided. */
  onToggleBottomPanel?: () => void;
  /** Reflects visibility of the secondary (right) side bar. */
  showSecondarySideBar?: boolean;
  /** Shows the secondary side bar toggle button when provided. */
  onToggleSecondarySideBar?: () => void;
  /** Optional buttons rendered before the panel toggles (e.g. customize layout). */
  leadingActions?: ReactNode;
  /** Optional buttons rendered after the panel toggles. */
  trailingActions?: ReactNode;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Right-aligned layout toggle cluster for the workbench title bar.
 * Renders only the toggles whose `onToggle*` callback is supplied.
 */
export function TitleBarControls({
  showPrimarySideBar = false,
  onTogglePrimarySideBar,
  showBottomPanel = false,
  onToggleBottomPanel,
  showSecondarySideBar = false,
  onToggleSecondarySideBar,
  leadingActions,
  trailingActions,
  className,
}: TitleBarControlsProps) {
  const classes = [styles.controls, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {leadingActions}

      {onTogglePrimarySideBar && (
        <ActionButton
          label="Toggle primary side bar"
          active={showPrimarySideBar}
          icon={<PanelLeft size={16} />}
          onClick={onTogglePrimarySideBar}
        />
      )}

      {onToggleBottomPanel && (
        <ActionButton
          label="Toggle bottom panel"
          active={showBottomPanel}
          icon={<PanelBottom size={16} />}
          onClick={onToggleBottomPanel}
        />
      )}

      {onToggleSecondarySideBar && (
        <ActionButton
          label="Toggle secondary side bar"
          active={showSecondarySideBar}
          icon={<PanelRight size={16} />}
          onClick={onToggleSecondarySideBar}
        />
      )}

      {trailingActions}
    </div>
  );
}

import type { ReactNode } from 'react';
import { ActionButton } from '../ActionButton';
import styles from './TitleBarControls.module.css';

function PaneToggleIcon({
  side,
  filled,
}: {
  side: 'left' | 'bottom' | 'right';
  filled: boolean;
}) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="1.75"
        y="2.75"
        width="12.5"
        height="10.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {side === 'left' &&
        (filled ? (
          <path
            d="M2.25 4.25C2.25 3.69772 2.69772 3.25 3.25 3.25H6.25V12.75H3.25C2.69772 12.75 2.25 12.3023 2.25 11.75V4.25Z"
            fill="currentColor"
          />
        ) : (
          <line
            x1="6.25"
            y1="3.25"
            x2="6.25"
            y2="12.75"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        ))}
      {side === 'bottom' &&
        (filled ? (
          <path
            d="M2.25 9.25H13.75V11.75C13.75 12.3023 13.3023 12.75 12.75 12.75H3.25C2.69772 12.75 2.25 12.3023 2.25 11.75V9.25Z"
            fill="currentColor"
          />
        ) : (
          <line
            x1="2.25"
            y1="9.25"
            x2="13.75"
            y2="9.25"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        ))}
      {side === 'right' &&
        (filled ? (
          <path
            d="M9.75 3.25H12.75C13.3023 3.25 13.75 3.69772 13.75 4.25V11.75C13.75 12.3023 13.3023 12.75 12.75 12.75H9.75V3.25Z"
            fill="currentColor"
          />
        ) : (
          <line
            x1="9.75"
            y1="3.25"
            x2="9.75"
            y2="12.75"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        ))}
    </svg>
  );
}

/** Props for {@link TitleBarControls}. */
export interface TitleBarControlsProps {
  /** Reflects visibility of the primary (left) side bar. */
  showPrimarySideBar?: boolean;
  /** Accessible label and tooltip for the primary side bar toggle. Defaults to `'Toggle primary side bar'`. */
  primaryToggleLabel?: string;
  /** Shows the primary side bar toggle button when provided. */
  onTogglePrimarySideBar?: () => void;
  /** Reflects visibility of the bottom panel. */
  showBottomPanel?: boolean;
  /** Accessible label and tooltip for the bottom panel toggle. Defaults to `'Toggle bottom panel'`. */
  bottomToggleLabel?: string;
  /** Shows the bottom panel toggle button when provided. */
  onToggleBottomPanel?: () => void;
  /** Reflects visibility of the secondary (right) side bar. */
  showSecondarySideBar?: boolean;
  /** Accessible label and tooltip for the secondary side bar toggle. Defaults to `'Toggle secondary side bar'`. */
  secondaryToggleLabel?: string;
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
 * Renders only the toggles whose `onToggle*` callback is supplied, with filled/outline state icons matching VS Code.
 */
export function TitleBarControls({
  showPrimarySideBar = false,
  primaryToggleLabel = 'Toggle primary side bar',
  onTogglePrimarySideBar,
  showBottomPanel = false,
  bottomToggleLabel = 'Toggle bottom panel',
  onToggleBottomPanel,
  showSecondarySideBar = false,
  secondaryToggleLabel = 'Toggle secondary side bar',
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
          label={primaryToggleLabel}
          aria-pressed={showPrimarySideBar}
          className={styles.toggleButton}
          icon={<PaneToggleIcon side="left" filled={showPrimarySideBar} />}
          onClick={onTogglePrimarySideBar}
        />
      )}

      {onToggleBottomPanel && (
        <ActionButton
          label={bottomToggleLabel}
          aria-pressed={showBottomPanel}
          className={styles.toggleButton}
          icon={<PaneToggleIcon side="bottom" filled={showBottomPanel} />}
          onClick={onToggleBottomPanel}
        />
      )}

      {onToggleSecondarySideBar && (
        <ActionButton
          label={secondaryToggleLabel}
          aria-pressed={showSecondarySideBar}
          className={styles.toggleButton}
          icon={<PaneToggleIcon side="right" filled={showSecondarySideBar} />}
          onClick={onToggleSecondarySideBar}
        />
      )}

      {trailingActions}
    </div>
  );
}

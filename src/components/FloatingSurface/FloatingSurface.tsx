import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type AriaRole,
  type KeyboardEventHandler,
  type ReactNode,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import {
  computeFloatingPosition,
  type ComputedFloatingPosition,
  type FloatingPlacement,
  type FloatingPoint,
  type FloatingRect,
} from '../../utils/floatingPosition';
import styles from './FloatingSurface.module.css';

const FOCUSABLE_SELECTOR = [
  '[role="menuitem"]:not([disabled])',
  '[role="menuitemcheckbox"]:not([disabled])',
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/** Props for {@link FloatingSurface}. */
export interface FloatingSurfaceProps {
  /** Controls visibility of the floating portal surface. */
  isOpen: boolean;
  /** Optional element ref whose live bounding rect anchors the surface across scroll/resize. */
  anchorRef?: RefObject<HTMLElement | null>;
  /** Optional explicit viewport rect used to anchor the surface (takes priority over `anchorRef`). */
  anchorRect?: FloatingRect | null;
  /** Optional viewport coordinate pair used for cursor-anchored surfaces. */
  anchorPoint?: FloatingPoint | null;
  /** Placement relative to the anchor. Defaults to `'bottom-start'`. */
  placement?: FloatingPlacement;
  /** Gap in CSS pixels between anchor and surface. Defaults to `4`. */
  offset?: number;
  /** Minimum viewport edge padding in CSS pixels. Defaults to `8`. */
  margin?: number;
  /**
   * Renders a full-viewport **transparent** backdrop that dismisses on click and right-click.
   * Defaults to `false`.
   */
  backdrop?: boolean;
  /** Focuses the first enabled focusable element inside the surface on open. Defaults to `false`. */
  autoFocusFirst?: boolean;
  /** Element ref to restore focus to when closed via Escape. */
  returnFocusRef?: RefObject<HTMLElement | null>;
  /** Dismisses when pressing Escape. Defaults to `true`. */
  closeOnEscape?: boolean;
  /** Dismisses on outside pointer-down or backdrop click/right-click. Defaults to `true`. */
  closeOnOutsideClick?: boolean;
  /** Optional ARIA role for the floating container (e.g. `'menu'`, `'dialog'`, `'listbox'`). */
  role?: AriaRole;
  /** Optional accessible label for the floating container. */
  ariaLabel?: string;
  /** Optional CSS class name merged onto the floating surface element. */
  className?: string;
  /** Optional keydown handler attached to the floating surface container. */
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
  /** Called when the surface requests dismissal. */
  onClose: () => void;
  /** Arbitrary content rendered inside the floating surface. */
  children: ReactNode;
}

function readElementRect(element: HTMLElement): FloatingRect {
  const rect = element.getBoundingClientRect();
  return {
    top: rect.top,
    left: rect.left,
    right: rect.right,
    bottom: rect.bottom,
    width: rect.width,
    height: rect.height,
  };
}

/**
 * Generic portal-rendered floating surface with viewport flip/clamp positioning,
 * `ResizeObserver` / scroll / resize tracking, optional transparent backdrop,
 * Escape and outside-click dismissal, and focus restoration.
 */
export function FloatingSurface({
  isOpen,
  anchorRef,
  anchorRect,
  anchorPoint,
  placement = 'bottom-start',
  offset = 4,
  margin = 8,
  backdrop = false,
  autoFocusFirst = false,
  returnFocusRef,
  closeOnEscape = true,
  closeOnOutsideClick = true,
  role,
  ariaLabel,
  className,
  onKeyDown,
  onClose,
  children,
}: FloatingSurfaceProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<ComputedFloatingPosition | null>(
    null
  );

  const updatePosition = useCallback(() => {
    const node = surfaceRef.current;
    if (!node) return;

    const resolvedRect =
      anchorRect ??
      (anchorRef?.current ? readElementRect(anchorRef.current) : null);

    setPosition(
      computeFloatingPosition({
        anchorRect: resolvedRect,
        anchorPoint,
        placement,
        offset,
        margin,
        menuWidth: node.offsetWidth,
        menuHeight: node.offsetHeight,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
      })
    );
  }, [anchorPoint, anchorRect, anchorRef, margin, offset, placement]);

  useLayoutEffect(() => {
    if (!isOpen) {
      setPosition(null);
      return;
    }
    updatePosition();
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return;
    const node = surfaceRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(updatePosition);
    observer.observe(node);
    return () => observer.disconnect();
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return;
    const handleResizeOrScroll = () => updatePosition();
    window.addEventListener('resize', handleResizeOrScroll);
    window.addEventListener('scroll', handleResizeOrScroll, true);
    return () => {
      window.removeEventListener('resize', handleResizeOrScroll);
      window.removeEventListener('scroll', handleResizeOrScroll, true);
    };
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen || !autoFocusFirst) return;
    const first =
      surfaceRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    first?.focus();
  }, [isOpen, autoFocusFirst]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === 'Escape') {
        event.preventDefault();
        onClose();
        returnFocusRef?.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (backdrop || !closeOnOutsideClick) return;
      const target = event.target as Node;
      if (
        surfaceRef.current &&
        !surfaceRef.current.contains(target) &&
        !returnFocusRef?.current?.contains(target) &&
        !anchorRef?.current?.contains(target)
      ) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [
    anchorRef,
    backdrop,
    closeOnEscape,
    closeOnOutsideClick,
    isOpen,
    onClose,
    returnFocusRef,
  ]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  const surfaceClasses = [styles.surface, className].filter(Boolean).join(' ');

  const node = (
    <>
      {backdrop && (
        <div
          className={styles.backdrop}
          aria-hidden="true"
          onMouseDown={(event) => {
            event.preventDefault();
            if (closeOnOutsideClick) {
              onClose();
            }
          }}
          onContextMenu={(event) => {
            event.preventDefault();
            if (closeOnOutsideClick) {
              onClose();
            }
          }}
        />
      )}
      <div
        ref={surfaceRef}
        role={role}
        aria-label={ariaLabel}
        className={surfaceClasses}
        style={
          position
            ? { top: position.top, left: position.left }
            : { top: -9999, left: -9999, visibility: 'hidden' }
        }
        onKeyDown={onKeyDown}
      >
        {children}
      </div>
    </>
  );

  return createPortal(node, document.body);
}

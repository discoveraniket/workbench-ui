/** Placement of a floating menu relative to its anchor rect or point. */
export type FloatingPlacement =
  'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'right-start';

/** Viewport coordinate pair in CSS pixels. */
export interface FloatingPoint {
  x: number;
  y: number;
}

/** Input rectangle used to anchor a floating surface (matches `DOMRect` subset). */
export interface FloatingRect {
  top: number;
  left: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

/** Input parameters for `computeFloatingPosition`. */
export interface ComputeFloatingPositionParams {
  anchorRect?: FloatingRect | null;
  anchorPoint?: FloatingPoint | null;
  placement?: FloatingPlacement;
  offset?: number;
  margin?: number;
  menuWidth: number;
  menuHeight: number;
  viewportWidth: number;
  viewportHeight: number;
}

/** Computed viewport position in CSS pixels. */
export interface ComputedFloatingPosition {
  top: number;
  left: number;
}

function clamp(value: number, min: number, max: number): number {
  if (max < min) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Pure viewport positioning helper that anchors a floating surface to a DOM rect
 * or cursor point, flips across overflowing edges (including horizontal flip for
 * cursor-anchored `anchorPoint` menus), and clamps inside the viewport margin.
 */
export function computeFloatingPosition({
  anchorRect,
  anchorPoint,
  placement = 'bottom-start',
  offset = 4,
  margin = 8,
  menuWidth,
  menuHeight,
  viewportWidth,
  viewportHeight,
}: ComputeFloatingPositionParams): ComputedFloatingPosition {
  const isCursorAnchored = !anchorRect && Boolean(anchorPoint);
  const rect: FloatingRect = anchorRect ?? {
    top: anchorPoint?.y ?? 0,
    left: anchorPoint?.x ?? 0,
    right: anchorPoint?.x ?? 0,
    bottom: anchorPoint?.y ?? 0,
    width: 0,
    height: 0,
  };

  let top = 0;
  let left = 0;

  switch (placement) {
    case 'bottom-start': {
      top = rect.bottom + offset;
      left = rect.left;
      if (
        top + menuHeight > viewportHeight - margin &&
        rect.top - offset - menuHeight >= margin
      ) {
        top = rect.top - offset - menuHeight;
      }
      if (
        isCursorAnchored &&
        left + menuWidth > viewportWidth - margin &&
        rect.right - menuWidth >= margin
      ) {
        left = rect.right - menuWidth;
      }
      break;
    }
    case 'bottom-end': {
      top = rect.bottom + offset;
      left = rect.right - menuWidth;
      if (
        top + menuHeight > viewportHeight - margin &&
        rect.top - offset - menuHeight >= margin
      ) {
        top = rect.top - offset - menuHeight;
      }
      if (
        isCursorAnchored &&
        left < margin &&
        rect.left + menuWidth <= viewportWidth - margin
      ) {
        left = rect.left;
      }
      break;
    }
    case 'top-start': {
      top = rect.top - offset - menuHeight;
      left = rect.left;
      if (
        top < margin &&
        rect.bottom + offset + menuHeight <= viewportHeight - margin
      ) {
        top = rect.bottom + offset;
      }
      if (
        isCursorAnchored &&
        left + menuWidth > viewportWidth - margin &&
        rect.right - menuWidth >= margin
      ) {
        left = rect.right - menuWidth;
      }
      break;
    }
    case 'top-end': {
      top = rect.top - offset - menuHeight;
      left = rect.right - menuWidth;
      if (
        top < margin &&
        rect.bottom + offset + menuHeight <= viewportHeight - margin
      ) {
        top = rect.bottom + offset;
      }
      if (
        isCursorAnchored &&
        left < margin &&
        rect.left + menuWidth <= viewportWidth - margin
      ) {
        left = rect.left;
      }
      break;
    }
    case 'right-start': {
      top = rect.top;
      left = rect.right + offset;
      if (
        left + menuWidth > viewportWidth - margin &&
        rect.left - offset - menuWidth >= margin
      ) {
        left = rect.left - offset - menuWidth;
      }
      break;
    }
  }

  return {
    top: clamp(top, margin, viewportHeight - menuHeight - margin),
    left: clamp(left, margin, viewportWidth - menuWidth - margin),
  };
}

import { describe, expect, it } from 'vitest';
import { computeFloatingPosition } from './floatingPosition';

describe('computeFloatingPosition', () => {
  const baseRect = {
    top: 100,
    left: 200,
    right: 224,
    bottom: 124,
    width: 24,
    height: 24,
  };

  it('positions bottom-start and bottom-end when there is space', () => {
    expect(
      computeFloatingPosition({
        anchorRect: baseRect,
        placement: 'bottom-start',
        menuWidth: 160,
        menuHeight: 120,
        viewportWidth: 1024,
        viewportHeight: 768,
      })
    ).toEqual({ top: 128, left: 200 });

    expect(
      computeFloatingPosition({
        anchorRect: baseRect,
        placement: 'bottom-end',
        menuWidth: 160,
        menuHeight: 120,
        viewportWidth: 1024,
        viewportHeight: 768,
      })
    ).toEqual({ top: 128, left: 64 });
  });

  it('flips upward when overflowing the bottom viewport edge', () => {
    const lowRect = {
      top: 700,
      left: 200,
      right: 224,
      bottom: 724,
      width: 24,
      height: 24,
    };

    expect(
      computeFloatingPosition({
        anchorRect: lowRect,
        placement: 'bottom-start',
        menuWidth: 160,
        menuHeight: 120,
        viewportWidth: 1024,
        viewportHeight: 768,
      })
    ).toEqual({ top: 576, left: 200 });
  });

  it('flips right-start to left when overflowing the right edge', () => {
    const rightRect = {
      top: 100,
      left: 950,
      right: 974,
      bottom: 124,
      width: 24,
      height: 24,
    };

    expect(
      computeFloatingPosition({
        anchorRect: rightRect,
        placement: 'right-start',
        menuWidth: 160,
        menuHeight: 120,
        viewportWidth: 1024,
        viewportHeight: 768,
      })
    ).toEqual({ top: 100, left: 786 });
  });

  it('flips cursor-anchored context menus inside viewport margins', () => {
    expect(
      computeFloatingPosition({
        anchorPoint: { x: 1015, y: 760 },
        placement: 'bottom-start',
        offset: 0,
        margin: 8,
        menuWidth: 180,
        menuHeight: 140,
        viewportWidth: 1024,
        viewportHeight: 768,
      })
    ).toEqual({ top: 620, left: 835 });
  });

  it('flips cursor-anchored bottom-start left across the cursor near the right edge', () => {
    expect(
      computeFloatingPosition({
        anchorPoint: { x: 900, y: 200 },
        placement: 'bottom-start',
        offset: 0,
        margin: 8,
        menuWidth: 180,
        menuHeight: 120,
        viewportWidth: 1024,
        viewportHeight: 768,
      })
    ).toEqual({ top: 200, left: 720 });
  });

  it('flips cursor-anchored bottom-end right across the cursor near the left edge', () => {
    expect(
      computeFloatingPosition({
        anchorPoint: { x: 100, y: 200 },
        placement: 'bottom-end',
        offset: 0,
        margin: 8,
        menuWidth: 180,
        menuHeight: 120,
        viewportWidth: 1024,
        viewportHeight: 768,
      })
    ).toEqual({ top: 200, left: 100 });
  });
});

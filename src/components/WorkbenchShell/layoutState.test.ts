import { describe, expect, it } from 'vitest';
import { getValidDefaultLayout, layoutsEqual } from './layoutState';

describe('WorkbenchShell layoutState', () => {
  it('compares layouts by keys and numeric values', () => {
    expect(layoutsEqual(undefined, { a: 50, b: 50 })).toBe(false);
    expect(layoutsEqual({ a: 50, b: 50 }, { a: 50, b: 50 })).toBe(true);
    expect(layoutsEqual({ a: 40, b: 60 }, { a: 50, b: 50 })).toBe(false);
    expect(layoutsEqual({ a: 50 }, { a: 50, b: 50 })).toBe(false);
  });

  it('returns saved layout only when keys match expectedIds exactly', () => {
    const saved = { 'editor-area': 70, 'bottom-panel': 30 };

    expect(getValidDefaultLayout(saved, ['editor-area', 'bottom-panel'])).toBe(
      saved
    );
    expect(getValidDefaultLayout(saved, ['editor-area'])).toBeUndefined();
    expect(
      getValidDefaultLayout(saved, ['editor-area', 'other'])
    ).toBeUndefined();
    expect(getValidDefaultLayout(undefined, ['editor-area'])).toBeUndefined();
  });
});

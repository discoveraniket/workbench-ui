import type { Layout } from 'react-resizable-panels';

/** Saved percentage layouts keyed by `Group` role so sizes survive maximize/restore. */
export type SavedLayouts = Partial<
  Record<'middle' | 'center' | 'outer', Layout>
>;

/** Returns `true` when two panel layout maps contain identical keys and values. */
export function layoutsEqual(a: Layout | undefined, b: Layout): boolean {
  if (!a) return false;
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) return false;
  return bKeys.every((key) => a[key] === b[key]);
}

/** Returns `saved` only when its keys match `expectedIds` exactly; otherwise `undefined`. */
export function getValidDefaultLayout(
  saved: Layout | undefined,
  expectedIds: string[]
): Layout | undefined {
  if (!saved) return undefined;
  const savedKeys = Object.keys(saved);
  if (savedKeys.length !== expectedIds.length) return undefined;
  return expectedIds.every((id) =>
    Object.prototype.hasOwnProperty.call(saved, id)
  )
    ? saved
    : undefined;
}

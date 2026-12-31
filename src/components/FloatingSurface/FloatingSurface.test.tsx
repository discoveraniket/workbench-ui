import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FloatingSurface } from './FloatingSurface';

describe('FloatingSurface', () => {
  it('renders nothing when closed and portals to document.body when open', () => {
    const { rerender } = render(
      <FloatingSurface isOpen={false} ariaLabel="Popover" onClose={vi.fn()}>
        <div>Content</div>
      </FloatingSurface>
    );

    expect(screen.queryByLabelText('Popover')).not.toBeInTheDocument();

    rerender(
      <FloatingSurface isOpen ariaLabel="Popover" onClose={vi.fn()}>
        <div>Content</div>
      </FloatingSurface>
    );

    const surface = screen.getByLabelText('Popover');
    expect(surface.parentElement).toBe(document.body);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('auto-focuses the first focusable element and restores focus on Escape', () => {
    const onClose = vi.fn();
    const triggerRef = createRef<HTMLButtonElement>();

    render(
      <>
        <button ref={triggerRef} type="button">
          Open
        </button>
        <FloatingSurface
          isOpen
          autoFocusFirst
          returnFocusRef={triggerRef}
          ariaLabel="Search"
          onClose={onClose}
        >
          <input type="text" aria-label="Query" />
        </FloatingSurface>
      </>
    );

    expect(screen.getByLabelText('Query')).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(triggerRef.current).toHaveFocus();
  });

  it('respects closeOnEscape and closeOnOutsideClick flags', () => {
    const onClose = vi.fn();

    render(
      <FloatingSurface
        isOpen
        closeOnEscape={false}
        closeOnOutsideClick={false}
        ariaLabel="Persistent"
        onClose={onClose}
      >
        <div>Body</div>
      </FloatingSurface>
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.mouseDown(document.body);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('dismisses on outside mousedown but ignores clicks inside surface and anchorRef', () => {
    const onClose = vi.fn();
    const anchorRef = createRef<HTMLButtonElement>();

    render(
      <>
        <button ref={anchorRef} type="button">
          Trigger
        </button>
        <FloatingSurface
          isOpen
          anchorRef={anchorRef}
          ariaLabel="Drawer"
          onClose={onClose}
        >
          <button type="button">Inside</button>
        </FloatingSurface>
      </>
    );

    fireEvent.mouseDown(screen.getByRole('button', { name: 'Inside' }));
    fireEvent.mouseDown(screen.getByRole('button', { name: 'Trigger' }));
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.mouseDown(document.body);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('dismisses on backdrop mousedown and contextmenu', () => {
    const onClose = vi.fn();

    const { baseElement } = render(
      <FloatingSurface isOpen backdrop ariaLabel="Context" onClose={onClose}>
        <div>Item</div>
      </FloatingSurface>
    );

    const backdrop = baseElement.querySelector('[aria-hidden="true"]');
    expect(backdrop).toBeInTheDocument();

    fireEvent.mouseDown(backdrop!);
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.contextMenu(backdrop!);
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});

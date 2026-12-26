import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ContextMenu } from './ContextMenu';

describe('ContextMenu', () => {
  it('renders nothing when closed or missing anchorPoint', () => {
    const { rerender } = render(
      <ContextMenu
        isOpen={false}
        anchorPoint={{ x: 50, y: 50 }}
        items={[{ id: 'a', label: 'Action' }]}
        onClose={vi.fn()}
      />
    );
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    rerender(
      <ContextMenu
        isOpen
        anchorPoint={null}
        items={[{ id: 'a', label: 'Action' }]}
        onClose={vi.fn()}
      />
    );
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('opens in a portal, fires onSelect + onClose, and closes on Escape', () => {
    const onSelect = vi.fn();
    const onClose = vi.fn();

    render(
      <ContextMenu
        isOpen
        anchorPoint={{ x: 80, y: 120 }}
        items={[{ id: 'copy', label: 'Copy', shortcut: 'Ctrl+C', onSelect }]}
        onClose={onClose}
      />
    );

    const menu = screen.getByRole('menu', { name: 'Context menu' });
    expect(menu.parentElement).toBe(document.body);

    fireEvent.click(screen.getByRole('menuitem', { name: /Copy/ }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});

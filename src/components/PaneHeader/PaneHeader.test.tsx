import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PaneHeader } from './PaneHeader';

describe('PaneHeader', () => {
  it('renders title and overflow menu without a divider when no pane controls are given', () => {
    const { container } = render(
      <PaneHeader
        title="Side panel"
        menuItems={[{ id: 'one', label: 'Option 1' }]}
      />
    );

    expect(screen.getByText('Side panel')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'More actions' })
    ).toBeInTheDocument();
    expect(container.querySelector('[class*="divider"]')).toBeNull();
  });

  it('renders a vertical divider between local actions and pane controls and fires callbacks', () => {
    const onToggleMaximize = vi.fn();
    const onClose = vi.fn();

    const { container } = render(
      <PaneHeader
        title="Bottom panel"
        actions={<button type="button">Custom action</button>}
        menuItems={[{ id: 'one', label: 'Option 1' }]}
        onToggleMaximize={onToggleMaximize}
        onClose={onClose}
        bordered
      />
    );

    expect(screen.getByText('Custom action')).toBeInTheDocument();
    expect(container.querySelector('[class*="divider"]')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Maximize panel' }));
    expect(onToggleMaximize).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Close panel' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('switches maximize label to Restore panel size when isMaximized is true', () => {
    render(<PaneHeader title="Panel" isMaximized onToggleMaximize={vi.fn()} />);

    expect(
      screen.getByRole('button', { name: 'Restore panel size' })
    ).toBeInTheDocument();
  });
});

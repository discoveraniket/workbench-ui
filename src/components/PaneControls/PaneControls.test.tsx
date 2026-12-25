import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PaneControls } from './PaneControls';

describe('PaneControls', () => {
  it('renders nothing when no actions, menu items, or pane controls are provided', () => {
    const { container } = render(<PaneControls />);
    expect(container.firstChild).toBeNull();
  });

  it('renders a divider between local actions and pane controls and invokes callbacks', () => {
    const onToggleMaximize = vi.fn();
    const onClose = vi.fn();

    const { container } = render(
      <PaneControls
        actions={<button type="button">Add</button>}
        menuItems={[{ id: 'm1', label: 'Option 1' }]}
        onToggleMaximize={onToggleMaximize}
        onClose={onClose}
      />
    );

    expect(screen.getByText('Add')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'More actions' })
    ).toBeInTheDocument();
    expect(container.querySelector('[class*="divider"]')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Maximize panel' }));
    expect(onToggleMaximize).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Close panel' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('omits divider when only one control group is present', () => {
    const { container } = render(
      <PaneControls menuItems={[{ id: 'm1', label: 'Option 1' }]} />
    );

    expect(container.querySelector('[class*="divider"]')).toBeNull();
  });
});

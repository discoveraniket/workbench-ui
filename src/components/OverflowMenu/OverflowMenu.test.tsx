import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { OverflowMenu } from './OverflowMenu';

describe('OverflowMenu', () => {
  it('opens on click, selects an item, and closes', () => {
    const onFirst = vi.fn();
    render(
      <OverflowMenu
        items={[
          { id: 'one', label: 'Action 1', onSelect: onFirst },
          { id: 'two', label: 'Action 2', separatorBefore: true },
        ]}
      />
    );

    const trigger = screen.getByRole('button', { name: 'More actions' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getByRole('separator')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('menuitem', { name: 'Action 1' }));
    expect(onFirst).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes on Escape and returns focus to trigger', () => {
    render(<OverflowMenu items={[{ id: 'one', label: 'Item 1' }]} />);

    const trigger = screen.getByRole('button', { name: 'More actions' });
    fireEvent.click(trigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes when clicking outside', () => {
    render(
      <div>
        <button type="button">Outside</button>
        <OverflowMenu items={[{ id: 'one', label: 'Item 1' }]} />
      </div>
    );

    fireEvent.click(screen.getByRole('button', { name: 'More actions' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { OverflowMenu } from './OverflowMenu';

describe('OverflowMenu', () => {
  it('opens via portal, selects an item, and closes', () => {
    const onFirst = vi.fn();
    render(
      <OverflowMenu
        items={[
          { id: 'one', label: 'Action 1', onSelect: onFirst },
          { kind: 'separator', id: 'sep-1' },
          { id: 'two', label: 'Action 2', tone: 'danger' },
        ]}
      />
    );

    const trigger = screen.getByRole('button', { name: 'More actions' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const menu = screen.getByRole('menu');
    expect(menu.parentElement).toBe(document.body);
    expect(screen.getByRole('separator')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('menuitem', { name: 'Action 1' }));
    expect(onFirst).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes on Escape and clicking outside', () => {
    render(
      <div>
        <button type="button">Outside</button>
        <OverflowMenu items={[{ id: 'one', label: 'Item 1' }]} />
      </div>
    );

    const trigger = screen.getByRole('button', { name: 'More actions' });
    fireEvent.click(trigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    fireEvent.click(trigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('supports custom triggerIcon', () => {
    render(
      <OverflowMenu
        label="Custom trigger"
        triggerIcon={<span>G</span>}
        items={[{ id: 'one', label: 'Item 1' }]}
      />
    );

    expect(
      screen.getByRole('button', { name: 'Custom trigger' })
    ).toBeInTheDocument();
    expect(screen.getByText('G')).toBeInTheDocument();
  });
});

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MenuPanel } from './MenuPanel';

describe('MenuPanel', () => {
  it('renders headings, separators, links, badges, shortcuts, checkmarks, and danger items in a portal', () => {
    const onCheck = vi.fn();
    render(
      <MenuPanel
        ariaLabel="Test menu"
        anchorPoint={{ x: 10, y: 10 }}
        onClose={vi.fn()}
        items={[
          { kind: 'heading', id: 'h1', label: 'Section' },
          {
            id: 'check',
            label: 'Checked item',
            checked: true,
            keepOpenOnSelect: true,
            onSelect: onCheck,
          },
          {
            id: 'link',
            label: 'Docs',
            href: 'https://example.com',
            external: true,
            badge: 'EXT',
            shortcut: 'Ctrl+K',
          },
          { kind: 'separator', id: 'sep-1' },
          { id: 'del', label: 'Delete', tone: 'danger', title: 'Delete item' },
        ]}
      />
    );

    const menu = screen.getByRole('menu', { name: 'Test menu' });
    expect(menu.parentElement).toBe(document.body);
    expect(screen.getByText('Section')).toBeInTheDocument();
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByText('EXT')).toBeInTheDocument();
    expect(screen.getByText('Ctrl+K')).toBeInTheDocument();

    const checkbox = screen.getByRole('menuitemcheckbox', {
      name: 'Checked item',
    });
    expect(checkbox).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(checkbox);
    expect(onCheck).toHaveBeenCalledTimes(1);

    const link = screen.getByRole('menuitem', { name: /Docs/ });
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');

    const del = screen.getByRole('menuitem', { name: 'Delete' });
    expect(del).toHaveAttribute('title', 'Delete item');
    expect(del.className).toMatch(/danger/);
  });

  it('supports arrow-key navigation skipping disabled items and headings', () => {
    render(
      <MenuPanel
        ariaLabel="Nav menu"
        anchorPoint={{ x: 0, y: 0 }}
        autoFocusFirst
        onClose={vi.fn()}
        items={[
          { kind: 'heading', id: 'h1', label: 'Group' },
          { id: 'a', label: 'First' },
          { id: 'b', label: 'Disabled', disabled: true },
          { id: 'c', label: 'Third' },
        ]}
      />
    );

    const menu = screen.getByRole('menu', { name: 'Nav menu' });
    const first = screen.getByRole('menuitem', { name: 'First' });
    const third = screen.getByRole('menuitem', { name: 'Third' });

    expect(first).toHaveFocus();
    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    expect(third).toHaveFocus();
    fireEvent.keyDown(menu, { key: 'ArrowUp' });
    expect(first).toHaveFocus();
    fireEvent.keyDown(menu, { key: 'End' });
    expect(third).toHaveFocus();
    fireEvent.keyDown(menu, { key: 'Home' });
    expect(first).toHaveFocus();
  });
});

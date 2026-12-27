import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TabBar } from './TabBar';

describe('TabBar', () => {
  it('renders tabs, highlights active tab, and fires onSelect and onCloseTab', () => {
    const onSelect = vi.fn();
    const onCloseTab = vi.fn();

    render(
      <TabBar
        items={[
          { id: 't1', label: 'Tab 1', closable: true },
          { id: 't2', label: 'Tab 2', dirty: true },
        ]}
        activeId="t1"
        onSelect={onSelect}
        onCloseTab={onCloseTab}
      />
    );

    const tab1 = screen.getByRole('tab', { name: 'Tab 1' });
    const tab2 = screen.getByRole('tab', { name: /Tab 2/ });
    expect(tab1).toHaveAttribute('aria-selected', 'true');
    expect(tab2).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByLabelText('Unsaved changes')).toBeInTheDocument();

    fireEvent.click(tab2);
    expect(onSelect).toHaveBeenCalledWith('t2');

    fireEvent.click(screen.getByRole('button', { name: 'Close Tab 1' }));
    expect(onCloseTab).toHaveBeenCalledWith('t1');
  });

  it('renders right-side panel controls with vertical divider and fires callbacks', () => {
    const onToggleMaximize = vi.fn();
    const onClose = vi.fn();

    const { container } = render(
      <TabBar
        items={[{ id: 't1', label: 'Tab 1' }]}
        activeId="t1"
        onSelect={vi.fn()}
        actions={<button type="button">Add</button>}
        menuItems={[{ id: 'm1', label: 'Option 1' }]}
        onToggleMaximize={onToggleMaximize}
        onClose={onClose}
      />
    );

    expect(screen.getByText('Add')).toBeInTheDocument();
    expect(container.querySelector('[class*="divider"]')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Maximize panel' }));
    expect(onToggleMaximize).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Close panel' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('applies editor variant class when requested', () => {
    const { container } = render(
      <TabBar
        variant="editor"
        items={[{ id: 't1', label: 'Tab 1' }]}
        activeId="t1"
        onSelect={vi.fn()}
      />
    );

    expect((container.firstChild as HTMLElement).className).toMatch(/editor/);
  });

  it('does not loop when re-rendered with new items array references of the same tabs', () => {
    const onSelect = vi.fn();

    const baseItems = [
      { id: 't1', label: 'Tab 1' },
      { id: 't2', label: 'Tab 2', closable: true },
      { id: 't3', label: 'Tab 3', dirty: true },
    ];

    const { rerender: rerenderTabBar } = render(
      <TabBar items={baseItems} activeId="t1" onSelect={onSelect} />
    );

    // Re-render repeatedly with brand-new array/object references holding
    // the same tabs. This must not exceed React's maximum update depth.
    for (let i = 0; i < 10; i += 1) {
      rerenderTabBar(
        <TabBar
          items={baseItems.map((item) => ({ ...item }))}
          activeId="t1"
          onSelect={onSelect}
        />
      );
    }

    expect(screen.getByRole('tab', { name: 'Tab 1' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Tab 2/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Tab 3/ })).toBeInTheDocument();
  });

  it('forwards optional title, suffix, and className on TabBarItem', () => {
    render(
      <TabBar
        items={[
          {
            id: 't1',
            label: 'Tab 1',
            title: 'Full tab title',
            suffix: <span>(suffix)</span>,
            className: 'custom-tab',
          },
        ]}
        activeId="t1"
        onSelect={vi.fn()}
      />
    );

    const tab = screen.getByRole('tab', { name: /Tab 1/ });
    expect(tab).toHaveAttribute('title', 'Full tab title');
    expect(tab.parentElement).toHaveClass('custom-tab');
    expect(screen.getAllByText('(suffix)').length).toBeGreaterThanOrEqual(1);
  });
});

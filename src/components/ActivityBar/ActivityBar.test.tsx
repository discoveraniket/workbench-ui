import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ActivityBar, ActivityBarItem } from './ActivityBar';

describe('ActivityBar', () => {
  it('renders top and bottom item groups', () => {
    render(
      <ActivityBar
        top={<ActivityBarItem label="View 1" icon={<span>1</span>} active />}
        bottom={<ActivityBarItem label="Settings" icon={<span>S</span>} />}
      />
    );

    const viewBtn = screen.getByRole('button', { name: 'View 1' });
    expect(viewBtn).toHaveAttribute('aria-pressed', 'true');
    expect(viewBtn.className).toMatch(/active/);
    expect(
      screen.getByRole('button', { name: 'Settings' })
    ).toBeInTheDocument();
  });

  it('renders badge and fires onClick', () => {
    const onClick = vi.fn();
    render(
      <ActivityBarItem
        label="Notifications"
        icon={<span>B</span>}
        badge={3}
        onClick={onClick}
      />
    );

    expect(screen.getByText('3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Notifications' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

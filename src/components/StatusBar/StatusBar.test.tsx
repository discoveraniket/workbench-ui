import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { StatusBar, StatusBarItem } from './StatusBar';

describe('StatusBar', () => {
  it('renders left and right item groups', () => {
    render(
      <StatusBar
        left={<StatusBarItem>Left status</StatusBarItem>}
        right={<StatusBarItem>Right status</StatusBarItem>}
      />
    );

    expect(screen.getByText('Left status')).toBeInTheDocument();
    expect(screen.getByText('Right status')).toBeInTheDocument();
  });

  it('renders optional center slot when provided', () => {
    render(
      <StatusBar
        left={<StatusBarItem>Left</StatusBarItem>}
        center={<StatusBarItem>Center status</StatusBarItem>}
        right={<StatusBarItem>Right</StatusBarItem>}
      />
    );

    expect(screen.getByText('Center status')).toBeInTheDocument();
  });

  it('renders interactive StatusBarItem as a button when onClick is provided', () => {
    const onClick = vi.fn();
    render(
      <StatusBarItem label="Status action" active onClick={onClick}>
        Item 1
      </StatusBarItem>
    );

    const button = screen.getByRole('button', { name: 'Status action' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

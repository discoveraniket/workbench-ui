import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TitleBarControls } from './TitleBarControls';

describe('TitleBarControls', () => {
  it('renders only the toggles whose callback is supplied and calls them', () => {
    const onLeft = vi.fn();
    const onRight = vi.fn();

    render(
      <TitleBarControls
        showPrimarySideBar
        onTogglePrimarySideBar={onLeft}
        showSecondarySideBar={false}
        onToggleSecondarySideBar={onRight}
      />
    );

    const leftBtn = screen.getByRole('button', {
      name: 'Toggle primary side bar',
    });
    const rightBtn = screen.getByRole('button', {
      name: 'Toggle secondary side bar',
    });

    expect(leftBtn).toHaveAttribute('aria-pressed', 'true');
    expect(rightBtn).toHaveAttribute('aria-pressed', 'false');
    expect(
      screen.queryByRole('button', { name: 'Toggle bottom panel' })
    ).not.toBeInTheDocument();

    fireEvent.click(leftBtn);
    fireEvent.click(rightBtn);
    expect(onLeft).toHaveBeenCalledTimes(1);
    expect(onRight).toHaveBeenCalledTimes(1);
  });

  it('renders leading and trailing action slots', () => {
    render(
      <TitleBarControls
        leadingActions={<span>Lead</span>}
        trailingActions={<span>Trail</span>}
      />
    );

    expect(screen.getByText('Lead')).toBeInTheDocument();
    expect(screen.getByText('Trail')).toBeInTheDocument();
  });
});

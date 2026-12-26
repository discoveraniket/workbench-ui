import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { WelcomePage } from './WelcomePage';

describe('WelcomePage', () => {
  it('renders header, start actions, empty recent message, cards, and startup checkbox', () => {
    const onStart = vi.fn();
    const onCard = vi.fn();
    const onStartupChange = vi.fn();

    render(
      <WelcomePage
        title="App Name"
        subtitle="Generic subtitle"
        startItems={[{ id: 's1', label: 'New item', onClick: onStart }]}
        recentEmptyText="No recent items"
        cards={[
          {
            id: 'c1',
            title: 'Card 1',
            description: 'Card description',
            onClick: onCard,
          },
        ]}
        showOnStartup
        onShowOnStartupChange={onStartupChange}
      />
    );

    expect(
      screen.getByRole('heading', { name: 'App Name' })
    ).toBeInTheDocument();
    expect(screen.getByText('Generic subtitle')).toBeInTheDocument();
    expect(screen.getByText('No recent items')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'New item' }));
    expect(onStart).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Card 1/ }));
    expect(onCard).toHaveBeenCalledTimes(1);

    const checkbox = screen.getByRole('checkbox', {
      name: 'Show welcome page on startup',
    });
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(onStartupChange).toHaveBeenCalledWith(false);
  });
});

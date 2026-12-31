import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App maximize controls', () => {
  it('maximizes and restores the editor area while keeping the activity bar', () => {
    render(<App />);

    const editor = screen.getByLabelText('Editor area');
    fireEvent.click(
      within(editor).getByRole('button', { name: 'Maximize panel' })
    );

    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Bottom panel')).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText('Secondary side bar')
    ).not.toBeInTheDocument();

    fireEvent.click(
      within(screen.getByLabelText('Editor area')).getByRole('button', {
        name: 'Restore panel size',
      })
    );

    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Bottom panel')).toBeInTheDocument();
    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();
  });

  it('maximizes and restores the bottom panel in center mode', () => {
    render(<App />);

    const bottom = screen.getByLabelText('Bottom panel');
    fireEvent.click(
      within(bottom).getByRole('button', { name: 'Maximize panel' })
    );

    expect(screen.queryByLabelText('Editor area')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();

    fireEvent.click(
      within(screen.getByLabelText('Bottom panel')).getByRole('button', {
        name: 'Restore panel size',
      })
    );

    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
  });

  it('maximizes and restores the secondary side bar while keeping the activity bar', () => {
    render(<App />);

    const secondary = screen.getByLabelText('Secondary side bar');
    fireEvent.click(
      within(secondary).getByRole('button', { name: 'Maximize panel' })
    );

    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Editor area')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Bottom panel')).not.toBeInTheDocument();

    fireEvent.click(
      within(screen.getByLabelText('Secondary side bar')).getByRole('button', {
        name: 'Restore panel size',
      })
    );

    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
    expect(screen.getByLabelText('Bottom panel')).toBeInTheDocument();
  });

  it('exits maximize when closing the maximized panel or closing the last editor tab', () => {
    render(<App />);

    const bottom = screen.getByLabelText('Bottom panel');
    fireEvent.click(
      within(bottom).getByRole('button', { name: 'Maximize panel' })
    );
    fireEvent.click(
      within(screen.getByLabelText('Bottom panel')).getByRole('button', {
        name: 'Close panel',
      })
    );

    expect(screen.queryByLabelText('Bottom panel')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();

    const editor = screen.getByLabelText('Editor area');
    fireEvent.click(
      within(editor).getByRole('button', { name: 'Maximize panel' })
    );

    fireEvent.click(screen.getByRole('button', { name: 'Close Welcome' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close Tab 1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close Tab 2' }));

    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();
  });

  it('matches VS Code title bar toggle behavior when a pane is maximized', () => {
    render(<App />);

    // Toggling primary sidebar while secondary sidebar is maximized exits maximize.
    fireEvent.click(
      within(screen.getByLabelText('Secondary side bar')).getByRole('button', {
        name: 'Maximize panel',
      })
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Toggle primary side bar' })
    );

    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
    expect(screen.getByLabelText('Bottom panel')).toBeInTheDocument();
    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();

    // Toggling primary sidebar while bottom panel is maximized (center mode) keeps bottom maximized.
    fireEvent.click(
      within(screen.getByLabelText('Bottom panel')).getByRole('button', {
        name: 'Maximize panel',
      })
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Toggle primary side bar' })
    );

    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Editor area')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Bottom panel')).toBeInTheDocument();
  });

  it('switches data-theme from the Settings context menu', () => {
    window.localStorage?.clear();
    delete document.documentElement.dataset.theme;
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Settings' }));
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Light' }));
    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.click(screen.getByRole('button', { name: 'Settings' }));
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Dark' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('toggles primary side bar when clicking the active activity bar icon', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: 'ico1' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'ico1' }));
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ico1' })).not.toHaveAttribute(
      'aria-pressed',
      'true'
    );

    fireEvent.click(screen.getByRole('button', { name: 'ico1' }));
    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ico1' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    fireEvent.click(screen.getByRole('button', { name: 'ico1' }));
    fireEvent.click(screen.getByRole('button', { name: 'ico2' }));
    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ico2' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('toggles primary side bar with Ctrl+B shortcut', () => {
    render(<App />);

    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'b', ctrlKey: true });
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'b', ctrlKey: true });
    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
  });
});

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EditorWatermark } from './EditorWatermark';

describe('EditorWatermark', () => {
  it('renders logo, action rows, and bordered kbd keycap chips', () => {
    const onOpen = vi.fn();
    render(
      <EditorWatermark
        logo={<span>LOGO</span>}
        items={[
          {
            id: 'cmd',
            label: 'Show All Commands',
            shortcut: ['Ctrl', 'Shift', 'P'],
            onClick: onOpen,
          },
          {
            id: 'static',
            label: 'Static Hint',
            shortcut: ['Ctrl', ','],
          },
        ]}
      />
    );

    expect(screen.getByText('LOGO')).toBeInTheDocument();
    expect(screen.getByText('Static Hint')).toBeInTheDocument();
    expect(screen.getAllByText('Ctrl')).toHaveLength(2);
    expect(screen.getByText('Shift')).toBeInTheDocument();
    expect(screen.getByText('P')).toBeInTheDocument();
    expect(screen.getByText(',')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Show All Commands/ }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});

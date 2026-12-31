import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ActionButton } from './ActionButton';

describe('ActionButton', () => {
  it('renders an accessible icon button and calls onClick', () => {
    const onClick = vi.fn();
    render(
      <ActionButton
        label="Toggle view"
        icon={<span>icon</span>}
        onClick={onClick}
      />
    );

    const button = screen.getByRole('button', { name: 'Toggle view' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('title', 'Toggle view');

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('applies active state and aria-pressed', () => {
    render(<ActionButton label="Pinned" icon={<span>pin</span>} active />);
    const button = screen.getByRole('button', { name: 'Pinned' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button.className).toMatch(/active/);
  });

  it('supports disabled state without firing onClick', () => {
    const onClick = vi.fn();
    render(
      <ActionButton
        label="Disabled action"
        icon={<span>x</span>}
        disabled
        onClick={onClick}
      />
    );

    const button = screen.getByRole('button', { name: 'Disabled action' });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('forwards ref to the underlying button element', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<ActionButton ref={ref} label="History" icon={<span>H</span>} />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current).toBe(screen.getByRole('button', { name: 'History' }));
  });
});

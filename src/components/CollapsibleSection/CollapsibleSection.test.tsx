import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CollapsibleSection } from './CollapsibleSection';

describe('CollapsibleSection', () => {
  it('toggles body visibility in uncontrolled mode', () => {
    render(
      <CollapsibleSection title="Section 1" badge={2}>
        <span>Section body</span>
      </CollapsibleSection>
    );

    const trigger = screen.getByRole('button', { name: /Section 1/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.queryByText('Section body')).not.toBeInTheDocument();

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Section body')).toBeInTheDocument();
  });

  it('supports controlled open and onToggle props', () => {
    const onToggle = vi.fn();
    render(
      <CollapsibleSection title="Controlled" open onToggle={onToggle}>
        <span>Visible content</span>
      </CollapsibleSection>
    );

    expect(screen.getByText('Visible content')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Controlled' }));
    expect(onToggle).toHaveBeenCalledWith(false);
  });
});

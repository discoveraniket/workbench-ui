import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PaneCard } from './PaneCard';

describe('PaneCard', () => {
  it('renders children and applies the default surface variant', () => {
    render(<PaneCard>Content</PaneCard>);
    const card = screen.getByText('Content');
    expect(card).toBeInTheDocument();
    expect(card.className).toMatch(/surface/);
  });

  it('applies the editor variant and merges custom className', () => {
    render(
      <PaneCard variant="editor" className="custom-card">
        Editor
      </PaneCard>
    );
    const card = screen.getByText('Editor');
    expect(card.className).toMatch(/editor/);
    expect(card).toHaveClass('custom-card');
  });
});

import { render, screen } from '@testing-library/react';
import { Group, Panel } from 'react-resizable-panels';
import { describe, expect, it } from 'vitest';
import { ResizeHandle } from './ResizeHandle';

describe('ResizeHandle', () => {
  it('renders a separator inside a vertical/horizontal Group', () => {
    render(
      <Group orientation="horizontal">
        <Panel defaultSize="50%">Left</Panel>
        <ResizeHandle orientation="vertical" />
        <Panel defaultSize="50%">Right</Panel>
      </Group>
    );

    const separator = screen.getByRole('separator');
    expect(separator).toBeInTheDocument();
    expect(separator.className).toMatch(/vertical/);
  });

  it('applies the horizontal class when requested', () => {
    render(
      <Group orientation="vertical">
        <Panel defaultSize="50%">Top</Panel>
        <ResizeHandle orientation="horizontal" />
        <Panel defaultSize="50%">Bottom</Panel>
      </Group>
    );

    const separator = screen.getByRole('separator');
    expect(separator).toBeInTheDocument();
    expect(separator.className).toMatch(/horizontal/);
  });
});

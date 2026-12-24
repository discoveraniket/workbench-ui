import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WorkbenchShell } from './WorkbenchShell';

describe('WorkbenchShell', () => {
  it('renders all regions cleanly with no visible default text', () => {
    const { container } = render(<WorkbenchShell />);

    expect(container.textContent).toBe('');
    expect(screen.getByLabelText('Title bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
    expect(screen.getByLabelText('Bottom panel')).toBeInTheDocument();
    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Status bar')).toBeInTheDocument();
  });

  it('renders all seven slot props when provided', () => {
    render(
      <WorkbenchShell
        titleBar={<span>Title slot</span>}
        activityBar={<span>Activity slot</span>}
        primarySideBar={<span>Primary slot</span>}
        editorArea={<span>Editor slot</span>}
        bottomPanel={<span>Panel slot</span>}
        secondarySideBar={<span>Secondary slot</span>}
        statusBar={<span>Status slot</span>}
      />
    );

    expect(screen.getByText('Title slot')).toBeInTheDocument();
    expect(screen.getByText('Activity slot')).toBeInTheDocument();
    expect(screen.getByText('Primary slot')).toBeInTheDocument();
    expect(screen.getByText('Editor slot')).toBeInTheDocument();
    expect(screen.getByText('Panel slot')).toBeInTheDocument();
    expect(screen.getByText('Secondary slot')).toBeInTheDocument();
    expect(screen.getByText('Status slot')).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WorkbenchShell } from './WorkbenchShell';

describe('WorkbenchShell', () => {
  it('renders all regions by default with no visible default text', () => {
    const { container } = render(<WorkbenchShell />);

    expect(container.textContent).toBe('');
    expect(screen.getByLabelText('Title bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
    expect(screen.getByLabelText('Bottom panel')).toBeInTheDocument();
    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Status bar')).toBeInTheDocument();
    expect(screen.getAllByRole('separator')).toHaveLength(3);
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

  it('hides optional regions and their resize handles when set to false', () => {
    render(
      <WorkbenchShell
        showTitleBar={false}
        showActivityBar={false}
        showBottomPanel={false}
        showSecondarySideBar={false}
        showStatusBar={false}
        secondarySideBar={<span>Hidden right</span>}
        bottomPanel={<span>Hidden bottom</span>}
      />
    );

    expect(screen.queryByLabelText('Title bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Activity bar')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Primary side bar')).toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
    expect(screen.queryByLabelText('Bottom panel')).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText('Secondary side bar')
    ).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Status bar')).not.toBeInTheDocument();
    expect(screen.queryByText('Hidden right')).not.toBeInTheDocument();
    expect(screen.queryByText('Hidden bottom')).not.toBeInTheDocument();
    expect(screen.getAllByRole('separator')).toHaveLength(1);
  });

  it('renders a standalone activity bar rail with no separators when sidebars and bottom panel are hidden', () => {
    render(
      <WorkbenchShell
        activityBar={<span>Rail icon</span>}
        showPrimarySideBar={false}
        showBottomPanel={false}
        showSecondarySideBar={false}
      />
    );

    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.getByText('Rail icon')).toBeInTheDocument();
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
    expect(screen.queryAllByRole('separator')).toHaveLength(0);
  });

  it('supports toggling regions on and off dynamically and custom layout config', () => {
    const { rerender } = render(
      <WorkbenchShell
        showSecondarySideBar={false}
        layout={{
          primarySideBar: { defaultSize: '25%', minSize: 180, maxSize: '40%' },
          editorArea: { defaultSize: '70%', minSize: '25%' },
          bottomPanel: { defaultSize: '30%', minSize: 120 },
          centerColumn: { minSize: '30%' },
        }}
      />
    );

    expect(
      screen.queryByLabelText('Secondary side bar')
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole('separator')).toHaveLength(2);

    rerender(
      <WorkbenchShell
        showSecondarySideBar
        secondarySideBar={<span>Right panel</span>}
      />
    );

    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();
    expect(screen.getByText('Right panel')).toBeInTheDocument();
    expect(screen.getAllByRole('separator')).toHaveLength(3);
  });

  it('maximizes the bottom panel by hiding the editor area and horizontal handle', () => {
    render(
      <WorkbenchShell
        maximizedPane="bottomPanel"
        editorArea={<span>Hidden editor</span>}
        bottomPanel={<span>Max bottom</span>}
      />
    );

    expect(screen.queryByLabelText('Editor area')).not.toBeInTheDocument();
    expect(screen.queryByText('Hidden editor')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Bottom panel')).toBeInTheDocument();
    expect(screen.getByText('Max bottom')).toBeInTheDocument();
    expect(screen.getAllByRole('separator')).toHaveLength(2);
  });

  it('maximizes the secondary side bar while keeping the activity bar visible', () => {
    render(
      <WorkbenchShell
        maximizedPane="secondarySideBar"
        primarySideBar={<span>Hidden left</span>}
        editorArea={<span>Hidden editor</span>}
        bottomPanel={<span>Hidden bottom</span>}
        secondarySideBar={<span>Max right</span>}
      />
    );

    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Editor area')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Bottom panel')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();
    expect(screen.getByText('Max right')).toBeInTheDocument();
    expect(screen.queryAllByRole('separator')).toHaveLength(0);
  });

  it('maximizes the secondary side bar in full bottom panel mode while keeping the activity bar', () => {
    render(
      <WorkbenchShell
        bottomPanelPosition="full"
        maximizedPane="secondarySideBar"
        primarySideBar={<span>Hidden left</span>}
        editorArea={<span>Hidden editor</span>}
        bottomPanel={<span>Hidden full bottom</span>}
        secondarySideBar={<span>Max right full</span>}
      />
    );

    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Editor area')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Bottom panel')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Secondary side bar')).toBeInTheDocument();
    expect(screen.getByText('Max right full')).toBeInTheDocument();
    expect(screen.queryAllByRole('separator')).toHaveLength(0);
  });

  it('maximizes the editor area in center mode while keeping the activity bar', () => {
    render(
      <WorkbenchShell
        maximizedPane="editorArea"
        primarySideBar={<span>Hidden left</span>}
        editorArea={<span>Max editor</span>}
        bottomPanel={<span>Hidden bottom</span>}
        secondarySideBar={<span>Hidden right</span>}
      />
    );

    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Bottom panel')).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText('Secondary side bar')
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
    expect(screen.getByText('Max editor')).toBeInTheDocument();
    expect(screen.queryAllByRole('separator')).toHaveLength(0);
  });

  it('maximizes the editor area in full bottom panel mode while keeping the activity bar', () => {
    render(
      <WorkbenchShell
        bottomPanelPosition="full"
        maximizedPane="editorArea"
        primarySideBar={<span>Hidden left</span>}
        editorArea={<span>Max editor full</span>}
        bottomPanel={<span>Hidden full bottom</span>}
        secondarySideBar={<span>Hidden right</span>}
      />
    );

    expect(screen.getByLabelText('Activity bar')).toBeInTheDocument();
    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Bottom panel')).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText('Secondary side bar')
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText('Editor area')).toBeInTheDocument();
    expect(screen.getByText('Max editor full')).toBeInTheDocument();
    expect(screen.queryAllByRole('separator')).toHaveLength(0);
  });

  it('supports bottomPanelPosition="full" with bottom panel spanning below upper regions', () => {
    render(
      <WorkbenchShell
        bottomPanelPosition="full"
        bottomPanel={<span>Full bottom</span>}
      />
    );

    expect(screen.getByLabelText('Bottom panel')).toBeInTheDocument();
    expect(screen.getByText('Full bottom')).toBeInTheDocument();
    expect(screen.getAllByRole('separator')).toHaveLength(3);
  });

  it('maximizes the bottom panel in full mode by hiding upper row and separators', () => {
    render(
      <WorkbenchShell
        bottomPanelPosition="full"
        maximizedPane="bottomPanel"
        primarySideBar={<span>Hidden left</span>}
        editorArea={<span>Hidden editor</span>}
        secondarySideBar={<span>Hidden right</span>}
        bottomPanel={<span>Max full bottom</span>}
      />
    );

    expect(screen.queryByLabelText('Primary side bar')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Editor area')).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText('Secondary side bar')
    ).not.toBeInTheDocument();
    expect(screen.getByText('Max full bottom')).toBeInTheDocument();
    expect(screen.queryAllByRole('separator')).toHaveLength(0);
  });
});

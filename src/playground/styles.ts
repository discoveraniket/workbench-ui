import type { CSSProperties } from 'react';

export const panelColumnStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  height: '100%',
};

export const placeholderLabelStyle: CSSProperties = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--vs-fg-muted)',
  fontSize: 12,
  opacity: 0.65,
  letterSpacing: '0.02em',
};

export const iconTextStyle: CSSProperties = {
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '-0.02em',
  lineHeight: 1,
};

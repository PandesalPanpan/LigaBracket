import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LiveMasthead from '../LiveMasthead';

const t = {
  id: '1',
  name: 'Cup Final',
  slug: 's',
  status: 'in_progress' as const,
  format: 'single' as const,
  seeding: 'random' as const,
  teams: ['A', 'B', 'C', 'D'],
  createdAt: '',
  updatedAt: '2026-05-26T12:00:00Z',
  completedAt: null,
  winner: null,
  matches: [],
};

describe('LiveMasthead', () => {
  it('renders LIVE indicator while in progress', () => {
    render(<LiveMasthead tournament={t} />);
    expect(screen.getByText(/LIVE/i)).toBeInTheDocument();
    expect(screen.getByText(/Cup Final/i)).toBeInTheDocument();
  });
  it('renders FINAL stamp when completed', () => {
    render(
      <LiveMasthead
        tournament={{ ...t, status: 'completed', winner: 'A' }}
      />
    );
    const finalStamp = screen.getByText('FINAL');
    expect(finalStamp).toHaveClass('stamp-badge');
  });
});

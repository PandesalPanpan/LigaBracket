import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LiveBracketCanvas from '../LiveBracketCanvas';
import type { TournamentWithMatches } from '../../../types/tournament';

const t: TournamentWithMatches = {
  id: 't',
  name: 'X',
  slug: 's',
  status: 'in_progress',
  format: 'single',
  seeding: 'random',
  teams: ['A', 'B', 'C', 'D'],
  createdAt: '',
  updatedAt: '',
  completedAt: null,
  winner: null,
  matches: [],
};

describe('LiveBracketCanvas', () => {
  it('renders the bracket region for a tournament', () => {
    render(<LiveBracketCanvas tournament={t} />);
    expect(screen.getByRole('region', { name: /bracket/i })).toBeInTheDocument();
  });
});

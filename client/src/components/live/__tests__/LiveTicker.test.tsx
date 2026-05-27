import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LiveTicker from '../LiveTicker';
import type { TournamentWithMatches } from '../../../types/tournament';

const completed = {
  id:'m1', tournamentId:'t', round:1, matchIndex:0, bracketType:'winners' as const,
  team1:'A', team2:'B', score1:21, score2:18, winner:'A', isBye:false,
  status:'completed' as const, nextMatchId:null, nextMatchSlot:null,
  loserNextMatchId:null, loserNextMatchSlot:null, court:null, scheduledAt:null,
};

describe('LiveTicker', () => {
  it('lists completed matches with their winners', () => {
    const t: TournamentWithMatches = {
      id:'t', name:'X', slug:'s', status:'in_progress', format:'single',
      seeding:'random', teams:[], createdAt:'', updatedAt:'',
      completedAt:null, winner:null, matches: [completed],
    };
    render(<LiveTicker tournament={t} />);
    expect(screen.getAllByText(/A\s+def\.?\s+B/i).length).toBeGreaterThan(0);
  });
});

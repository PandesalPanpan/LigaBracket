import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import NowPlayingStrip from '../NowPlayingStrip';
import type { TournamentWithMatches, Match } from '../../../types/tournament';

const baseMatch = (id: string, p: Partial<Match> = {}): Match => ({
  id, tournamentId:'t', round:1, matchIndex:0, bracketType:'winners',
  team1:'A', team2:'B', score1:null, score2:null, winner:null,
  isBye:false, status:'ready', nextMatchId:null, nextMatchSlot:null,
  loserNextMatchId:null, loserNextMatchSlot:null, court:null, scheduledAt:null, ...p,
});

describe('NowPlayingStrip', () => {
  it('shows ready matches as Now Playing', () => {
    const t: TournamentWithMatches = {
      id:'t', name:'X', slug:'s', status:'in_progress', format:'single',
      seeding:'random', teams:['A','B'], createdAt:'', updatedAt:'',
      completedAt:null, winner:null,
      matches: [baseMatch('m1', { team1:'A', team2:'B' })],
    };
    render(<NowPlayingStrip tournament={t} />);
    expect(screen.getByText(/Now Playing/i)).toBeInTheDocument();
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
  });

  it('renders empty state when nothing is ready', () => {
    const t: TournamentWithMatches = {
      id:'t', name:'X', slug:'s', status:'completed', format:'single',
      seeding:'random', teams:[], createdAt:'', updatedAt:'',
      completedAt:null, winner:'A', matches: [],
    };
    render(<NowPlayingStrip tournament={t} />);
    expect(screen.getByText(/no matches on deck/i)).toBeInTheDocument();
  });

  it('shows court and scheduled time when set', () => {
    const t: TournamentWithMatches = {
      id:'t', name:'X', slug:'s', status:'in_progress', format:'single',
      seeding:'random', teams:['A','B'], createdAt:'', updatedAt:'',
      completedAt:null, winner:null,
      matches: [baseMatch('m1', { team1:'A', team2:'B', court:'Court 2', scheduledAt: '2026-05-26T15:00:00Z' })],
    };
    render(<NowPlayingStrip tournament={t} />);
    expect(screen.getByText(/Court 2/)).toBeInTheDocument();
  });
});

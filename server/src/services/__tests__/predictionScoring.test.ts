import { describe, it, expect } from 'vitest';
import { computeLeaderboard } from '../predictionScoring';
import type { Match, Prediction } from '../../types';

const m = (id: string, team1:string, team2:string, winner:string|null): Match => ({
  id, tournamentId:'t', round:1, matchIndex:0, bracketType:'winners',
  team1, team2, score1:null, score2:null, winner, isBye:false,
  status: winner ? 'completed' : 'ready',
  nextMatchId:null, nextMatchSlot:null,
  loserNextMatchId:null, loserNextMatchSlot:null,
  court:null, scheduledAt:null,
});

describe('computeLeaderboard', () => {
  it('awards 1 point per correctly-predicted completed match, 5 for champion', () => {
    const matches = [m('m1','A','B','A'), m('m2','C','D', null)];
    const preds: Prediction[] = [
      { id:'p1', tournamentId:'t', viewerToken:'v1', displayName:'Pat', picks:{ matchWinners:{ m1:'A', m2:'C' }, champion:'A' }, createdAt:'', updatedAt:'' },
      { id:'p2', tournamentId:'t', viewerToken:'v2', displayName:'Sam', picks:{ matchWinners:{ m1:'B' } }, createdAt:'', updatedAt:'' },
    ];
    const board = computeLeaderboard(matches, preds, 'A');
    const pat = board.find(b => b.displayName === 'Pat')!;
    const sam = board.find(b => b.displayName === 'Sam')!;
    expect(pat.points).toBe(1 + 5);
    expect(sam.points).toBe(0);
  });
});

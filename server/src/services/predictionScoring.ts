import { Match, Prediction } from '../types';

export interface LeaderboardEntry {
  displayName: string;
  viewerToken: string;
  points: number;
  correct: number;
}

export function computeLeaderboard(matches: Match[], predictions: Prediction[], champion: string | null): LeaderboardEntry[] {
  const board = predictions.map((p): LeaderboardEntry => {
    let points = 0;
    let correct = 0;
    for (const match of matches) {
      if (match.status !== 'completed' || !match.winner) continue;
      const guess = p.picks.matchWinners?.[match.id];
      if (guess && guess === match.winner) { points += 1; correct += 1; }
    }
    if (champion && p.picks.champion === champion) points += 5;
    return { displayName: p.displayName, viewerToken: p.viewerToken, points, correct };
  });
  return board.sort((a, b) => b.points - a.points || a.displayName.localeCompare(b.displayName));
}

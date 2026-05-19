import { Match } from '../types/tournament';

export function groupMatchesByRound(matches: Match[]): Match[][] {
  const rounds = new Map<number, Match[]>();
  for (const match of matches) {
    if (!rounds.has(match.round)) {
      rounds.set(match.round, []);
    }
    rounds.get(match.round)!.push(match);
  }
  return Array.from(rounds.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([, roundMatches]) => roundMatches.sort((a, b) => a.matchIndex - b.matchIndex));
}

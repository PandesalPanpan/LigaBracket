import { UpdateScoreInput, TournamentWithMatches, Match } from '../types';
import {
  getMatchById,
  listMatchesByTournament,
  updateMatchScore,
  updateMatchTeams,
  updateMatchBye,
} from '../models/match';
import { getTournamentById, touchTournament, updateTournamentStatus } from '../models/tournament';
import { listPredictions } from '../models/prediction';
import { eventBus } from './eventBus';
import { computeLeaderboard } from './predictionScoring';

function validateScores(input: UpdateScoreInput): void {
  const { score1, score2 } = input;
  if (!Number.isInteger(score1) || !Number.isInteger(score2)) {
    throw new Error('Scores must be integers');
  }
  if (score1 < 0 || score2 < 0) {
    throw new Error('Scores must be non-negative');
  }
  if (score1 === score2) {
    throw new Error('Scores cannot be tied');
  }
}

function advanceTeam(matchId: string | null, slot: number | null, team: string | null): void {
  if (!matchId || !slot || !team) {
    return;
  }
  const nextMatch = getMatchById(matchId);
  if (!nextMatch) {
    return;
  }
  const updatedTeam1 = slot === 1 ? team : nextMatch.team1;
  const updatedTeam2 = slot === 2 ? team : nextMatch.team2;
  const status = updatedTeam1 && updatedTeam2 ? 'ready' : nextMatch.status;

  updateMatchTeams({
    id: matchId,
    team1: updatedTeam1,
    team2: updatedTeam2,
    status,
  });
}

function buildSlotSourceMap(matches: Match[]): Map<string, { sourceId: string; type: 'winner' | 'loser' }> {
  const map = new Map<string, { sourceId: string; type: 'winner' | 'loser' }>();
  for (const match of matches) {
    if (match.nextMatchId && match.nextMatchSlot) {
      map.set(`${match.nextMatchId}:${match.nextMatchSlot}`, { sourceId: match.id, type: 'winner' });
    }
    if (match.loserNextMatchId && match.loserNextMatchSlot) {
      map.set(`${match.loserNextMatchId}:${match.loserNextMatchSlot}`, { sourceId: match.id, type: 'loser' });
    }
  }
  return map;
}

export function applyAutoByes(tournamentId: string): void {
  let changed = true;
  while (changed) {
    changed = false;
    const matches = listMatchesByTournament(tournamentId);
    const matchById = new Map(matches.map((match) => [match.id, match]));
    const slotSourceMap = buildSlotSourceMap(matches);

    for (const match of matches) {
      if (match.status === 'completed') {
        continue;
      }
      const hasTeam1 = !!match.team1;
      const hasTeam2 = !!match.team2;
      if (hasTeam1 === hasTeam2) {
        continue;
      }

      const missingSlot = hasTeam1 ? 2 : 1;
      const slotKey = `${match.id}:${missingSlot}`;
      const source = slotSourceMap.get(slotKey);
      if (!source || source.type !== 'loser') {
        continue;
      }

      const sourceMatch = matchById.get(source.sourceId);
      if (!sourceMatch || sourceMatch.status !== 'completed' || !sourceMatch.isBye) {
        continue;
      }

      const winner = match.team1 ?? match.team2;
      if (!winner) {
        continue;
      }

      updateMatchBye({ id: match.id, winner });
      advanceTeam(match.nextMatchId, match.nextMatchSlot, winner);
      changed = true;
      break;
    }
  }
}

function checkTournamentCompletion(tournamentId: string): void {
  const matches = listMatchesByTournament(tournamentId);
  const finalMatch = matches.find(
    (match) => match.nextMatchId === null && match.bracketType !== 'losers'
  );
  if (!finalMatch || finalMatch.status !== 'completed' || !finalMatch.winner) {
    return;
  }
  updateTournamentStatus({
    id: tournamentId,
    status: 'completed',
    winner: finalMatch.winner,
    completedAt: new Date().toISOString(),
  });
}

function getTournamentWithMatches(tournamentId: string): TournamentWithMatches {
  const tournament = getTournamentById(tournamentId);
  if (!tournament) {
    throw new Error('Tournament not found');
  }
  const matches = listMatchesByTournament(tournamentId);
  return { ...tournament, matches };
}

export function submitScore(matchId: string, input: UpdateScoreInput): TournamentWithMatches {
  const match = getMatchById(matchId);
  if (!match) {
    throw new Error('Match not found');
  }
  if (match.status === 'completed') {
    throw new Error('Match already completed');
  }

  validateScores(input);

  const winner = input.score1 > input.score2 ? match.team1 : match.team2;
  const loser = input.score1 > input.score2 ? match.team2 : match.team1;
  if (!winner) {
    throw new Error('Winner could not be determined');
  }

  updateMatchScore({
    id: match.id,
    score1: input.score1,
    score2: input.score2,
    winner,
  });

  advanceTeam(match.nextMatchId, match.nextMatchSlot, winner);

  if (loser && match.loserNextMatchId) {
    advanceTeam(match.loserNextMatchId, match.loserNextMatchSlot, loser);
  }

  applyAutoByes(match.tournamentId);
  checkTournamentCompletion(match.tournamentId);
  touchTournament(match.tournamentId);

  const updated = getTournamentWithMatches(match.tournamentId);
  eventBus.publish(match.tournamentId, {
    type: 'score',
    tournamentId: match.tournamentId,
    matchId: match.id,
    payload: updated,
  });
  if (updated.status === 'completed' && updated.winner) {
    eventBus.publish(match.tournamentId, {
      type: 'tournament-complete',
      tournamentId: match.tournamentId,
      winner: updated.winner,
    });
  }
  const preds = listPredictions(match.tournamentId);
  const board = computeLeaderboard(updated.matches, preds, updated.winner);
  eventBus.publish(match.tournamentId, {
    type: 'leaderboard',
    tournamentId: match.tournamentId,
    payload: board,
  });
  return updated;
}

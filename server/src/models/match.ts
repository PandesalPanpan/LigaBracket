import db from '../db/connection';
import { Match, MatchStatus, BracketType } from '../types';

interface MatchRow {
  id: string;
  tournament_id: string;
  round: number;
  match_index: number;
  bracket_type: BracketType;
  team1: string | null;
  team2: string | null;
  score1: number | null;
  score2: number | null;
  winner: string | null;
  is_bye: number;
  status: MatchStatus;
  next_match_id: string | null;
  next_match_slot: number | null;
  loser_next_match_id: string | null;
  loser_next_match_slot: number | null;
  court: string | null;
  scheduled_at: string | null;
}

export interface MatchSeed {
  id: string;
  round: number;
  matchIndex: number;
  bracketType: BracketType;
  team1: string | null;
  team2: string | null;
  score1: number | null;
  score2: number | null;
  winner: string | null;
  isBye: boolean;
  status: MatchStatus;
  nextMatchId: string | null;
  nextMatchSlot: number | null;
  loserNextMatchId: string | null;
  loserNextMatchSlot: number | null;
}

function mapMatchRow(row: MatchRow): Match {
  return {
    id: row.id,
    tournamentId: row.tournament_id,
    round: row.round,
    matchIndex: row.match_index,
    bracketType: row.bracket_type,
    team1: row.team1,
    team2: row.team2,
    score1: row.score1,
    score2: row.score2,
    winner: row.winner,
    isBye: row.is_bye === 1,
    status: row.status,
    nextMatchId: row.next_match_id,
    nextMatchSlot: row.next_match_slot,
    loserNextMatchId: row.loser_next_match_id,
    loserNextMatchSlot: row.loser_next_match_slot,
    court: row.court,
    scheduledAt: row.scheduled_at,
  };
}

export function insertMatches(tournamentId: string, matches: MatchSeed[]): void {
  const insertStmt = db.prepare(
    `INSERT INTO matches (
      id, tournament_id, round, match_index, bracket_type,
      team1, team2, score1, score2, winner, is_bye, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  const linkStmt = db.prepare(
    `UPDATE matches
     SET next_match_id = ?, next_match_slot = ?, loser_next_match_id = ?, loser_next_match_slot = ?
     WHERE id = ?`
  );

  const insertMany = db.transaction((items: MatchSeed[]) => {
    for (const match of items) {
      insertStmt.run(
        match.id,
        tournamentId,
        match.round,
        match.matchIndex,
        match.bracketType,
        match.team1,
        match.team2,
        match.score1,
        match.score2,
        match.winner,
        match.isBye ? 1 : 0,
        match.status
      );
    }

    for (const match of items) {
      linkStmt.run(
        match.nextMatchId,
        match.nextMatchSlot,
        match.loserNextMatchId,
        match.loserNextMatchSlot,
        match.id
      );
    }
  });

  insertMany(matches);
}

export function listMatchesByTournament(tournamentId: string): Match[] {
  const rows = db
    .prepare('SELECT * FROM matches WHERE tournament_id = ? ORDER BY bracket_type, round, match_index')
    .all(tournamentId) as MatchRow[];
  return rows.map(mapMatchRow);
}

export function getMatchById(id: string): Match | null {
  const row = db.prepare('SELECT * FROM matches WHERE id = ?').get(id) as MatchRow | undefined;
  return row ? mapMatchRow(row) : null;
}

export function updateMatchScore(params: {
  id: string;
  score1: number;
  score2: number;
  winner: string;
}): void {
  db.prepare('UPDATE matches SET score1 = ?, score2 = ?, winner = ?, status = ? WHERE id = ?').run(
    params.score1,
    params.score2,
    params.winner,
    'completed',
    params.id
  );
}

export function updateMatchTeams(params: {
  id: string;
  team1: string | null;
  team2: string | null;
  status: MatchStatus;
}): void {
  db.prepare('UPDATE matches SET team1 = ?, team2 = ?, status = ? WHERE id = ?').run(
    params.team1,
    params.team2,
    params.status,
    params.id
  );
}

export function updateMatchBye(params: { id: string; winner: string }): void {
  db.prepare('UPDATE matches SET winner = ?, status = ?, is_bye = 1 WHERE id = ?').run(
    params.winner,
    'completed',
    params.id
  );
}

export function updateMatchStatus(params: { id: string; status: MatchStatus }): void {
  db.prepare('UPDATE matches SET status = ? WHERE id = ?').run(params.status, params.id);
}

export function updateMatchSchedule(params: { id: string; court: string | null; scheduledAt: string | null }): void {
  db.prepare('UPDATE matches SET court = ?, scheduled_at = ? WHERE id = ?')
    .run(params.court, params.scheduledAt, params.id);
}

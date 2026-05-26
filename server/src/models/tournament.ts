import db from '../db/connection';
import { Tournament, TournamentStatus, TournamentFormat, SeedingMode } from '../types';

interface TournamentRow {
  id: string;
  name: string;
  format: TournamentFormat;
  status: TournamentStatus;
  teams: string;
  seeding: SeedingMode;
  slug: string | null;
  edit_token: string | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
  winner: string | null;
}

function mapTournamentRow(row: TournamentRow): Tournament {
  return {
    id: row.id,
    name: row.name,
    format: row.format,
    status: row.status,
    teams: JSON.parse(row.teams),
    seeding: row.seeding,
    slug: row.slug ?? '',
    editToken: row.edit_token ?? '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    completedAt: row.completed_at,
    winner: row.winner,
  };
}

export function listTournaments(): Tournament[] {
  const rows = db.prepare('SELECT * FROM tournaments ORDER BY created_at DESC').all() as TournamentRow[];
  return rows.map(mapTournamentRow);
}

export function getTournamentById(id: string): Tournament | null {
  const row = db.prepare('SELECT * FROM tournaments WHERE id = ?').get(id) as TournamentRow | undefined;
  return row ? mapTournamentRow(row) : null;
}

export function getTournamentBySlug(slug: string): Tournament | null {
  const row = db.prepare('SELECT * FROM tournaments WHERE slug = ?').get(slug) as TournamentRow | undefined;
  return row ? mapTournamentRow(row) : null;
}

export function createTournament(params: {
  id: string;
  name: string;
  format: TournamentFormat;
  status: TournamentStatus;
  teams: string[];
  seeding: SeedingMode;
  slug: string;
  editToken: string;
}): Tournament {
  db.prepare(
    'INSERT INTO tournaments (id, name, format, status, teams, seeding, slug, edit_token) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(params.id, params.name, params.format, params.status, JSON.stringify(params.teams), params.seeding, params.slug, params.editToken);

  const tournament = getTournamentById(params.id);
  if (!tournament) {
    throw new Error('Failed to create tournament');
  }
  return tournament;
}

export function deleteTournament(id: string): void {
  db.prepare('DELETE FROM tournaments WHERE id = ?').run(id);
}

export function updateTournamentStatus(params: {
  id: string;
  status?: TournamentStatus;
  winner?: string | null;
  completedAt?: string | null;
}): void {
  const current = getTournamentById(params.id);
  if (!current) {
    return;
  }
  const status = params.status ?? current.status;
  const winner = params.winner ?? current.winner;
  const completedAt = params.completedAt ?? current.completedAt;
  db.prepare(
    'UPDATE tournaments SET status = ?, winner = ?, completed_at = ?, updated_at = datetime(\'now\') WHERE id = ?'
  ).run(status, winner, completedAt, params.id);
}

export function touchTournament(id: string): void {
  db.prepare('UPDATE tournaments SET updated_at = datetime(\'now\') WHERE id = ?').run(id);
}

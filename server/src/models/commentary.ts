import db from '../db/connection';
import { CommentaryEntry } from '../types';

interface CommentaryRow {
  id: string; tournament_id: string; author: string | null; body: string; created_at: string;
}

function map(r: CommentaryRow): CommentaryEntry {
  return { id: r.id, tournamentId: r.tournament_id, author: r.author, body: r.body, createdAt: r.created_at };
}

export function addCommentary(input: { id: string; tournamentId: string; author?: string | null; body: string }): CommentaryEntry {
  db.prepare('INSERT INTO commentary (id, tournament_id, author, body) VALUES (?, ?, ?, ?)')
    .run(input.id, input.tournamentId, input.author ?? null, input.body);
  const row = db.prepare('SELECT * FROM commentary WHERE id = ?').get(input.id) as CommentaryRow;
  return map(row);
}

export function listCommentary(tournamentId: string): CommentaryEntry[] {
  const rows = db.prepare('SELECT * FROM commentary WHERE tournament_id = ? ORDER BY created_at DESC, id DESC').all(tournamentId) as CommentaryRow[];
  return rows.map(map);
}

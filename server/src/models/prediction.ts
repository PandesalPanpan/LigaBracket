import db from '../db/connection';
import { randomUUID } from 'crypto';
import { Prediction, PredictionPicks } from '../types';

interface Row {
  id: string; tournament_id: string; viewer_token: string; display_name: string;
  picks: string; created_at: string; updated_at: string;
}

function map(r: Row): Prediction {
  return {
    id: r.id, tournamentId: r.tournament_id, viewerToken: r.viewer_token,
    displayName: r.display_name, picks: JSON.parse(r.picks),
    createdAt: r.created_at, updatedAt: r.updated_at,
  };
}

export function upsertPrediction(input: { tournamentId: string; viewerToken: string; displayName: string; picks: PredictionPicks }): Prediction {
  const existing = db.prepare('SELECT id FROM predictions WHERE tournament_id = ? AND viewer_token = ?')
    .get(input.tournamentId, input.viewerToken) as { id: string } | undefined;
  if (existing) {
    db.prepare(`UPDATE predictions SET display_name = ?, picks = ?, updated_at = datetime('now') WHERE id = ?`)
      .run(input.displayName, JSON.stringify(input.picks), existing.id);
  } else {
    db.prepare('INSERT INTO predictions (id, tournament_id, viewer_token, display_name, picks) VALUES (?, ?, ?, ?, ?)')
      .run(randomUUID(), input.tournamentId, input.viewerToken, input.displayName, JSON.stringify(input.picks));
  }
  const row = db.prepare('SELECT * FROM predictions WHERE tournament_id = ? AND viewer_token = ?')
    .get(input.tournamentId, input.viewerToken) as Row;
  return map(row);
}

export function listPredictions(tournamentId: string): Prediction[] {
  const rows = db.prepare('SELECT * FROM predictions WHERE tournament_id = ?').all(tournamentId) as Row[];
  return rows.map(map);
}

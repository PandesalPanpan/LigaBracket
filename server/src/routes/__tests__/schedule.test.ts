import { describe, it, expect, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { freshDb } from '../../test/setup';
import { createTournament } from '../../models/tournament';
import { insertMatches, listMatchesByTournament } from '../../models/match';
import { generateSingleElimination } from '../../services/bracketService';
import matchRoutes from '../matches';

function app() {
  const a = express();
  a.use(express.json());
  a.use('/api/matches', matchRoutes);
  return a;
}

describe('PATCH /api/matches/:id/schedule', () => {
  beforeEach(() => {
    freshDb();
    createTournament({
      id: 't',
      name: 'X',
      format: 'single',
      status: 'in_progress',
      teams: ['A', 'B', 'C', 'D'],
      seeding: 'random',
      slug: 'sl',
      editToken: 'tk',
    });
    insertMatches('t', generateSingleElimination(['A', 'B', 'C', 'D'], 'random'));
  });

  it('requires edit token', async () => {
    const m = listMatchesByTournament('t')[0];
    const res = await request(app())
      .patch(`/api/matches/${m.id}/schedule`)
      .send({ court: 'Court 1', scheduledAt: null });
    expect(res.status).toBe(403);
  });

  it('updates court when authorized', async () => {
    const m = listMatchesByTournament('t')[0];
    const res = await request(app())
      .patch(`/api/matches/${m.id}/schedule`)
      .set('X-Edit-Token', 'tk')
      .send({ court: 'Court 1', scheduledAt: '2026-05-26T15:00:00Z' });
    expect(res.status).toBe(200);
    expect(res.body.court).toBe('Court 1');
  });
});

import { describe, it, expect, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { freshDb } from '../../test/setup';
import tournamentRoutes from '../tournaments';
import matchRoutes from '../matches';
import { listMatchesByTournament } from '../../models/match';

function app() {
  const a = express();
  a.use(express.json());
  a.use('/api/tournaments', tournamentRoutes);
  a.use('/api/matches', matchRoutes);
  return a;
}

describe('match score authorization', () => {
  beforeEach(() => freshDb());

  async function makeTournament() {
    const res = await request(app())
      .post('/api/tournaments')
      .send({ name: 'T', format: 'single', seeding: 'random', teams: ['A','B','C','D'] });
    return res.body;
  }

  it('rejects writes without edit token', async () => {
    const t = await makeTournament();
    const m = listMatchesByTournament(t.id).find(x => x.status === 'ready');
    const res = await request(app())
      .patch(`/api/matches/${m!.id}/score`)
      .send({ score1: 21, score2: 18 });
    expect(res.status).toBe(403);
  });

  it('accepts writes with correct edit token', async () => {
    const t = await makeTournament();
    const m = listMatchesByTournament(t.id).find(x => x.status === 'ready');
    const res = await request(app())
      .patch(`/api/matches/${m!.id}/score`)
      .set('X-Edit-Token', t.editToken)
      .send({ score1: 21, score2: 18 });
    expect(res.status).toBe(200);
  });
});

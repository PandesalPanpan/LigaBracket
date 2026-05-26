import { describe, it, expect, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { freshDb } from '../../test/setup';
import { createTournament } from '../../models/tournament';
import commentaryRoutes from '../commentary';

function app() {
  const a = express();
  a.use(express.json());
  a.use('/api/commentary', commentaryRoutes);
  return a;
}

describe('commentary routes', () => {
  beforeEach(() => {
    freshDb();
    createTournament({
      id: 't1',
      name: 'X',
      format: 'single',
      status: 'in_progress',
      teams: ['A', 'B', 'C', 'D'],
      seeding: 'random',
      slug: 'pub-slug',
      editToken: 'tok-xyz',
    });
  });

  it('GET /:slug returns empty list initially', async () => {
    const res = await request(app()).get('/api/commentary/pub-slug');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('POST /:slug requires edit token, then returns entry', async () => {
    const noTok = await request(app()).post('/api/commentary/pub-slug').send({ body: 'Final on Court 2' });
    expect(noTok.status).toBe(403);

    const ok = await request(app())
      .post('/api/commentary/pub-slug')
      .set('X-Edit-Token', 'tok-xyz')
      .send({ body: 'Final on Court 2', author: 'Desk' });
    expect(ok.status).toBe(201);
    expect(ok.body.body).toBe('Final on Court 2');

    const list = await request(app()).get('/api/commentary/pub-slug');
    expect(list.body).toHaveLength(1);
  });
});

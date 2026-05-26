import { describe, it, expect, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { freshDb } from '../../test/setup';
import tournamentRoutes from '../tournaments';

function app() {
  const a = express();
  a.use(express.json());
  a.use('/api/tournaments', tournamentRoutes);
  return a;
}

describe('POST /api/tournaments', () => {
  beforeEach(() => freshDb());

  it('returns slug and editToken on creation', async () => {
    const res = await request(app())
      .post('/api/tournaments')
      .send({ name: 'Spring Open', format: 'single', seeding: 'random', teams: ['A','B','C','D'] });
    expect(res.status).toBe(201);
    expect(res.body.slug).toMatch(/^[A-Za-z0-9_-]{10}$/);
    expect(res.body.editToken).toMatch(/^[A-Za-z0-9_-]{32}$/);
  });

  it('GET /by-slug/:slug returns tournament without edit_token leak', async () => {
    const created = await request(app())
      .post('/api/tournaments')
      .send({ name: 'X', format: 'single', seeding: 'random', teams: ['A','B','C','D'] });
    const res = await request(app()).get(`/api/tournaments/by-slug/${created.body.slug}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(created.body.id);
    expect(res.body.editToken).toBeUndefined();
  });
});

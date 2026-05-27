import { describe, it, expect, beforeEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { freshDb } from '../../test/setup';
import { createTournament } from '../../models/tournament';
import predictionsRoutes from '../predictions';

function app() { const a = express(); a.use(express.json()); a.use('/api/predictions', predictionsRoutes); return a; }

describe('predictions', () => {
  beforeEach(() => {
    freshDb();
    createTournament({ id:'t', name:'X', format:'single', status:'pending', teams:['A','B','C','D'], seeding:'random', slug:'pub', editToken:'tk' });
  });

  it('POST anonymously creates a prediction', async () => {
    const res = await request(app()).post('/api/predictions/pub').send({
      viewerToken:'visitor-1', displayName:'Pat', picks:{ champion:'A' },
    });
    expect(res.status).toBe(201);
    expect(res.body.displayName).toBe('Pat');
  });

  it('GET leaderboard returns ranked entries', async () => {
    await request(app()).post('/api/predictions/pub').send({ viewerToken:'v1', displayName:'Pat', picks:{ champion:'A' } });
    const lb = await request(app()).get('/api/predictions/pub/leaderboard');
    expect(lb.status).toBe(200);
    expect(Array.isArray(lb.body)).toBe(true);
  });
});

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import express from 'express';
import http from 'http';
import { freshDb } from '../../test/setup';
import { createTournament } from '../../models/tournament';
import { eventBus } from '../../services/eventBus';
import eventsRoutes from '../events';

describe('GET /api/events/:slug', () => {
  let server: http.Server;
  let port: number;

  beforeEach(async () => {
    freshDb();
    const app = express();
    app.use('/api/events', eventsRoutes);
    server = http.createServer(app);
    await new Promise<void>(r => server.listen(0, r));
    port = (server.address() as any).port;
  });
  afterEach(() => new Promise<void>(r => server.close(() => r())));

  it('streams a score event to the connected client', async () => {
    createTournament({
      id: 't1', name: 'X', format: 'single', status: 'in_progress',
      teams: ['A','B','C','D'], seeding: 'random', slug: 'live-slug-1', editToken: 'tok',
    });

    const chunks: string[] = [];
    const reqDone = new Promise<void>((resolve) => {
      const req = http.get(`http://localhost:${port}/api/events/live-slug-1`, (res) => {
        res.setEncoding('utf8');
        res.on('data', (c) => {
          chunks.push(c);
          if (chunks.join('').includes('"type":"score"')) {
            req.destroy();
            resolve();
          }
        });
      });
    });

    setTimeout(() => {
      eventBus.publish('t1', { type: 'score', tournamentId: 't1', matchId: 'm', payload: { x: 1 } } as any);
    }, 50);

    await reqDone;
    expect(chunks.join('')).toContain('"type":"score"');
  });

  it('returns 404 for unknown slug', async () => {
    const res = await new Promise<number>((resolve) => {
      http.get(`http://localhost:${port}/api/events/does-not-exist`, (r) => resolve(r.statusCode!));
    });
    expect(res).toBe(404);
  });
});

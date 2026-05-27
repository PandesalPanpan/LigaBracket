import { describe, it, expect, beforeEach } from 'vitest';
import { freshDb } from '../../test/setup';
import { createTournament } from '../tournament';
import { upsertPrediction, listPredictions } from '../prediction';

describe('prediction model', () => {
  beforeEach(() => {
    freshDb();
    createTournament({ id:'t', name:'X', format:'single', status:'in_progress', teams:['A','B','C','D'], seeding:'random', slug:'s', editToken:'tk' });
  });

  it('upserts by (tournament, viewerToken) and lists', () => {
    upsertPrediction({ tournamentId:'t', viewerToken:'v1', displayName:'Pat', picks:{ champion:'A' } });
    upsertPrediction({ tournamentId:'t', viewerToken:'v1', displayName:'Pat', picks:{ champion:'B' } });
    upsertPrediction({ tournamentId:'t', viewerToken:'v2', displayName:'Sam', picks:{ champion:'C' } });
    const list = listPredictions('t');
    expect(list).toHaveLength(2);
    const v1 = list.find(p => p.viewerToken === 'v1');
    expect(v1?.picks.champion).toBe('B');
  });
});

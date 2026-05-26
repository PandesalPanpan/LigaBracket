import { describe, it, expect, beforeEach } from 'vitest';
import { freshDb } from '../../test/setup';
import { createTournament } from '../../models/tournament';
import { insertMatches, listMatchesByTournament } from '../../models/match';
import { generateSingleElimination } from '../bracketService';
import { submitScore } from '../advancementService';
import { eventBus, BusEvent } from '../eventBus';

describe('submitScore publishes events', () => {
  beforeEach(() => freshDb());

  it('emits a score event after a write', () => {
    createTournament({ id: 't1', name:'X', format:'single', status:'in_progress', teams:['A','B','C','D'], seeding:'random', slug:'s', editToken:'tk' });
    const matches = generateSingleElimination(['A','B','C','D'], 'random');
    insertMatches('t1', matches);

    const seen: BusEvent[] = [];
    eventBus.subscribe('t1', (e) => seen.push(e));

    const ready = listMatchesByTournament('t1').find(m => m.status === 'ready')!;
    submitScore(ready.id, { score1: 21, score2: 10 });

    expect(seen.some(e => e.type === 'score')).toBe(true);
  });
});

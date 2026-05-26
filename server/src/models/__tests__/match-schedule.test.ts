import { describe, it, expect, beforeEach } from 'vitest';
import { freshDb } from '../../test/setup';
import { createTournament } from '../tournament';
import { insertMatches, listMatchesByTournament, updateMatchSchedule } from '../match';
import { generateSingleElimination } from '../../services/bracketService';

describe('match schedule fields', () => {
  beforeEach(() => freshDb());

  it('persists court and scheduledAt', () => {
    createTournament({ id:'t', name:'X', format:'single', status:'in_progress', teams:['A','B','C','D'], seeding:'random', slug:'sl', editToken:'tk' });
    insertMatches('t', generateSingleElimination(['A','B','C','D'], 'random'));
    const m = listMatchesByTournament('t')[0];
    updateMatchSchedule({ id: m.id, court: 'Court 2', scheduledAt: '2026-05-26T15:00:00Z' });
    const updated = listMatchesByTournament('t').find(x => x.id === m.id)!;
    expect(updated.court).toBe('Court 2');
    expect(updated.scheduledAt).toBe('2026-05-26T15:00:00Z');
  });
});

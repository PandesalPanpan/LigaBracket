import { describe, it, expect, beforeEach } from 'vitest';
import { freshDb } from '../../test/setup';
import { createTournament, getTournamentBySlug, getTournamentById } from '../tournament';

describe('tournament model', () => {
  beforeEach(() => {
    freshDb();
  });

  it('persists slug and edit_token, looks up by slug', () => {
    const t = createTournament({
      id: 'tourney-1',
      name: 'Test',
      format: 'single',
      status: 'in_progress',
      teams: ['a','b','c','d'],
      seeding: 'random',
      slug: 'abc123XYZ_',
      editToken: 't'.repeat(32),
    });
    expect(t.slug).toBe('abc123XYZ_');
    expect(t.editToken).toBe('t'.repeat(32));
    const fetched = getTournamentBySlug('abc123XYZ_');
    expect(fetched?.id).toBe('tourney-1');
    expect(getTournamentById('tourney-1')?.slug).toBe('abc123XYZ_');
  });
});

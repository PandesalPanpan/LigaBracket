import { describe, it, expect } from 'vitest';
import { freshDb } from '../setup';

describe('test setup', () => {
  it('returns an isolated DB per call with schema applied', () => {
    const db = freshDb();
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all() as Array<{name: string}>;
    expect(tables.map(t => t.name)).toContain('tournaments');
    expect(tables.map(t => t.name)).toContain('matches');
  });
});

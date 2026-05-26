import { describe, it, expect } from 'vitest';
import Database from 'better-sqlite3';
import { runMigrations } from '../migrations';

describe('runMigrations', () => {
  it('applies pending migrations and records them as applied', () => {
    const db = new Database(':memory:');
    runMigrations(db);
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all() as Array<{name:string}>;
    expect(tables.map(t => t.name)).toContain('tournaments');
    expect(tables.map(t => t.name)).toContain('schema_migrations');
    const applied = db.prepare('SELECT name FROM schema_migrations ORDER BY name').all() as Array<{name:string}>;
    expect(applied.map(a => a.name)).toContain('001_initial.sql');
  });

  it('is idempotent', () => {
    const db = new Database(':memory:');
    runMigrations(db);
    expect(() => runMigrations(db)).not.toThrow();
  });

  it('adds slug and edit_token columns to tournaments', () => {
    const db = new Database(':memory:');
    runMigrations(db);
    const cols = db.prepare("PRAGMA table_info(tournaments)").all() as Array<{name:string}>;
    const names = cols.map(c => c.name);
    expect(names).toContain('slug');
    expect(names).toContain('edit_token');
  });
});

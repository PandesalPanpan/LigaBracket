import { describe, it, expect } from 'vitest';
import Database from 'better-sqlite3';
import { runMigrations, backfillPublicIdentifiers } from '../migrations';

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

describe('backfillPublicIdentifiers', () => {
  it('assigns slug and edit_token to existing rows with NULL values', () => {
    const db = new Database(':memory:');
    runMigrations(db);
    db.prepare(`INSERT INTO tournaments (id, name, format, status, teams, seeding) VALUES (?, ?, ?, ?, ?, ?)`)
      .run('legacy-1', 'Old', 'single', 'completed', '["A","B"]', 'random');
    // Migration 002 left slug/edit_token NULL because INSERT above didn't provide them.
    backfillPublicIdentifiers(db);
    const row = db.prepare('SELECT slug, edit_token FROM tournaments WHERE id = ?').get('legacy-1') as any;
    expect(row.slug).toMatch(/^[A-Za-z0-9_-]{10}$/);
    expect(row.edit_token).toMatch(/^[A-Za-z0-9_-]{32}$/);
  });

  it('is idempotent and does not overwrite existing values', () => {
    const db = new Database(':memory:');
    runMigrations(db);
    db.prepare(`INSERT INTO tournaments (id, name, format, status, teams, seeding, slug, edit_token) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run('t1', 'X', 'single', 'in_progress', '["A","B"]', 'random', 'preset-slu', 'a'.repeat(32));
    backfillPublicIdentifiers(db);
    const row = db.prepare('SELECT slug, edit_token FROM tournaments WHERE id = ?').get('t1') as any;
    expect(row.slug).toBe('preset-slu');
    expect(row.edit_token).toBe('a'.repeat(32));
  });
});

import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';
import { getDb } from './connection';
import { newSlug, newEditToken } from '../lib/ids';

export function runMigrations(db?: Database.Database): void {
  const target = db ?? getDb();
  target.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
    name TEXT PRIMARY KEY,
    applied_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);

  const dir = path.join(__dirname, 'migrations');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.sql')).sort();
  const applied = new Set(
    (target.prepare('SELECT name FROM schema_migrations').all() as Array<{name:string}>).map(r => r.name)
  );

  for (const file of files) {
    if (applied.has(file)) continue;
    const sql = fs.readFileSync(path.join(dir, file), 'utf-8');
    const tx = target.transaction(() => {
      target.exec(sql);
      target.prepare('INSERT INTO schema_migrations (name) VALUES (?)').run(file);
    });
    tx();
  }
}

export function backfillPublicIdentifiers(db?: Database.Database): void {
  const target = db ?? getDb();
  const rows = target.prepare('SELECT id FROM tournaments WHERE slug IS NULL OR edit_token IS NULL').all() as Array<{id:string}>;
  const upd = target.prepare('UPDATE tournaments SET slug = COALESCE(slug, ?), edit_token = COALESCE(edit_token, ?) WHERE id = ?');
  for (const r of rows) upd.run(newSlug(), newEditToken(), r.id);
}

export function initDb(): void {
  runMigrations();
  backfillPublicIdentifiers();
}

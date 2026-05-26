import Database from 'better-sqlite3';
import { setDbForTesting } from '../db/connection';
import { runMigrations } from '../db/migrations';

export function freshDb(): Database.Database {
  const db = new Database(':memory:');
  db.pragma('foreign_keys = ON');
  runMigrations(db);
  setDbForTesting(db);
  return db;
}

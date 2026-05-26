import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { setDbForTesting } from '../db/connection';

export function freshDb(): Database.Database {
  const db = new Database(':memory:');
  db.pragma('foreign_keys = ON');
  const schema = fs.readFileSync(path.join(__dirname, '../db/schema.sql'), 'utf-8');
  db.exec(schema);
  setDbForTesting(db);
  return db;
}

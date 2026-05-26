import Database from 'better-sqlite3';
import path from 'path';

let dbInstance: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!dbInstance) {
    const dbPath = process.env.DB_PATH || path.join(__dirname, '../../data/ligabracket.db');
    dbInstance = new Database(dbPath);
    dbInstance.pragma('journal_mode = WAL');
    dbInstance.pragma('foreign_keys = ON');
  }
  return dbInstance;
}

export function setDbForTesting(db: Database.Database): void {
  dbInstance = db;
}

// Backwards-compatible default export — proxies to getDb()
const db = new Proxy({} as Database.Database, {
  get: (_t, prop) => Reflect.get(getDb() as object, prop),
});
export default db;

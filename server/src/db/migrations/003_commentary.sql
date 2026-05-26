CREATE TABLE IF NOT EXISTS commentary (
  id TEXT PRIMARY KEY,
  tournament_id TEXT NOT NULL,
  author TEXT,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_commentary_tournament ON commentary(tournament_id, created_at DESC);

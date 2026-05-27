CREATE TABLE IF NOT EXISTS predictions (
  id TEXT PRIMARY KEY,
  tournament_id TEXT NOT NULL,
  viewer_token TEXT NOT NULL,
  display_name TEXT NOT NULL,
  picks TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
  UNIQUE (tournament_id, viewer_token)
);
CREATE INDEX IF NOT EXISTS idx_predictions_tournament ON predictions(tournament_id);

CREATE TABLE IF NOT EXISTS tournaments (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    format TEXT NOT NULL CHECK(format IN ('single', 'double')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'in_progress', 'completed')),
    teams TEXT NOT NULL,
    seeding TEXT NOT NULL DEFAULT 'random' CHECK(seeding IN ('random', 'manual')),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    completed_at TEXT,
    winner TEXT
);

CREATE TABLE IF NOT EXISTS matches (
    id TEXT PRIMARY KEY,
    tournament_id TEXT NOT NULL,
    round INTEGER NOT NULL,
    match_index INTEGER NOT NULL,
    bracket_type TEXT NOT NULL DEFAULT 'winners' CHECK(bracket_type IN ('winners', 'losers', 'grand_final')),
    team1 TEXT,
    team2 TEXT,
    score1 INTEGER,
    score2 INTEGER,
    winner TEXT,
    is_bye INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'ready', 'completed')),
    next_match_id TEXT,
    next_match_slot INTEGER,
    loser_next_match_id TEXT,
    loser_next_match_slot INTEGER,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
    FOREIGN KEY (next_match_id) REFERENCES matches(id),
    FOREIGN KEY (loser_next_match_id) REFERENCES matches(id)
);

CREATE INDEX IF NOT EXISTS idx_matches_tournament ON matches(tournament_id);
CREATE INDEX IF NOT EXISTS idx_matches_bracket ON matches(tournament_id, bracket_type, round);

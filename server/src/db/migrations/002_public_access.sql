ALTER TABLE tournaments ADD COLUMN slug TEXT;
ALTER TABLE tournaments ADD COLUMN edit_token TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_tournaments_slug ON tournaments(slug);
CREATE UNIQUE INDEX IF NOT EXISTS idx_tournaments_edit_token ON tournaments(edit_token);

CREATE TABLE IF NOT EXISTS rs_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  seats INTEGER NOT NULL,
  mailboxes INTEGER NOT NULL,
  credits INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_rs_presets_owner_time ON rs_presets(owner_user_id, created_at DESC);

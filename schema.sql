CREATE TABLE IF NOT EXISTS scores (
  user_id TEXT NOT NULL,
  username TEXT NOT NULL,
  day TEXT NOT NULL,
  time_ms INTEGER NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, day)
);
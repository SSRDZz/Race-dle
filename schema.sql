CREATE TABLE IF NOT EXISTS users (
  user_id  TEXT PRIMARY KEY,
  username TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS tracks (
  track_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  track_name TEXT NOT NULL DEFAULT ''
);

CREATE TRIGGER IF NOT EXISTS tracks_default_name
AFTER INSERT ON tracks
WHEN NEW.track_name = ''
BEGIN
  UPDATE tracks SET track_name = 'track' || NEW.track_id
  WHERE track_id = NEW.track_id;
END;

CREATE TABLE IF NOT EXISTS records (
  record_id  INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    TEXT    NOT NULL,
  track_id   INTEGER NOT NULL,
  day        TEXT    NOT NULL,
  time_ms    INTEGER NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id)  REFERENCES users(user_id),
  FOREIGN KEY (track_id) REFERENCES tracks(track_id),
  UNIQUE (user_id, track_id, day),
  CHECK (time_ms > 0)
);

CREATE INDEX IF NOT EXISTS idx_records_leaderboard
  ON records (track_id, day, time_ms);
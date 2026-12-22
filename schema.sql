CREATE TABLE IF NOT EXISTS members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  display_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'member',
  crown_rank INTEGER,
  status TEXT NOT NULL DEFAULT 'active',
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS picks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  items_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Top 3 member teratas (mahkota). Bukan akun login; admin bisa ubah / hapus.
INSERT OR IGNORE INTO members (username, display_name, password_hash, role, crown_rank, status, note)
VALUES
  ('top-bos-kevin', 'Bos Kevin', 'LOCKED', 'member', 1, 'active', 'Top Member #1'),
  ('top-bos-dito', 'Bos Dito', 'LOCKED', 'member', 2, 'active', 'Top Member #2'),
  ('top-bos-riko', 'Bos Riko', 'LOCKED', 'member', 3, 'active', 'Top Member #3');

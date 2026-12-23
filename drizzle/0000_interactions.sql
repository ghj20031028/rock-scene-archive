CREATE TABLE IF NOT EXISTS person_likes (
  person_id TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (person_id, visitor_id)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS person_comments (
  id TEXT PRIMARY KEY NOT NULL,
  person_id TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  nickname TEXT NOT NULL CHECK(length(nickname) BETWEEN 1 AND 24),
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 500),
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS person_comments_person_time ON person_comments(person_id,created_at DESC);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS person_comments_visitor_time ON person_comments(visitor_id,created_at);


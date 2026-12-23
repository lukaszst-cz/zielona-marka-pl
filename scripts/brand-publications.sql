CREATE TABLE IF NOT EXISTS brand_blog_publications (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  evidence_url TEXT NOT NULL,
  published_at TEXT NOT NULL
);

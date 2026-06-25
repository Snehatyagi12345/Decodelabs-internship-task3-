// ═══════════════════════════════════════════════════════════
//  Database Connection & Schema — The Blueprint
//  DecodeLabs Project 3 · Batch 2026
//
//  Engine: SQLite (via better-sqlite3)
//  Chosen for zero-config setup — perfect for learning schema
//  design and CRUD without needing a separate DB server.
// ═══════════════════════════════════════════════════════════

const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'decodelabs.db');
const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');   // Better concurrency
db.pragma('foreign_keys = ON');    // Enforce referential integrity

// ─────────────────────────────────────────────
//  SCHEMA — Relational Geometry
//
//  authors  (1) ───< (Many)  books
//  Each author can write many books.
//  Each book belongs to exactly one author.
//  This is a classic One-to-Many relationship.
// ─────────────────────────────────────────────

db.exec(`
  CREATE TABLE IF NOT EXISTS authors (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    email       TEXT NOT NULL UNIQUE,
    bio         TEXT,
    created_at  TEXT DEFAULT (datetime('now'))
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS books (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT NOT NULL,
    genre       TEXT NOT NULL CHECK(genre IN ('fiction','non-fiction','tech','biography','poetry')),
    price       REAL NOT NULL CHECK(price >= 0),
    stock       INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0),
    author_id   INTEGER NOT NULL,
    created_at  TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE
  );
`);

// Helpful indexes for frequent lookups
db.exec(`CREATE INDEX IF NOT EXISTS idx_books_author   ON books(author_id);`);
db.exec(`CREATE INDEX IF NOT EXISTS idx_books_genre    ON books(genre);`);
db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS idx_authors_email ON authors(email);`);

console.log('✅ Database schema ready at', DB_PATH);

module.exports = db;

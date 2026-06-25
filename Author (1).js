// ─────────────────────────────────────────────
//  Author Model — Parameterized Queries Only
//  Never string-concatenate user input into SQL.
//  DecodeLabs Project 3 · Batch 2026
// ─────────────────────────────────────────────

const db = require('../config/database');

const Author = {
  findAll() {
    return db.prepare(`SELECT * FROM authors ORDER BY created_at DESC`).all();
  },

  findById(id) {
    return db.prepare(`SELECT * FROM authors WHERE id = ?`).get(id);
  },

  findByEmail(email) {
    return db.prepare(`SELECT * FROM authors WHERE email = ?`).get(email);
  },

  // Author + all their books (One-to-Many join)
  findByIdWithBooks(id) {
    const author = this.findById(id);
    if (!author) return null;
    const books = db.prepare(`SELECT * FROM books WHERE author_id = ?`).all(id);
    return { ...author, books };
  },

  create({ name, email, bio }) {
    const result = db.prepare(`
      INSERT INTO authors (name, email, bio) VALUES (?, ?, ?)
    `).run(name, email, bio || null);
    return this.findById(result.lastInsertRowid);
  },

  update(id, { name, email, bio }) {
    const existing = this.findById(id);
    if (!existing) return null;
    db.prepare(`
      UPDATE authors SET name = ?, email = ?, bio = ? WHERE id = ?
    `).run(name, email, bio || null, id);
    return this.findById(id);
  },

  remove(id) {
    const result = db.prepare(`DELETE FROM authors WHERE id = ?`).run(id);
    return result.changes > 0; // true if a row was deleted
  }
};

module.exports = Author;

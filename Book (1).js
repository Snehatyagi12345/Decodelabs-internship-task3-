// ─────────────────────────────────────────────
//  Book Model — Parameterized Queries Only
//  DecodeLabs Project 3 · Batch 2026
// ─────────────────────────────────────────────

const db = require('../config/database');

const Book = {
  // Supports optional filters: genre, maxPrice, authorId
  findAll({ genre, maxPrice, authorId } = {}) {
    let query = `
      SELECT books.*, authors.name AS author_name
      FROM books
      JOIN authors ON books.author_id = authors.id
      WHERE 1=1
    `;
    const params = [];

    if (genre) {
      query += ` AND books.genre = ?`;
      params.push(genre);
    }
    if (maxPrice) {
      query += ` AND books.price <= ?`;
      params.push(maxPrice);
    }
    if (authorId) {
      query += ` AND books.author_id = ?`;
      params.push(authorId);
    }

    query += ` ORDER BY books.created_at DESC`;
    return db.prepare(query).all(...params);
  },

  findById(id) {
    return db.prepare(`
      SELECT books.*, authors.name AS author_name
      FROM books
      JOIN authors ON books.author_id = authors.id
      WHERE books.id = ?
    `).get(id);
  },

  create({ title, genre, price, stock, author_id }) {
    const result = db.prepare(`
      INSERT INTO books (title, genre, price, stock, author_id)
      VALUES (?, ?, ?, ?, ?)
    `).run(title, genre, price, stock ?? 0, author_id);
    return this.findById(result.lastInsertRowid);
  },

  update(id, { title, genre, price, stock, author_id }) {
    const existing = this.findById(id);
    if (!existing) return null;
    db.prepare(`
      UPDATE books
      SET title = ?, genre = ?, price = ?, stock = ?, author_id = ?
      WHERE id = ?
    `).run(title, genre, price, stock ?? 0, author_id, id);
    return this.findById(id);
  },

  remove(id) {
    const result = db.prepare(`DELETE FROM books WHERE id = ?`).run(id);
    return result.changes > 0;
  },

  authorExists(authorId) {
    const row = db.prepare(`SELECT id FROM authors WHERE id = ?`).get(authorId);
    return !!row;
  }
};

module.exports = Book;

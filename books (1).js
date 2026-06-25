// ─────────────────────────────────────────────
//  /api/books  — Full CRUD Routes
//  DecodeLabs Project 3 · Batch 2026
// ─────────────────────────────────────────────

const express = require('express');
const router  = express.Router();
const Book    = require('../models/Book');
const { validateBook, validateId } = require('../middleware/validate');

// GET /api/books?genre=tech&maxPrice=1500&authorId=1
router.get('/', (req, res) => {
  const { genre, maxPrice, authorId } = req.query;
  const books = Book.findAll({
    genre,
    maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
    authorId: authorId ? parseInt(authorId, 10) : undefined
  });
  res.status(200).json({ success: true, count: books.length, data: books });
});

// GET /api/books/:id
router.get('/:id', validateId, (req, res) => {
  const book = Book.findById(req.params.id);
  if (!book) {
    return res.status(404).json({ success: false, message: `Book with id ${req.params.id} not found.` });
  }
  res.status(200).json({ success: true, data: book });
});

// POST /api/books — checks the foreign key (author_id) exists before insert
router.post('/', validateBook, (req, res) => {
  const { title, genre, price, stock, author_id } = req.body;

  if (!Book.authorExists(author_id)) {
    return res.status(400).json({ success: false, message: `No author found with id ${author_id}. Create the author first.` });
  }

  const newBook = Book.create({ title, genre, price, stock, author_id });
  res.status(201).json({ success: true, message: "Book created successfully.", data: newBook });
});

// PUT /api/books/:id
router.put('/:id', validateId, validateBook, (req, res) => {
  const { title, genre, price, stock, author_id } = req.body;

  if (!Book.authorExists(author_id)) {
    return res.status(400).json({ success: false, message: `No author found with id ${author_id}.` });
  }

  const updated = Book.update(req.params.id, { title, genre, price, stock, author_id });
  if (!updated) {
    return res.status(404).json({ success: false, message: `Book with id ${req.params.id} not found.` });
  }
  res.status(200).json({ success: true, message: "Book updated successfully.", data: updated });
});

// DELETE /api/books/:id
router.delete('/:id', validateId, (req, res) => {
  const deleted = Book.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: `Book with id ${req.params.id} not found.` });
  }
  res.status(204).send();
});

module.exports = router;

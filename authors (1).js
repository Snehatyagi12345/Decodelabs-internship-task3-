// ─────────────────────────────────────────────
//  /api/authors  — Full CRUD Routes
//  DecodeLabs Project 3 · Batch 2026
// ─────────────────────────────────────────────

const express = require('express');
const router  = express.Router();
const Author  = require('../models/Author');
const { validateAuthor, validateId } = require('../middleware/validate');

// GET /api/authors
router.get('/', (req, res) => {
  const authors = Author.findAll();
  res.status(200).json({ success: true, count: authors.length, data: authors });
});

// GET /api/authors/:id  — includes related books (1:Many join)
router.get('/:id', validateId, (req, res) => {
  const author = Author.findByIdWithBooks(req.params.id);
  if (!author) {
    return res.status(404).json({ success: false, message: `Author with id ${req.params.id} not found.` });
  }
  res.status(200).json({ success: true, data: author });
});

// POST /api/authors
router.post('/', validateAuthor, (req, res) => {
  const { name, email, bio } = req.body;

  const existing = Author.findByEmail(email);
  if (existing) {
    return res.status(409).json({ success: false, message: `An author with email '${email}' already exists.` });
  }

  const newAuthor = Author.create({ name, email, bio });
  res.status(201).json({ success: true, message: "Author created successfully.", data: newAuthor });
});

// PUT /api/authors/:id
router.put('/:id', validateId, validateAuthor, (req, res) => {
  const { name, email, bio } = req.body;

  const existing = Author.findByEmail(email);
  if (existing && existing.id !== req.params.id) {
    return res.status(409).json({ success: false, message: `Email '${email}' is already in use by another author.` });
  }

  const updated = Author.update(req.params.id, { name, email, bio });
  if (!updated) {
    return res.status(404).json({ success: false, message: `Author with id ${req.params.id} not found.` });
  }
  res.status(200).json({ success: true, message: "Author updated successfully.", data: updated });
});

// DELETE /api/authors/:id  — cascades to their books (ON DELETE CASCADE)
router.delete('/:id', validateId, (req, res) => {
  const deleted = Author.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: `Author with id ${req.params.id} not found.` });
  }
  res.status(204).send();
});

module.exports = router;

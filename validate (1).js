// ─────────────────────────────────────────────
//  Validation Middleware — Shield Before the Vault
//  "The database must never trust application logic blindly."
//  DecodeLabs Project 3 · Batch 2026
// ─────────────────────────────────────────────

const validateAuthor = (req, res, next) => {
  const { name, email, bio } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push("'name' is required and must be at least 2 characters.");
  }
  if (!email || typeof email !== 'string') {
    errors.push("'email' is required.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("'email' must be a valid email address.");
  }
  if (bio && typeof bio !== 'string') {
    errors.push("'bio' must be a string.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: "Validation failed.", errors });
  }

  req.body.name  = name.trim();
  req.body.email = email.trim().toLowerCase();
  next();
};

const ALLOWED_GENRES = ['fiction', 'non-fiction', 'tech', 'biography', 'poetry'];

const validateBook = (req, res, next) => {
  const { title, genre, price, stock, author_id } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || title.trim().length < 2) {
    errors.push("'title' is required and must be at least 2 characters.");
  }
  if (!genre || !ALLOWED_GENRES.includes(genre)) {
    errors.push(`'genre' must be one of: ${ALLOWED_GENRES.join(', ')}.`);
  }
  if (price === undefined || price === null || typeof price !== 'number' || price < 0) {
    errors.push("'price' is required and must be a non-negative number.");
  }
  if (stock !== undefined && (typeof stock !== 'number' || stock < 0)) {
    errors.push("'stock' must be a non-negative integer.");
  }
  if (!author_id || typeof author_id !== 'number') {
    errors.push("'author_id' is required and must be a number.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: "Validation failed.", errors });
  }

  req.body.title = title.trim();
  next();
};

const validateId = (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id) || id < 1) {
    return res.status(400).json({ success: false, message: "Invalid ID. Must be a positive integer." });
  }
  req.params.id = id;
  next();
};

module.exports = { validateAuthor, validateBook, validateId, ALLOWED_GENRES };

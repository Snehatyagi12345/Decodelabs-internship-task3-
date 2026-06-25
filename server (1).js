// ═══════════════════════════════════════════════════════════
//  DecodeLabs · Full Stack Development · Project 3
//  Database Integration — "The Architecture of State Persistence"
//  Batch: 2026 | Powered by DecodeLabs
// ═══════════════════════════════════════════════════════════

const express = require('express');
const cors    = require('cors');
const logger  = require('./middleware/logger');

require('./config/database'); // Ensures schema is created on boot

const authorsRouter = require('./routes/authors');
const booksRouter    = require('./routes/books');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// ── Health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: "📚 DecodeLabs Database API is running!",
    project: "Project 3 — Database Integration",
    batch:   "2026",
    database: "SQLite (better-sqlite3)",
    endpoints: {
      health:  "GET  /",
      apiInfo: "GET  /api",
      authors: "/api/authors → GET, POST",
      authorById: "/api/authors/:id → GET (+books), PUT, DELETE",
      books:   "/api/books → GET, POST",
      bookById: "/api/books/:id → GET, PUT, DELETE"
    }
  });
});

// ── API Info
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    name: "DecodeLabs Database-Integrated API",
    description: "Project 3 — Schema design, CRUD, parameterized queries, referential integrity.",
    version: "1.0.0",
    schema: {
      authors: "id (PK), name, email (UNIQUE), bio, created_at",
      books:   "id (PK), title, genre (CHECK), price (CHECK), stock (CHECK), author_id (FK → authors.id, ON DELETE CASCADE), created_at"
    },
    relationship: "One Author → Many Books (1:Many)",
    security: "All queries use parameterized statements — zero string concatenation of user input.",
    resources: [
      { resource: "Authors", base: "/api/authors", methods: ["GET","POST","PUT","DELETE"] },
      { resource: "Books",   base: "/api/books",   methods: ["GET","POST","PUT","DELETE"], filters: ["?genre=", "?maxPrice=", "?authorId="] }
    ]
  });
});

app.use('/api/authors', authorsRouter);
app.use('/api/books',   booksRouter);

// ── 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.method} ${req.originalUrl}' not found.`,
    hint: "Visit GET / to see all available endpoints."
  });
});

// ── Global error handler
app.use((err, req, res, next) => {
  console.error('\x1b[31m[ERROR]\x1b[0m', err.message);
  res.status(500).json({
    success: false,
    message: "Internal Server Error.",
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log('\x1b[32m');
  console.log('╔══════════════════════════════════════════════╗');
  console.log('║   DecodeLabs · Project 3 · Batch 2026        ║');
  console.log('║   Database Integration 📚                     ║');
  console.log(`║   Server running → http://localhost:${PORT}     ║`);
  console.log('╚══════════════════════════════════════════════╝');
  console.log('\x1b[0m');
  console.log('Tip: run "npm run seed" to populate sample data.\n');
});

module.exports = app;

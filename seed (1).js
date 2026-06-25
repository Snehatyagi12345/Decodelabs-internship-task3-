// ─────────────────────────────────────────────
//  Seed Script — Sample Data for Testing
//  Run with: npm run seed
// ─────────────────────────────────────────────

const db = require('./database');

const insertAuthor = db.prepare(`
  INSERT INTO authors (name, email, bio) VALUES (?, ?, ?)
`);

const insertBook = db.prepare(`
  INSERT INTO books (title, genre, price, stock, author_id) VALUES (?, ?, ?, ?, ?)
`);

const seed = db.transaction(() => {
  // Clear existing data
  db.exec('DELETE FROM books');
  db.exec('DELETE FROM authors');
  db.exec(`DELETE FROM sqlite_sequence WHERE name IN ('books','authors')`);

  const a1 = insertAuthor.run('Robert C. Martin', 'unclebob@example.com', 'Software engineer, author of Clean Code.');
  const a2 = insertAuthor.run('Martina Plantijn', 'martina@example.com', 'Backend architecture specialist.');
  const a3 = insertAuthor.run('Ada Lovelace', 'ada@example.com', 'Pioneer of computer programming.');

  insertBook.run('Clean Code',                'tech',       1499, 25, a1.lastInsertRowid);
  insertBook.run('The Clean Coder',           'tech',       1299, 18, a1.lastInsertRowid);
  insertBook.run('Architecting for Scale',    'tech',       1799, 12, a2.lastInsertRowid);
  insertBook.run('Designing Data-Intensive Apps', 'tech',   1999, 8,  a2.lastInsertRowid);
  insertBook.run('Notes on the Analytical Engine', 'non-fiction', 899, 5, a3.lastInsertRowid);

  console.log('🌱 Seed complete: 3 authors, 5 books inserted.');
});

seed();

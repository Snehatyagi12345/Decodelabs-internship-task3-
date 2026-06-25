# DecodeLabs — Project 3: Database Integration 📚

> **Mastering the Architecture of State Persistence**
> DecodeLabs Industrial Training · Batch 2026

A RESTful API with **real database integration** — schema design, full CRUD operations, foreign key relationships, and SQL injection protection via parameterized queries.

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/project3-database.git
cd project3-database

# 2. Install dependencies
npm install

# 3. Create the database schema + load sample data
npm run seed

# 4. Start the server
npm start          # Production
npm run dev        # Development (auto-restart)

# Server runs at → http://localhost:3000
```

> **Note:** This project was built and syntax-validated in a sandboxed environment without internet access, so `npm install` could not be executed there. All files have been checked with `node --check` and contain no syntax errors. Running `npm install` on your own machine (with internet access) will work normally — `better-sqlite3` is a stable, widely-used package.

---

## 📁 Project Structure

```
project3-database/
│
├── server.js               # Entry point
├── package.json
├── .gitignore
├── README.md
│
├── config/
│   ├── database.js         # DB connection + schema (CREATE TABLE)
│   └── seed.js              # Sample data loader
│
├── models/
│   ├── Author.js            # Author queries (parameterized)
│   └── Book.js               # Book queries (parameterized + JOIN)
│
├── middleware/
│   ├── validate.js          # Input validation (the Shield)
│   └── logger.js              # Request logger
│
└── routes/
    ├── authors.js            # /api/authors CRUD
    └── books.js               # /api/books CRUD
```

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| Node.js | Runtime |
| Express.js | Web framework |
| **better-sqlite3** | Embedded SQL database (file-based, zero server setup) |
| CORS | Cross-origin support |

**Why SQLite?** It's a real relational (SQL) database — not an in-memory mock — but requires no separate server, no Docker, no cloud account. The entire database lives in one file (`decodelabs.db`), making it perfect for learning schema design and CRUD before moving to PostgreSQL or MySQL in production.

---

## 🗄️ Database Schema (The Blueprint)

### `authors` table

| Column | Type | Constraint |
|---|---|---|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| name | TEXT | NOT NULL |
| email | TEXT | NOT NULL, **UNIQUE** |
| bio | TEXT | nullable |
| created_at | TEXT | default timestamp |

### `books` table

| Column | Type | Constraint |
|---|---|---|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| title | TEXT | NOT NULL |
| genre | TEXT | **CHECK** — must be one of: fiction, non-fiction, tech, biography, poetry |
| price | REAL | **CHECK** price >= 0 |
| stock | INTEGER | **CHECK** stock >= 0, default 0 |
| author_id | INTEGER | **FOREIGN KEY** → authors.id, `ON DELETE CASCADE` |
| created_at | TEXT | default timestamp |

### Relationship

```
authors (1) ────────< (Many) books

One author can write many books.
Each book belongs to exactly one author.
Deleting an author cascades and deletes their books.
```

This mirrors the **One-to-Many** pattern (e.g., Customer → Orders) covered in the training material.

---

## 🛡️ Security — Parameterized Queries Only

Every single query in this project uses `?` placeholders — **never** raw string concatenation of user input. This is the #1 defense against SQL Injection.

```js
// ✅ SAFE — what this project does
db.prepare(`SELECT * FROM authors WHERE email = ?`).get(email);

// ❌ VULNERABLE — never written in this codebase
db.prepare(`SELECT * FROM authors WHERE email = '${email}'`).get();
```

If `email` were `' OR 1=1 --`, the unsafe version would return every row in the table. The parameterized version treats it as harmless literal data — exactly as the training material's "Vulnerable vs Secure" comparison illustrates.

---

## 📡 API Endpoints

### Authors

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/authors` | Get all authors |
| GET | `/api/authors/:id` | Get one author **with their books** (JOIN) |
| POST | `/api/authors` | Create a new author |
| PUT | `/api/authors/:id` | Update an author |
| DELETE | `/api/authors/:id` | Delete an author (cascades to their books) |

### Books

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/books` | Get all books (joined with author name) |
| GET | `/api/books?genre=tech` | Filter by genre |
| GET | `/api/books?maxPrice=1500` | Filter by max price |
| GET | `/api/books?authorId=1` | Filter by author |
| GET | `/api/books/:id` | Get one book |
| POST | `/api/books` | Create a new book (validates author_id exists) |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

---

## 🧪 Usage Examples

**Create an author**
```http
POST /api/authors
Content-Type: application/json

{
  "name": "Robert C. Martin",
  "email": "unclebob@example.com",
  "bio": "Software engineer, author of Clean Code."
}
```

**Create a book linked to that author**
```http
POST /api/books
Content-Type: application/json

{
  "title": "Clean Code",
  "genre": "tech",
  "price": 1499,
  "stock": 25,
  "author_id": 1
}
```

**Get an author with all their books**
```http
GET /api/authors/1
```
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Robert C. Martin",
    "email": "unclebob@example.com",
    "books": [
      { "id": 1, "title": "Clean Code", "genre": "tech", "price": 1499, "stock": 25 }
    ]
  }
}
```

---

## 📊 HTTP Status Codes Used

| Code | Meaning |
|---|---|
| 200 | OK — successful GET/PUT |
| 201 | Created — successful POST |
| 204 | No Content — successful DELETE |
| 400 | Bad Request — validation failed, or invalid foreign key |
| 404 | Not Found — resource doesn't exist |
| 409 | Conflict — duplicate email |
| 500 | Internal Server Error |

---

## 📋 DecodeLabs Qualification Checklist

- [x] Database schema designed (`authors`, `books`)
- [x] Backend connected to a real database (SQLite)
- [x] Full CRUD operations on both resources
- [x] Primary Keys and Foreign Keys implemented
- [x] One-to-Many relationship modeled correctly
- [x] `ON DELETE CASCADE` referential integrity rule applied
- [x] `UNIQUE`, `NOT NULL`, and `CHECK` constraints enforced at schema level
- [x] 100% parameterized queries — zero SQL injection risk
- [x] Proper HTTP status codes returned
- [x] Input validation middleware (Syntactic + Semantic)
- [ ] Verified for quality by mentor ⬅️ *pending review*

---

## 📤 Deploy to GitHub

```bash
git init
git add .
git commit -m "feat: DecodeLabs Project 3 - Database Integration"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/project3-database.git
git push -u origin main
```

> The `.gitignore` already excludes `node_modules/` and the generated `.db` file, so your repo stays clean. Anyone who clones it just runs `npm install && npm run seed && npm start`.

---

## 🏢 Program Info

**DecodeLabs Industrial Training**
📞 +91 89330 06408 | ✉️ decodelabs.tech@gmail.com
🌐 [www.decodelabs.tech](https://www.decodelabs.tech) | 📍 Greater Lucknow, India

---

*"Databases must never trust application logic blindly. Data integrity must be enforced strictly at the schema level." — DecodeLabs*

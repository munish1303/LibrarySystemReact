const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // change if needed
  password: 'munish',  // ← replace with your actual MySQL root passwordssword
  database: 'library'
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err.message);
    process.exit(1);
  }
  console.log('Connected to MySQL database.');
});

// GET all books
app.get('/books', (req, res) => {
  db.query('SELECT * FROM books ORDER BY id ASC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET single book by id
app.get('/books/:id', (req, res) => {
  db.query('SELECT * FROM books WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Book not found' });
    res.json(results[0]);
  });
});

// POST add new book
app.post('/books', (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year)
    return res.status(400).json({ error: 'All fields are required' });
  db.query(
    'INSERT INTO books (title, author, year) VALUES (?, ?, ?)',
    [title, author, year],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: result.insertId, title, author, year });
    }
  );
});

// PUT update book
app.put('/books/:id', (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year)
    return res.status(400).json({ error: 'All fields are required' });
  db.query(
    'UPDATE books SET title = ?, author = ?, year = ? WHERE id = ?',
    [title, author, year, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) return res.status(404).json({ error: 'Book not found' });
      res.json({ message: 'Book updated successfully' });
    }
  );
});

// DELETE book
app.delete('/books/:id', (req, res) => {
  db.query('DELETE FROM books WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Book not found' });
    res.json({ message: 'Book deleted successfully' });
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

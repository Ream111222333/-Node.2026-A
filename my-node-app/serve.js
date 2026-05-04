// Simple Node.js application using Express and MySQL
import express from 'express';
import db from './db.js';

// Create Express app

const app = express();
app.use(express.json());

// Basic routes

app.get('/', (req, res) => {
  res.send('welcome node class A 2026!');
});

app.get('about', (req, res) => {
  res.send('This is a simple Node.js application using Express and MySQL.');
});

/* =========================
   GET all users
========================= */
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* =========================
   GET user by ID

// Note: In a real application, you should validate the ID and handle potential SQL injection risks.
========================= */
app.get('/users/:id', (req, res) => {
  const id = req.params.id;

  db.query('SELECT * FROM users WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(result[0]);
  });
});

/* =========================
   CREATE user
========================= */
app.post('/users', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Name is required' });
  }

  db.query(
    'INSERT INTO users (name) VALUES (?)',
    [name],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({
        id: result.insertId,
        name
      });
    }
  );
});

/* =========================
   UPDATE user
========================= */
app.put('/users/:id', (req, res) => {
  const id = req.params.id;
  const { name } = req.body;

  db.query(
    'UPDATE users SET name = ? WHERE id = ?',
    [name, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ id, name });
    }
  );
});

/* =========================
   DELETE user
========================= */
app.delete('/users/:id', (req, res) => {
  const id = req.params.id;

  db.query(
    'DELETE FROM users WHERE id = ?',
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ message: 'User deleted' });
    }
  );
});

/* =========================
   START SERVER

// Note: in here we use an environment variable for the port, which is a common practice in production environments. If the PORT variable is not set, it defaults to 3000.
========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
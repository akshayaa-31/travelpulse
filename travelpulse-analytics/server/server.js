const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// GET users
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// ADD user
app.post('/users', (req, res) => {
  const { id, name } = req.body;

  db.query(
    'INSERT INTO users (id, name) VALUES (?, ?)',
    [id, name],
    (err, result) => {
      if (err) return res.send(err);
      res.send('User added ✅');
    }
  );
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000 🚀');
});
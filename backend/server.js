const express = require('express');
const cors = require('cors');
const { pool } = require('./db');
require('dotenv').config({ path: __dirname + '/.env' });
const app = express();
app.use(cors());
app.use(express.json());

// Initialise DB
(async () => {
  const initSql = require('fs').readFileSync(__dirname + '/init-db.sql', 'utf8');
  await pool.query(initSql);
})();

// CRUD endpoints
app.get('/api/users', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM users ORDER BY id');
  res.json(rows);
});
app.post('/api/users', async (req, res) => {
  const { name, email } = req.body;
  try {
    const { rows } = await pool.query('INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *', [name, email]);
    res.status(201).json(rows[0]);
  } catch (e) { res.status(400).json({ error: e.message }); }
});
app.put('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  try {
    const { rows } = await pool.query('UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *', [name, email, id]);
    res.json(rows[0]);
  } catch (e) { res.status(400).json({ error: e.message }); }
});
app.delete('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM users WHERE id = $1', [id]);
  res.status(204).end();
});
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend listening on port ${port}`));


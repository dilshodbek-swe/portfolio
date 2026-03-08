import pool from '../db/pool.js';

export async function listBlogs(req, res) {
  const result = await pool.query('SELECT * FROM blogs ORDER BY date DESC, time DESC');
  res.json(result.rows);
}

export async function getBlogById(req, res) {
  const result = await pool.query('SELECT * FROM blogs WHERE id = $1', [req.params.id]);
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Blog not found' });
  }
  res.json(result.rows[0]);
}

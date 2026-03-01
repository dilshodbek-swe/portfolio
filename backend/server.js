import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config();    

const { Pool } = pkg;
const app = express();
const PORT = process.env.PORT || 3000;


// Comma-separated list of allowed origins, e.g. "https://dilshod-swe.vercel.app,http://localhost:5173".
// Unset = allow all (same as the previous behaviour, since cors() ignored the string argument).
const allowedOrigins = process.env.CORS_ORIGIN?.split(',').map((o) => o.trim());
app.use(cors({ origin: allowedOrigins ?? '*' }));
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, 
  ssl: { rejectUnauthorized: false } 
});

app.get('/blogs', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM blogs ORDER BY date DESC, time DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
});

app.get('/blogs/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM blogs WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch blog' });
  }
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Server is alive " });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
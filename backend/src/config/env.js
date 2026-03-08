import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 3000,
  databaseUrl: process.env.DATABASE_URL,
  // Comma-separated list of allowed origins,
  // e.g. "https://dilshod-swe.vercel.app,http://localhost:5173". Unset = allow all.
  corsOrigins: process.env.CORS_ORIGIN?.split(',').map((o) => o.trim()).filter(Boolean),
};

if (!env.databaseUrl) {
  console.warn('[config] DATABASE_URL is not set – database queries will fail.');
}

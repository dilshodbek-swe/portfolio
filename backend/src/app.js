import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import blogsRouter from './routes/blogs.routes.js';
import healthRouter from './routes/health.routes.js';
import { errorHandler, notFound } from './middlewares/errorHandler.js';

const app = express();

app.use(cors({ origin: env.corsOrigins?.length ? env.corsOrigins : '*' }));
app.use(express.json());

app.use('/health', healthRouter);
app.use('/blogs', blogsRouter);

app.use(notFound);
app.use(errorHandler);

export default app;

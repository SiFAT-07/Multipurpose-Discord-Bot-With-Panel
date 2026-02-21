import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { connectDb } from './config/db.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { authRoutes } from './routes/authRoutes.js';
import { routineRoutes } from './routes/routineRoutes.js';
import { noticeRoutes } from './routes/noticeRoutes.js';
import { announcementRoutes } from './routes/announcementRoutes.js';
import { serverRoutes } from './routes/serverRoutes.js';
import { logRoutes } from './routes/logRoutes.js';
import { uploadRoutes } from './routes/uploadRoutes.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(morgan('combined'));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));

app.use('/uploads', express.static(path.resolve('uploads')));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/routines', routineRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/servers', serverRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/uploads', uploadRoutes);

app.use(errorHandler);

const start = async () => {
  await connectDb();
  app.listen(Number(env.API_PORT), () => {
    console.log(`API listening on ${env.API_PORT}`);
  });
};

start().catch((error) => {
  console.error('Failed to start API', error);
  process.exit(1);
});

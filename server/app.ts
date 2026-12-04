import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { createHcmSpaceRouter } from './hcmSpaceRouter.js';
import { createVoiceStudioProxyRouter } from './voiceStudioRouter.js';
import { createCommunitySyncRouter } from './communitySyncRouter.js';
import { ensureRemoteDbReady, isVercelServerless, persistRemoteDb } from './db/remoteDb.js';

const app = express();

// Vercel Serverless: filesystem is ephemeral, so restore the SQLite snapshot
// before handling requests and upload it back after mutations.
if (isVercelServerless()) {
  let dbReady: Promise<void> | null = null;
  app.use((req, res, next) => {
    dbReady ??= ensureRemoteDbReady();
    dbReady.then(() => next(), next);
  });
  app.use((req, res, next) => {
    if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
      return next();
    }
    res.on('finish', () => persistRemoteDb());
    next();
  });
}

app.use(cors());
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(self), geolocation=(self)');
  next();
});
app.use(express.json({ limit: '25mb' }));

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Không Gian Văn Hóa Hồ Chí Minh API',
    database: 'data/hcm_space.db',
    timestamp: new Date().toISOString(),
  });
});

// Mount HCM Cultural Space API
app.use('/api/hcm-space', createHcmSpaceRouter());

// Mount CIT Voice Studio Proxy (VieNeu-TTS & Kokoro)
app.use('/api/voice-studio', createVoiceStudioProxyRouter());

// Mount Centralized Community Sync & Admin CSV Export API
app.use('/api/community', createCommunitySyncRouter());

// Serve public assets
app.use(express.static(path.resolve('public')));

export default app;

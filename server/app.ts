import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { createHcmSpaceRouter } from './hcmSpaceRouter.js';
import { createVoiceStudioProxyRouter } from './voiceStudioRouter.js';
import { createCommunitySyncRouter } from './communitySyncRouter.js';
import { createHcmAiHubRouter } from './hcmAiHubRouter.js';
import { createRedAddressChallengeRouter } from './redAddressChallengeRouter.js';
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

// Chống clickjacking, XSS, MIME sniff: helmet thay cho các header tự viết
app.use(
  helmet({
    contentSecurityPolicy: false, // trang React và bản đồ/3D nhúng nhiều tài nguyên ngoài; bật CSP riêng sau khi rà
    crossOriginEmbedderPolicy: false,
  })
);

// Giới hạn request: 300 lần/phút/IP cho toàn API
app.use(
  '/api',
  rateLimit({
    windowMs: 60_000,
    limit: 300,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Quá nhiều request. Vui lòng thử lại sau.' },
  })
);

// Login: 5 lần/phút/IP để chặn dò mật khẩu
const loginLimiter = rateLimit({
  windowMs: 60_000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Bạn đã thử đăng nhập quá nhiều lần. Thử lại sau 1 phút.' },
});
app.use('/api/hcm-space/auth/login', loginLimiter);

// CORS: mặc định mở (môi trường dev), thu hẹp qua biến CORS_ORIGINS (danh sách cách nhau bằng dấu phẩy)
const corsOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);
app.use(cors(corsOrigins.length ? { origin: corsOrigins, credentials: true } : {}));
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
app.use('/api/ai-hub', createHcmAiHubRouter());
app.use('/api/red-passport', createRedAddressChallengeRouter());

// Serve public assets
app.use(express.static(path.resolve('public')));

export default app;

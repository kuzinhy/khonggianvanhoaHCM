import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';

export type CheckinMethod = 'GPS' | 'QR_CODE' | 'DEMO_ONLINE';

export interface RedAddressCompletionRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail?: string;
  userUnit: string;
  siteId: string;
  siteName: string;
  checkinMethod: CheckinMethod;
  distanceMeters?: number;
  rating: number; // 1..5
  review: string;
  quizScore: number;
  quizTotal: number;
  photoDataUrl?: string;
  completedAt: string;
}

const DATA_FILE = path.resolve(process.cwd(), 'data', 'red-address-passport.json');
let memoryRecords: RedAddressCompletionRecord[] | null = null;

function loadRecords(): RedAddressCompletionRecord[] {
  if (memoryRecords) return memoryRecords;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryRecords = parsed;
        return memoryRecords;
      }
    }
  } catch {
    // Fallback to in-memory seed below
  }
  // Seed 2 initial realistic community check-ins so site ratings & leaderboard look alive on first visit
  memoryRecords = [
    {
      id: 'seed-passport-01',
      userId: 'seed-citizen-1',
      userName: 'Nguyễn Minh Quân',
      userUnit: 'Đoàn Thanh niên Phường Thủ Dầu Một',
      siteId: 'site-chuahoikhanh',
      siteName: 'Chùa Hội Khánh — Nơi Cụ Nguyễn Sinh Sắc Hoạt Động Yêu Nước',
      checkinMethod: 'QR_CODE',
      rating: 5,
      review: 'Không gian trang nghiêm, bảng mã QR thuyết minh về Cụ Phó bảng Nguyễn Sinh Sắc rất dễ hiểu và xúc động.',
      quizScore: 3,
      quizTotal: 3,
      completedAt: '2026-12-05T08:30:00.000Z',
    },
    {
      id: 'seed-passport-02',
      userId: 'seed-citizen-2',
      userName: 'Trần Thị Thu Hà',
      userUnit: 'Chi bộ Khu phố 1, Phường Thủ Dầu Một',
      siteId: 'site-nhotruyenthong',
      siteName: 'Nhà Truyền Thống Thủ Dầu Một',
      checkinMethod: 'GPS',
      distanceMeters: 42,
      rating: 5,
      review: 'Tư liệu lịch sử Đảng bộ Đất Thủ phong phú, phù hợp tổ chức sinh hoạt chuyên đề về nguồn cho Chi bộ.',
      quizScore: 3,
      quizTotal: 3,
      completedAt: '2026-12-06T09:15:00.000Z',
    },
  ];
  return memoryRecords;
}

function saveRecords(list: RedAddressCompletionRecord[]): void {
  memoryRecords = list;
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf-8');
  } catch {
    // Vercel serverless read-only filesystem: keep safely in warm memory
  }
}

function buildSummary(userId?: string) {
  const all = loadRecords();
  const cleanUserId = String(userId || '').trim();

  const userCompletions = cleanUserId
    ? all.filter((r) => r.userId === cleanUserId)
    : [];

  // Aggregate per-site stats
  const siteStatsMap: Record<
    string,
    { checkins: number; ratingSum: number; avgRating: number; reviewCount: number }
  > = {};
  for (const r of all) {
    if (!siteStatsMap[r.siteId]) {
      siteStatsMap[r.siteId] = { checkins: 0, ratingSum: 0, avgRating: 0, reviewCount: 0 };
    }
    const st = siteStatsMap[r.siteId];
    st.checkins += 1;
    st.ratingSum += r.rating;
    st.avgRating = Number((st.ratingSum / st.checkins).toFixed(1));
    if (r.review && r.review.trim().length > 0) st.reviewCount += 1;
  }

  // Leaderboard by userId
  const userAgg = new Map<
    string,
    { userId: string; userName: string; userUnit: string; completedCount: number; totalQuizScore: number; lastAt: string }
  >();
  for (const r of all) {
    const prev = userAgg.get(r.userId);
    if (!prev) {
      userAgg.set(r.userId, {
        userId: r.userId,
        userName: r.userName,
        userUnit: r.userUnit,
        completedCount: 1,
        totalQuizScore: r.quizScore,
        lastAt: r.completedAt,
      });
    } else {
      prev.completedCount += 1;
      prev.totalQuizScore += r.quizScore;
      if (r.completedAt > prev.lastAt) prev.lastAt = r.completedAt;
    }
  }

  const leaderboard = Array.from(userAgg.values())
    .sort((a, b) => b.completedCount - a.completedCount || b.totalQuizScore - a.totalQuizScore)
    .slice(0, 12);

  const recentReviews = [...all]
    .sort((a, b) => (b.completedAt > a.completedAt ? 1 : -1))
    .slice(0, 15)
    .map(({ photoDataUrl: _omit, ...rest }) => rest);

  return {
    totalCheckins: all.length,
    totalParticipants: userAgg.size,
    userCompletions,
    siteStats: siteStatsMap,
    leaderboard,
    recentReviews,
  };
}

export function createRedAddressChallengeRouter(): Router {
  const router = Router();

  const submitLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 40,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, error: 'Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút.' },
  });

  router.get('/summary', (req, res) => {
    const userId = String(req.query.userId || '').trim();
    return res.json({
      success: true,
      data: buildSummary(userId),
    });
  });

  router.post('/complete', submitLimiter, (req, res) => {
    try {
      const {
        userId,
        userName,
        userEmail,
        userUnit,
        siteId,
        siteName,
        checkinMethod,
        distanceMeters,
        rating,
        review,
        quizScore,
        quizTotal,
        photoDataUrl,
      } = req.body || {};

      const cleanUserId = String(userId || '').trim();
      const cleanUserName = String(userName || '').trim().slice(0, 120);
      const cleanSiteId = String(siteId || '').trim().slice(0, 80);
      const cleanSiteName = String(siteName || '').trim().slice(0, 180);
      const numRating = Math.min(5, Math.max(1, Math.round(Number(rating || 5))));
      const numScore = Math.max(0, Math.round(Number(quizScore || 0)));
      const numTotal = Math.max(1, Math.round(Number(quizTotal || 3)));

      if (!cleanUserId || !cleanUserName || !cleanSiteId || !cleanSiteName) {
        return res.status(400).json({
          success: false,
          error: 'Vui lòng đăng nhập và chọn địa chỉ đỏ hợp lệ trước khi hoàn thành thử thách.',
        });
      }

      if (numScore < 2) {
        return res.status(400).json({
          success: false,
          error: 'Bạn cần trả lời đúng tối thiểu 2/3 câu hỏi để hoàn thành thử thách địa chỉ đỏ.',
        });
      }

      const validMethod: CheckinMethod =
        checkinMethod === 'GPS' || checkinMethod === 'QR_CODE' || checkinMethod === 'DEMO_ONLINE'
          ? checkinMethod
          : 'DEMO_ONLINE';

      // Limit optional photoDataUrl size (~120KB) to keep JSON lightweight
      const safePhoto =
        typeof photoDataUrl === 'string' &&
        photoDataUrl.startsWith('data:image/') &&
        photoDataUrl.length < 160000
          ? photoDataUrl
          : undefined;

      const record: RedAddressCompletionRecord = {
        id: `rp-${crypto.randomBytes(5).toString('hex')}`,
        userId: cleanUserId,
        userName: cleanUserName,
        userEmail: userEmail ? String(userEmail).trim().slice(0, 120) : undefined,
        userUnit: String(userUnit || 'Nhân dân Phường Thủ Dầu Một').trim().slice(0, 150),
        siteId: cleanSiteId,
        siteName: cleanSiteName,
        checkinMethod: validMethod,
        distanceMeters: typeof distanceMeters === 'number' && Number.isFinite(distanceMeters) ? Math.round(distanceMeters) : undefined,
        rating: numRating,
        review: String(review || '').trim().slice(0, 500),
        quizScore: numScore,
        quizTotal: numTotal,
        photoDataUrl: safePhoto,
        completedAt: new Date().toISOString(),
      };

      const current = loadRecords();
      const existingIdx = current.findIndex((r) => r.userId === cleanUserId && r.siteId === cleanSiteId);
      let next: RedAddressCompletionRecord[];
      if (existingIdx >= 0) {
        next = [...current];
        next[existingIdx] = record;
      } else {
        next = [record, ...current].slice(0, 500);
      }
      saveRecords(next);

      return res.status(201).json({
        success: true,
        data: {
          record,
          summary: buildSummary(cleanUserId),
        },
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        error: err?.message || 'Không thể lưu kết quả hoàn thành thử thách địa chỉ đỏ.',
      });
    }
  });

  return router;
}

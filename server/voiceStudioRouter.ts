import crypto from 'node:crypto';
import { Router } from 'express';

const AUDIO_BLOB_PREFIX = 'hcm-space-audio/';

const FPT_VOICE_MAP: Record<string, string> = {
  builtin_nam_chinhluan: 'leminh',
  builtin_nu_truyencam: 'banmai',
  builtin_nam_nambo: 'minhquang',
  builtin_nu_nambo: 'lannhi',
};

function mapSpeedToFpt(speed: number): string {
  // FPT.AI speed: -3 (chậm) đến 3 (nhanh), 0 là mặc định
  const clamped = Math.max(0.7, Math.min(1.4, Number(speed) || 1.0));
  if (clamped <= 0.85) return '-1';
  if (clamped >= 1.15) return '1';
  return '0';
}

async function readCachedAudioFromBlob(cacheKey: string): Promise<Buffer | null> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return null;
  try {
    const { get } = await import('@vercel/blob');
    const result = await get(`${AUDIO_BLOB_PREFIX}${cacheKey}.mp3`, {
      access: 'private',
      token,
      useCache: true,
    });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const chunks: Buffer[] = [];
    const reader = result.stream.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) chunks.push(Buffer.from(value));
    }
    const buf = Buffer.concat(chunks);
    return buf.length > 256 ? buf : null;
  } catch {
    return null;
  }
}

async function saveAudioToBlobCache(cacheKey: string, buffer: Buffer): Promise<void> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token || buffer.length < 256 || buffer.length > 10 * 1024 * 1024) return;
  try {
    const { put } = await import('@vercel/blob');
    await put(`${AUDIO_BLOB_PREFIX}${cacheKey}.mp3`, buffer, {
      access: 'private',
      token,
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'audio/mpeg',
    });
  } catch {
    // Non-fatal: still return generated audio to user
  }
}

/** Synthesize natural Vietnamese broadcast voice via FPT.AI TTS v5 (Ban Mai, Lê Minh, Minh Quang, Lan Nhi) */
async function synthesizeWithFptAi(text: string, voiceId: string, speed: number): Promise<Buffer | null> {
  const apiKey = (process.env.FPT_AI_API_KEY || '').trim();
  if (!apiKey) return null;

  const fptVoice = FPT_VOICE_MAP[voiceId] || 'banmai';
  const fptSpeed = mapSpeedToFpt(speed);
  const clean = text.slice(0, 4500);

  try {
    const resp = await fetch('https://api.fpt.ai/hmi/tts/v5', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        voice: fptVoice,
        speed: fptSpeed,
        format: 'mp3',
        'Content-Type': 'text/plain; charset=utf-8',
      },
      body: clean,
      signal: AbortSignal.timeout(10000),
    });
    if (!resp.ok) return null;
    const json = (await resp.json()) as any;
    const asyncUrl = String(json?.async || '').trim();
    if (!asyncUrl) return null;

    // FPT.AI renders MP3 asynchronously within 0.8s–4s: poll cleanly up to 7 attempts
    for (let attempt = 0; attempt < 7; attempt++) {
      await new Promise((r) => setTimeout(r, attempt === 0 ? 750 : 900));
      const audioResp = await fetch(asyncUrl, { signal: AbortSignal.timeout(8000) }).catch(() => null);
      if (audioResp && audioResp.ok) {
        const ab = await audioResp.arrayBuffer();
        if (ab.byteLength > 512) {
          return Buffer.from(ab);
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}

/** Synthesize natural Vietnamese Neural2 voice via Google Cloud TTS API */
async function synthesizeWithGoogleNeural2(text: string, voiceId: string, speed: number): Promise<Buffer | null> {
  const apiKey = (process.env.GOOGLE_TTS_API_KEY || '').trim();
  if (!apiKey) return null;

  const isFemale = voiceId.includes('_nu_');
  const voiceName = isFemale ? 'vi-VN-Neural2-A' : 'vi-VN-Neural2-D';
  const speakingRate = Math.max(0.7, Math.min(1.4, Number(speed) || 1.0));

  try {
    const resp = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: { text: text.slice(0, 4500) },
          voice: { languageCode: 'vi-VN', name: voiceName },
          audioConfig: { audioEncoding: 'MP3', speakingRate },
        }),
        signal: AbortSignal.timeout(10000),
      }
    );
    if (!resp.ok) return null;
    const json = (await resp.json()) as any;
    if (json?.audioContent) {
      return Buffer.from(json.audioContent, 'base64');
    }
    return null;
  } catch {
    return null;
  }
}

// Proxy & Multi-Engine Vietnamese Neural TTS Service (FPT.AI + Google Neural2 + Built-in MP3 + Vercel Blob Cache)
export function createVoiceStudioProxyRouter(): Router {
  const router = Router();
  const CIT_BASE_URL = process.env.CIT_VOICE_STUDIO_URL || 'http://127.0.0.1:8001';

  // 1. Kiểm tra trạng thái máy chủ giọng đọc
  router.get('/health', async (_req, res) => {
    const fptAiConfigured = Boolean((process.env.FPT_AI_API_KEY || '').trim());
    const googleTtsConfigured = Boolean((process.env.GOOGLE_TTS_API_KEY || '').trim());
    const blobCacheEnabled = Boolean((process.env.BLOB_READ_WRITE_TOKEN || '').trim());

    let citOnline = false;
    if (!process.env.VERCEL) {
      try {
        const citRes = await fetch(`${CIT_BASE_URL}/health`, { signal: AbortSignal.timeout(1000) }).catch(() => null);
        citOnline = Boolean(citRes && citRes.ok);
      } catch {
        citOnline = false;
      }
    }

    const activeEngine = fptAiConfigured
      ? 'FPT.AI Neural TTS (Ban Mai · Lê Minh · Minh Quang)'
      : googleTtsConfigured
        ? 'Google Cloud Neural2 TTS (vi-VN-Neural2)'
        : citOnline
          ? 'CIT Voice Studio (VieNeu-TTS)'
          : 'Built-in In-Web MP3 TTS + Broadcast EQ';

    return res.json({
      online: true,
      builtinReady: true,
      citStudioOnline: citOnline,
      fptAiConfigured,
      googleTtsConfigured,
      blobCacheEnabled,
      activeEngine,
      availableModes: [
        'FPT_AI_NEURAL (Giọng phát thanh viên Bắc/Nam tự nhiên + Cache Blob)',
        'GOOGLE_NEURAL2 (vi-VN-Neural2-A/D + Cache Blob)',
        'IN_WEB_STUDIO (MP3 tích hợp sẵn 0đ + Cache Blob)',
      ],
      timestamp: new Date().toISOString(),
    });
  });

  // 2. Danh sách giọng đọc phát thanh viên Việt Nam
  router.get('/voices', async (_req, res) => {
    return res.json({
      success: true,
      fptAiConfigured: Boolean((process.env.FPT_AI_API_KEY || '').trim()),
      googleTtsConfigured: Boolean((process.env.GOOGLE_TTS_API_KEY || '').trim()),
      builtinVoices: [
        {
          id: 'builtin_nam_chinhluan',
          name: 'Phát Thanh Viên Nam (Lê Minh · Chính Luận & Lịch Sử)',
          gender: 'male',
          lang: 'vi-VN',
          accent: 'Bắc Bộ',
          description: 'Giọng đọc chuẩn chính luận, trầm hùng, truyền cảm, thích hợp cho lời dạy của Bác và nghị quyết Chi bộ.',
          isBuiltin: true,
        },
        {
          id: 'builtin_nu_truyencam',
          name: 'Phát Thanh Viên Nữ (Ban Mai · Truyền Cảm & Dịu Dàng)',
          gender: 'female',
          lang: 'vi-VN',
          accent: 'Hà Nội',
          description: 'Giọng đọc trong trẻo, thanh lịch, thích hợp cho thuyết minh bảo tàng ảo và câu chuyện di sản.',
          isBuiltin: true,
        },
        {
          id: 'builtin_nam_nambo',
          name: 'Phát Thanh Viên Nam Bộ (Minh Quang · Ấm Áp & Nghĩa Tình)',
          gender: 'male',
          lang: 'vi-VN',
          accent: 'Nam Bộ',
          description: 'Giọng đọc thân thương, gần gũi với đồng bào miền Nam và Phường Thủ Dầu Một.',
          isBuiltin: true,
        },
      ],
      heritagePreservationPolicy:
        'CÁC BẢN GHI ÂM CỦA CHỦ TỊCH HỒ CHÍ MINH ĐƯỢC BẢO TỒN NGUYÊN BẢN 100% TỪ ĐÀI TIẾNG NÓI VIỆT NAM (VOV). HỆ THỐNG TUYỆT ĐỐI KHÔNG SỬ DỤNG AI ĐỂ THAY THẾ HOẶC TÁI TẠO GIỌNG CỦA BÁC.',
    });
  });

  // 3. API Tạo âm thanh TTS chất lượng cao + Cache vĩnh viễn trên Vercel Blob (tiết kiệm tối đa quota)
  router.post('/generate', async (req, res) => {
    try {
      const { text, voice_id = 'builtin_nam_chinhluan', speed = 1.0 } = req.body || {};
      if (!text || typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({ success: false, message: 'Thiếu nội dung văn bản cần chuyển thành giọng nói' });
      }

      const cleanText = text.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
      const hasFpt = Boolean((process.env.FPT_AI_API_KEY || '').trim());
      const hasGoogle = Boolean((process.env.GOOGLE_TTS_API_KEY || '').trim());
      const providerTag = hasFpt ? 'fpt_v5' : hasGoogle ? 'g_neural2' : 'builtin_v1';
      const speedTag = Number(speed || 1.0).toFixed(2);
      const cacheKey = crypto
        .createHash('sha1')
        .update(`${providerTag}|${voice_id}|${speedTag}|${cleanText}`)
        .digest('hex')
        .slice(0, 24);

      // Bước 0: Kiểm tra Vercel Blob Audio Cache — nếu đã tạo trước đó thì trả ngay (0 tốn quota, siêu nhanh)
      const cached = await readCachedAudioFromBlob(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.setHeader('X-Voice-Engine', providerTag.toUpperCase());
        res.setHeader('X-Voice-Cache', 'HIT');
        res.setHeader('Content-Length', String(cached.length));
        return res.send(cached);
      }

      // Bước 1: Ưu tiên FPT.AI Neural TTS (Ban Mai / Lê Minh / Minh Quang) nếu đã cấu hình FPT_AI_API_KEY
      if (hasFpt) {
        const fptBuf = await synthesizeWithFptAi(cleanText, voice_id, speed);
        if (fptBuf) {
          await saveAudioToBlobCache(cacheKey, fptBuf);
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          res.setHeader('X-Voice-Engine', 'FPT_AI_NEURAL');
          res.setHeader('X-Voice-Cache', 'MISS_SAVED');
          res.setHeader('Content-Length', String(fptBuf.length));
          return res.send(fptBuf);
        }
      }

      // Bước 2: Ưu tiên Google Cloud Neural2 TTS nếu đã cấu hình GOOGLE_TTS_API_KEY
      if (hasGoogle) {
        const gBuf = await synthesizeWithGoogleNeural2(cleanText, voice_id, speed);
        if (gBuf) {
          await saveAudioToBlobCache(cacheKey, gBuf);
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          res.setHeader('X-Voice-Engine', 'GOOGLE_NEURAL2');
          res.setHeader('X-Voice-Cache', 'MISS_SAVED');
          res.setHeader('Content-Length', String(gBuf.length));
          return res.send(gBuf);
        }
      }

      // Bước 3: Built-in High-Quality MP3 TTS Fallback (0 đ, chạy ngay trên Vercel không cần API key)
      const chunks = splitTextIntoSentenceChunks(cleanText, 180);
      const audioBuffers: Buffer[] = [];
      for (const chunk of chunks) {
        if (!chunk.trim()) continue;
        const encoded = encodeURIComponent(chunk);
        const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encoded}&tl=vi&client=tw-ob`;
        const resp = await fetch(ttsUrl, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
          },
          signal: AbortSignal.timeout(8000),
        }).catch(() => null);

        if (resp && resp.ok) {
          const ab = await resp.arrayBuffer();
          audioBuffers.push(Buffer.from(ab));
        }
      }

      if (audioBuffers.length === 0) {
        return res.status(500).json({ success: false, message: 'Không thể tạo âm thanh cho văn bản này' });
      }

      const mergedBuffer = Buffer.concat(audioBuffers);
      await saveAudioToBlobCache(cacheKey, mergedBuffer);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('X-Voice-Engine', 'IN_WEB_BUILTIN_STUDIO');
      res.setHeader('X-Voice-Cache', 'MISS_SAVED');
      res.setHeader('Content-Length', String(mergedBuffer.length));
      return res.send(mergedBuffer);
    } catch (err: any) {
      console.error('[VoiceStudioRouter] Lỗi tổng hợp giọng nói:', err);
      return res.status(500).json({ success: false, message: 'Lỗi máy chủ khi tạo giọng nói: ' + err.message });
    }
  });

  return router;
}

// Hàm chia nhỏ câu thông minh theo dấu câu tiếng Việt để ngữ điệu ngắt nghỉ tự nhiên
function splitTextIntoSentenceChunks(text: string, maxLen = 180): string[] {
  if (text.length <= maxLen) return [text];

  const sentences = text.match(/[^.!?;\n]+[.!?;\n]+/g) || [text];
  const chunks: string[] = [];
  let current = '';

  for (const s of sentences) {
    if ((current + ' ' + s).trim().length <= maxLen) {
      current = (current + ' ' + s).trim();
    } else {
      if (current) chunks.push(current);
      if (s.length > maxLen) {
        const words = s.split(/\s+/);
        let sub = '';
        for (const w of words) {
          if ((sub + ' ' + w).trim().length <= maxLen) {
            sub = (sub + ' ' + w).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = w;
          }
        }
        current = sub;
      } else {
        current = s.trim();
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

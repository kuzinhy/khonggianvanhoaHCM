import crypto from 'node:crypto';
import { Router } from 'express';

const AUDIO_BLOB_PREFIX = 'hcm-space-audio/';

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

/** Provider 0 (Ưu tiên cao nhất): Microsoft Azure / Edge Neural TTS chính thức (vi-VN-HoaiMyNeural & vi-VN-NamMinhNeural · 500.000 ký tự miễn phí/tháng gói F0) */
async function synthesizeWithAzureNeural(text: string, voiceId: string, speed: number): Promise<Buffer | null> {
  const key = (process.env.AZURE_SPEECH_KEY || '').trim();
  const region = (process.env.AZURE_SPEECH_REGION || 'southeastasia').trim();
  if (!key) return null;

  const isFemale = voiceId.includes('_nu_');
  const voiceName = isFemale ? 'vi-VN-HoaiMyNeural' : 'vi-VN-NamMinhNeural';
  const ratePct = Math.round(((Math.max(0.7, Math.min(1.4, Number(speed) || 1.0)) - 1.0) * 100));
  const rateStr = `${ratePct >= 0 ? '+' : ''}${ratePct}%`;
  const escaped = text
    .slice(0, 4500)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const ssml = `<speak version="1.0" xml:lang="vi-VN"><voice name="${voiceName}"><prosody rate="${rateStr}">${escaped}</prosody></voice></speak>`;

  try {
    const resp = await fetch(`https://${encodeURIComponent(region)}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'KhongGianVanHoaHCM-ThuDauMot',
      },
      body: ssml,
      signal: AbortSignal.timeout(12000),
    });
    if (!resp.ok) return null;
    const ab = await resp.arrayBuffer();
    return ab.byteLength > 512 ? Buffer.from(ab) : null;
  } catch {
    return null;
  }
}

/** Provider 1: Google Cloud Text-to-Speech Neural2 (1,000,000 free chars/month) */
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

/** Provider 2: ElevenLabs Multilingual v2 / Flash v2.5 (natural Vietnamese, https://elevenlabs.io) */
async function synthesizeWithElevenLabs(text: string, voiceId: string): Promise<Buffer | null> {
  const apiKey = (process.env.ELEVENLABS_API_KEY || '').trim();
  if (!apiKey) return null;

  // Default ElevenLabs pre-made voices supporting Multilingual v2 Vietnamese
  const isFemale = voiceId.includes('_nu_');
  const targetVoiceId =
    (isFemale ? process.env.ELEVENLABS_FEMALE_VOICE_ID : process.env.ELEVENLABS_MALE_VOICE_ID) ||
    (isFemale ? '21m00Tcm4TlvDq8ikWAM' : 'pNInz6obpgDQGcFmaJgB'); // Rachel (female) / Adam (male)

  try {
    const resp = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(targetVoiceId)}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: text.slice(0, 4000),
          model_id: 'eleven_flash_v2_5',
          voice_settings: { stability: 0.55, similarity_boost: 0.78 },
        }),
        signal: AbortSignal.timeout(12000),
      }
    );
    if (!resp.ok) return null;
    const ab = await resp.arrayBuffer();
    return ab.byteLength > 512 ? Buffer.from(ab) : null;
  } catch {
    return null;
  }
}

/** Provider 3: OpenAI TTS (tts-1, https://platform.openai.com) */
async function synthesizeWithOpenAi(text: string, voiceId: string, speed: number): Promise<Buffer | null> {
  const apiKey = (process.env.OPENAI_API_KEY || '').trim();
  if (!apiKey) return null;

  const isFemale = voiceId.includes('_nu_');
  const voice = isFemale ? 'nova' : 'onyx';
  const clampedSpeed = Math.max(0.7, Math.min(1.4, Number(speed) || 1.0));

  try {
    const resp = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'tts-1',
        voice,
        input: text.slice(0, 4000),
        speed: clampedSpeed,
        response_format: 'mp3',
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!resp.ok) return null;
    const ab = await resp.arrayBuffer();
    return ab.byteLength > 512 ? Buffer.from(ab) : null;
  } catch {
    return null;
  }
}

// Multi-Engine Vietnamese Neural TTS Service (Google Neural2 + ElevenLabs + OpenAI + Built-in MP3 + Vercel Blob Cache)
export function createVoiceStudioProxyRouter(): Router {
  const router = Router();

  // 1. Kiểm tra trạng thái máy chủ giọng đọc
  router.get('/health', async (_req, res) => {
    const azureNeuralConfigured = Boolean((process.env.AZURE_SPEECH_KEY || '').trim());
    const googleTtsConfigured = Boolean((process.env.GOOGLE_TTS_API_KEY || '').trim());
    const elevenLabsConfigured = Boolean((process.env.ELEVENLABS_API_KEY || '').trim());
    const openAiTtsConfigured = Boolean((process.env.OPENAI_API_KEY || '').trim());
    const blobCacheEnabled = Boolean((process.env.BLOB_READ_WRITE_TOKEN || '').trim());

    const activeEngine = azureNeuralConfigured
      ? 'Microsoft Azure/Edge Neural TTS (Hoài My · Nam Minh)'
      : googleTtsConfigured
        ? 'Google Cloud Neural2 TTS (vi-VN-Neural2-A/D)'
        : elevenLabsConfigured
          ? 'ElevenLabs Neural Multilingual (Flash v2.5)'
          : openAiTtsConfigured
            ? 'OpenAI Neural TTS (nova / onyx)'
            : 'Built-in In-Web MP3 TTS + Broadcast EQ';

    return res.json({
      online: true,
      builtinReady: true,
      azureNeuralConfigured,
      googleTtsConfigured,
      elevenLabsConfigured,
      openAiTtsConfigured,
      blobCacheEnabled,
      activeEngine,
      availableModes: [
        'AZURE_EDGE_NEURAL (vi-VN-HoaiMyNeural / vi-VN-NamMinhNeural · 500k ký tự/tháng miễn phí + Cache Blob)',
        'GOOGLE_NEURAL2 (vi-VN-Neural2-A/D · 1 triệu ký tự/tháng miễn phí + Cache Blob)',
        'ELEVENLABS_NEURAL (Giọng AI truyền cảm + Cache Blob)',
        'OPENAI_TTS (tts-1 nova/onyx + Cache Blob)',
        'IN_WEB_STUDIO (MP3 tích hợp sẵn 0đ + Cache Blob)',
      ],
      timestamp: new Date().toISOString(),
    });
  });

  // 2. Danh sách giọng đọc phát thanh viên Việt Nam
  router.get('/voices', async (_req, res) => {
    return res.json({
      success: true,
      googleTtsConfigured: Boolean((process.env.GOOGLE_TTS_API_KEY || '').trim()),
      elevenLabsConfigured: Boolean((process.env.ELEVENLABS_API_KEY || '').trim()),
      openAiTtsConfigured: Boolean((process.env.OPENAI_API_KEY || '').trim()),
      builtinVoices: [
        {
          id: 'builtin_nam_chinhluan',
          name: 'Phát Thanh Viên Nam (Chính Luận & Lịch Sử)',
          gender: 'male',
          lang: 'vi-VN',
          accent: 'Chuẩn Bắc Bộ',
          description: 'Giọng đọc chuẩn chính luận, trầm hùng, truyền cảm, thích hợp cho lời dạy của Bác và nghị quyết Chi bộ.',
          isBuiltin: true,
        },
        {
          id: 'builtin_nu_truyencam',
          name: 'Phát Thanh Viên Nữ (Truyền Cảm & Dịu Dàng)',
          gender: 'female',
          lang: 'vi-VN',
          accent: 'Chuẩn Việt Nam',
          description: 'Giọng đọc trong trẻo, thanh lịch, thích hợp cho thuyết minh bảo tàng ảo và câu chuyện di sản.',
          isBuiltin: true,
        },
        {
          id: 'builtin_nam_nambo',
          name: 'Phát Thanh Viên Nam Bộ (Ấm Áp & Nghĩa Tình)',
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

  // 3. API Tạo âm thanh TTS chất lượng cao + Cache vĩnh viễn trên Vercel Blob
  router.post('/generate', async (req, res) => {
    try {
      const { text, voice_id = 'builtin_nam_chinhluan', speed = 1.0 } = req.body || {};
      if (!text || typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({ success: false, message: 'Thiếu nội dung văn bản cần chuyển thành giọng nói' });
      }

      const cleanText = text.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
      const hasAzure = Boolean((process.env.AZURE_SPEECH_KEY || '').trim());
      const hasGoogle = Boolean((process.env.GOOGLE_TTS_API_KEY || '').trim());
      const hasEleven = Boolean((process.env.ELEVENLABS_API_KEY || '').trim());
      const hasOpenAi = Boolean((process.env.OPENAI_API_KEY || '').trim());
      const providerTag = hasAzure
        ? 'azure_neural'
        : hasGoogle
          ? 'g_neural2'
          : hasEleven
            ? 'eleven_v25'
            : hasOpenAi
              ? 'openai_tts1'
              : 'builtin_v1';
      const speedTag = Number(speed || 1.0).toFixed(2);
      const cacheKey = crypto
        .createHash('sha1')
        .update(`${providerTag}|${voice_id}|${speedTag}|${cleanText}`)
        .digest('hex')
        .slice(0, 24);

      // Bước 0: Kiểm tra Vercel Blob Audio Cache — trả ngay tức thì (0 tốn quota)
      const cached = await readCachedAudioFromBlob(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.setHeader('X-Voice-Engine', providerTag.toUpperCase());
        res.setHeader('X-Voice-Cache', 'HIT');
        res.setHeader('Content-Length', String(cached.length));
        return res.send(cached);
      }

      // Bước 0b: Microsoft Azure / Edge Neural TTS chính thức (vi-VN-HoaiMyNeural & vi-VN-NamMinhNeural)
      if (hasAzure) {
        const azBuf = await synthesizeWithAzureNeural(cleanText, voice_id, speed);
        if (azBuf) {
          await saveAudioToBlobCache(cacheKey, azBuf);
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          res.setHeader('X-Voice-Engine', 'AZURE_EDGE_NEURAL');
          res.setHeader('X-Voice-Cache', 'MISS_SAVED');
          res.setHeader('Content-Length', String(azBuf.length));
          return res.send(azBuf);
        }
      }

      // Bước 1: Google Cloud Neural2 (1 triệu ký tự/tháng miễn phí)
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

      // Bước 2: ElevenLabs Flash v2.5 Multilingual
      if (hasEleven) {
        const elBuf = await synthesizeWithElevenLabs(cleanText, voice_id);
        if (elBuf) {
          await saveAudioToBlobCache(cacheKey, elBuf);
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          res.setHeader('X-Voice-Engine', 'ELEVENLABS_NEURAL');
          res.setHeader('X-Voice-Cache', 'MISS_SAVED');
          res.setHeader('Content-Length', String(elBuf.length));
          return res.send(elBuf);
        }
      }

      // Bước 3: OpenAI TTS (tts-1)
      if (hasOpenAi) {
        const oaBuf = await synthesizeWithOpenAi(cleanText, voice_id, speed);
        if (oaBuf) {
          await saveAudioToBlobCache(cacheKey, oaBuf);
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          res.setHeader('X-Voice-Engine', 'OPENAI_TTS');
          res.setHeader('X-Voice-Cache', 'MISS_SAVED');
          res.setHeader('Content-Length', String(oaBuf.length));
          return res.send(oaBuf);
        }
      }

      // Bước 4: Built-in High-Quality MP3 TTS Fallback (0 đ, chạy ngay trên Vercel không cần API key)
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

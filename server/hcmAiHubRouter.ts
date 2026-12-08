import crypto from 'node:crypto';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  addExternalModelToBrain,
  formatModelsForAiContext,
  getAllBrainModels,
  getBrainStats,
  normalizeVi,
  retrieveRelevantModels,
  type ModelSector,
} from './exemplaryModelsBrain.js';

const MODEL_CHAIN = ['gemini-3.1-flash-lite', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'] as const;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 giờ để tiết kiệm tối đa token
const MAX_CACHE_ENTRIES = 200;

interface CachedAiEntry {
  data: any;
  model: string;
  createdAt: number;
}

const aiResponseCache = new Map<string, CachedAiEntry>();

function getCached(key: string): CachedAiEntry | null {
  const entry = aiResponseCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.createdAt > CACHE_TTL_MS) {
    aiResponseCache.delete(key);
    return null;
  }
  return entry;
}

function setCached(key: string, data: any, model: string): void {
  if (aiResponseCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = aiResponseCache.keys().next().value;
    if (oldestKey) aiResponseCache.delete(oldestKey);
  }
  aiResponseCache.set(key, { data, model, createdAt: Date.now() });
}

function makeCacheKey(scope: string, payload: unknown): string {
  return crypto
    .createHash('sha1')
    .update(`${scope}|${JSON.stringify(payload)}`)
    .digest('hex')
    .slice(0, 24);
}

/** Call Gemini REST API with automatic multi-model fallback (handles transient 503/429 cleanly) */
async function callGeminiText(
  systemInstruction: string,
  userPrompt: string,
  expectJson = false
): Promise<{ text: string; model: string } | null> {
  const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  if (!apiKey) return null;

  const body: any = {
    system_instruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: expectJson ? 0.35 : 0.4,
      maxOutputTokens: 1400,
      ...(expectJson ? { responseMimeType: 'application/json' } : {}),
    },
  };

  for (const model of MODEL_CHAIN) {
    try {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(14000),
        }
      );
      if (!resp.ok) continue;
      const json = (await resp.json()) as any;
      const text = String(json?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
      if (text) return { text, model };
    } catch {
      // try next model in chain
    }
  }
  return null;
}

const WARD_15_SPACES_CONTEXT = `
Danh sách 15 điểm Không gian Văn hóa Hồ Chí Minh thực tế tại Phường Thủ Dầu Một, TP. Hồ Chí Minh:
1. Nhà Truyền thống & KGVH Hồ Chí Minh Trung tâm (Bảo tàng số 3D, QR 15 tập Toàn tập)
2. Trung tâm Phục vụ Hành chính công Phường (Mô hình 4 Xin – 4 Luôn, Quy định 144-QĐ/TW)
3. Tổ đình Chùa Hội Khánh (35 Yersin — nơi Cụ Phó bảng Nguyễn Sinh Sắc lưu trú 1923–1926, lập Hội Danh dự yêu nước)
4. Khu vực Nhà thờ Chánh tòa Phú Cường (394 Cách Mạng Tháng Tám — Đại đoàn kết lương – giáo)
5. Đường Sách & Công viên Bạch Đằng ven sông Sài Gòn (Văn hóa đọc, Sách lật 3D, Podcast)
6. Đình Phú Cường (Khu phố 2 — Di tích kiến trúc nghệ thuật truyền thống Đất Thủ)
7. Nhà Văn hóa Khu phố 1 (Mô hình Chi bộ 4 tốt, Tủ sách 150 đầu sách & Tổ Công nghệ số cộng đồng)
8. Không gian Nghĩa tình Khu phố 3 (Bếp cơm 0 đồng & Cà phê sáng lắng nghe Nhân dân)
9. Trường THPT Võ Minh Đức & Khối THCS (Câu lạc bộ Lý luận trẻ, 63 mốc biên niên sử)
10. Trường Tiểu học Nguyễn Du (Khu phố 4 — Tiết học kể chuyện Bác Hồ dưới cờ & VR 3D)
11. Không gian Thiếu nhi "5 Điều Bác Hồ dạy" (Nhà Thiếu nhi & Khối Tiểu học)
12. Trạm Y tế Phường Thủ Dầu Một (Góc Y đức "Lương y phải như từ mẫu" 27/02/1955)
13. Làng nghề Gốm Đất Thủ Đại Hưng (Khu phố 5 — Gốm thủ công 160 năm, trải nghiệm văn hóa)
14. Không gian Văn hóa Công nhân & Doanh nghiệp (Đại lộ Bình Dương — Góc đọc sách nghỉ trưa)
15. Nhà Văn hóa Khu phố Kiểu mẫu & Tuyến đường hoa học theo Bác.
`.trim();

export function createHcmAiHubRouter(): Router {
  const router = Router();

  const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 25,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { success: false, error: 'Bạn đã gửi nhiều yêu cầu AI liên tiếp. Vui lòng thử lại sau ít phút.' },
  });

  // 1. Trạng thái AI Hub (không bao giờ lộ API key)
  router.get('/status', (_req, res) => {
    const enabled = Boolean((process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim());
    res.json({
      success: true,
      data: {
        aiEnabled: enabled,
        models: MODEL_CHAIN,
        cacheEntries: aiResponseCache.size,
        cacheTtlHours: 24,
      },
    });
  });

  // 2. AI Hỏi – Đáp Bách khoa có Trích dẫn gốc (Grounded RAG — cấm bịa đặt)
  router.post('/ask-encyclopedia', aiLimiter, async (req, res) => {
    try {
      const { question, snippets } = req.body || {};
      const cleanQ = String(question || '').trim().slice(0, 400);
      const safeSnippets = Array.isArray(snippets) ? snippets.slice(0, 6) : [];
      if (!cleanQ) {
        return res.status(400).json({ success: false, error: 'Vui lòng nhập câu hỏi cần tra cứu.' });
      }

      const cacheKey = makeCacheKey('rag', { q: cleanQ.toLowerCase(), ids: safeSnippets.map((s: any) => s.id) });
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json({ success: true, engine: 'GEMINI_AI', model: cached.model, cached: true, data: cached.data });
      }

      const contextBlock = safeSnippets
        .map(
          (s: any, i: number) =>
            `[${i + 1}] (${s.type || 'TƯ LIỆU'}) ${s.title}\nNội dung: ${s.excerpt}\nNguồn: ${s.citation}`
        )
        .join('\n\n');

      const systemPrompt = `Bạn là Chuyên gia Nghiên cứu Lịch sử & Thư viện số của Cổng Không Gian Văn Hóa Hồ Chí Minh Phường Thủ Dầu Một, TP. Hồ Chí Minh.
NGUYÊN TẮC BẮT BUỘC:
1. Chỉ trả lời dựa trên các tư liệu xác thực được cung cấp bên dưới (tuyệt đối không tự bịa ngày tháng, số hiệu hay câu nói không có căn cứ).
2. Giọng văn trang trọng, chuẩn mực, dễ hiểu cho cán bộ, đảng viên, học sinh và người dân.
3. Cấu trúc gọn gàng (tối đa 220 từ): Tóm tắt trực tiếp câu trả lời + Điểm nhấn nổi bật + Ghi rõ nguồn đối chiếu (Tập/Trang hoặc cơ quan lưu trữ).`;

      const userPrompt = `Câu hỏi của người đọc: "${cleanQ}"\n\nCác tư liệu gốc đối chiếu từ kho Bách khoa:\n${contextBlock || '(Không có đoạn trích đính kèm — hãy hướng dẫn người đọc dùng từ khóa cụ thể hơn trong kho 12 Chuyên đề).'}`;

      const result = await callGeminiText(systemPrompt, userPrompt, false);
      if (!result) {
        return res.json({
          success: true,
          engine: 'LOCAL_FALLBACK',
          cached: false,
          data: {
            answer:
              safeSnippets.length > 0
                ? `Dựa trên ${safeSnippets.length} tư liệu chính thống trong kho Bách khoa: ${safeSnippets
                    .slice(0, 2)
                    .map((s: any) => `${s.title} — ${s.excerpt} (Nguồn: ${s.citation})`)
                    .join(' ')}`
                : 'Hệ thống AI đang bận, bạn vui lòng xem trực tiếp các thẻ tư liệu trích dẫn gốc ngay bên dưới.',
          },
        });
      }

      const data = { answer: result.text };
      setCached(cacheKey, data, result.model);
      return res.json({ success: true, engine: 'GEMINI_AI', model: result.model, cached: false, data });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Không thể tổng hợp câu trả lời AI.' });
    }
  });

  // 3. AI Kiến trúc sư Lịch trình Tham quan & Về nguồn Phường Thủ Dầu Một
  router.post('/plan-tour', aiLimiter, async (req, res) => {
    try {
      const { audience = 'Chi bộ & Đảng viên', duration = 'Nửa ngày (3–4 giờ)', interests = '', notes = '' } = req.body || {};
      const cacheKey = makeCacheKey('tour', { audience, duration, interests, notes });
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json({ success: true, engine: 'GEMINI_AI', model: cached.model, cached: true, data: cached.data });
      }

      const systemPrompt = `Bạn là Kiến trúc sư Hành trình Về nguồn & Di sản của Phường Thủ Dầu Một, TP. Hồ Chí Minh.
Hãy thiết kế 01 lịch trình tham quan thực tế, khoa học, gần gũi, CHỈ chọn các điểm có thật trong danh sách 15 điểm dưới đây.
Trả về JSON hợp lệ theo đúng cấu trúc:
{
  "title": "Tên hành trình trang trọng",
  "summary": "Tóm tắt mục tiêu và điểm nhấn hành trình (2 câu)",
  "stops": [
    { "time": "07:30 – 08:30", "place": "Tên điểm thực tế", "activity": "Hoạt động chính", "storyTip": "Gợi ý nội dung thuyết minh/học tập về Bác", "criteriaTag": "Nhóm tiêu chí KGVH" }
  ],
  "tips": ["Lưu ý chuẩn bị 1", "Lưu ý chuẩn bị 2"]
}`;

      const userPrompt = `${WARD_15_SPACES_CONTEXT}\n\nYêu cầu thiết kế lịch trình:\n- Đối tượng tham gia: ${audience}\n- Thời lượng: ${duration}\n- Quan tâm đặc biệt: ${interests || 'Học tập theo Bác kết hợp di sản Đất Thủ'}\n- Ghi chú thêm: ${notes || 'Không có'}\nHãy lập 4–5 chặng hợp lý về khoảng cách di chuyển trong Phường Thủ Dầu Một.`;

      const result = await callGeminiText(systemPrompt, userPrompt, true);
      if (result) {
        try {
          const parsed = JSON.parse(result.text);
          if (parsed?.title && Array.isArray(parsed?.stops)) {
            setCached(cacheKey, parsed, result.model);
            return res.json({ success: true, engine: 'GEMINI_AI', model: result.model, cached: false, data: parsed });
          }
        } catch {
          // fallback below
        }
      }

      const fallback = {
        title: `Hành trình Về nguồn Đất Thủ dành cho ${audience} (${duration})`,
        summary: 'Kết nối di tích tri ân Cụ Phó bảng Nguyễn Sinh Sắc tại Chùa Hội Khánh với Nhà Truyền thống 3D và không gian văn hóa đọc Đường Sách Thủ Dầu Một.',
        stops: [
          { time: '07:30 – 08:20', place: 'Nhà Truyền thống & KGVH Hồ Chí Minh Trung tâm', activity: 'Dâng hoa, tham quan phòng trưng bày & Bảo tàng số 3D', storyTip: 'Giới thiệu 5 Bảo vật Quốc gia và hành trình 30 năm tìm đường cứu nước.', criteriaTag: 'Thiết chế văn hóa' },
          { time: '08:30 – 09:20', place: 'Tổ đình Chùa Hội Khánh (35 Yersin)', activity: 'Tìm hiểu dấu ấn Cụ Phó bảng Nguyễn Sinh Sắc (1923–1926)', storyTip: 'Kể chuyện Hội Danh dự yêu nước cùng Hòa thượng Từ Văn & Cụ Phan Đình Viện.', criteriaTag: 'Di tích Quốc gia' },
          { time: '09:30 – 10:15', place: 'Đình Phú Cường & Đường Sách Thủ Dầu Một', activity: 'Quét QR đọc Sách lật 3D, nghe Podcast Lời Bác dạy', storyTip: 'Liên hệ tư tưởng “Văn hóa soi đường cho quốc dân đi”.', criteriaTag: 'Văn hóa đọc & Cộng đồng' },
          { time: '10:25 – 11:15', place: 'Làng nghề Gốm Đất Thủ / Nhà Văn hóa Khu phố 1', activity: 'Giao lưu gương sáng & tọa đàm ngắn tự soi – tự sửa', storyTip: 'Đăng ký 1 việc làm cụ thể học tập theo Bác tại đơn vị.', criteriaTag: 'Thực hành Chỉ thị 07' },
        ],
        tips: [
          'Chuẩn bị điện thoại có mạng 4G để quét mã QR check-in tại từng điểm di sản.',
          'Trang phục lịch sự, trang trọng khi vào dâng hoa tại Nhà Truyền thống và Chùa Hội Khánh.',
        ],
      };
      return res.json({ success: true, engine: 'LOCAL_FALLBACK', cached: false, data: fallback });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Không thể lập lịch trình AI.' });
    }
  });

  // 4. AI Soạn Đề cương Sinh hoạt Chi bộ theo yêu cầu (tải Word .doc / In A4)
  router.post('/draft-chibo', aiLimiter, async (req, res) => {
    try {
      const { unitName = 'Chi bộ Khu phố', topic = '', durationMinutes = 60 } = req.body || {};
      const cleanTopic = String(topic || '').trim().slice(0, 300);
      if (!cleanTopic) {
        return res.status(400).json({ success: false, error: 'Vui lòng nhập chủ đề sinh hoạt Chi bộ cần AI soạn thảo.' });
      }

      const cacheKey = makeCacheKey('chibo', { unitName, topic: cleanTopic.toLowerCase(), durationMinutes });
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json({ success: true, engine: 'GEMINI_AI', model: cached.model, cached: true, data: cached.data });
      }

      const systemPrompt = `Bạn là Chuyên viên Ban Tuyên giáo Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh.
Hãy soạn Đề cương sinh hoạt chuyên đề Chi bộ chuẩn mực, súc tích, bám sát Chỉ thị 07-CT/TW, Quy định 144-QĐ/TW và tư tưởng Hồ Chí Minh.
Trả về JSON hợp lệ:
{
  "title": "Tiêu đề đề cương sinh hoạt chuyên đề",
  "reference": "Căn cứ văn kiện chính thống",
  "summary": "Tóm tắt mục tiêu buổi sinh hoạt (2 câu)",
  "quote": "1 lời dạy xác thực của Chủ tịch Hồ Chí Minh liên quan trực tiếp chủ đề",
  "quoteCitation": "Nguồn trích dẫn (Hồ Chí Minh Toàn tập, Tập...)",
  "outline": ["Phần I (10 phút): ...", "Phần II (15 phút): ...", "Phần III (25 phút): ...", "Phần IV (10 phút): ..."],
  "discussionPrompts": ["Câu hỏi thảo luận 1", "Câu hỏi thảo luận 2", "Câu hỏi thảo luận 3"]
}`;

      const relevantPeerModels = retrieveRelevantModels(cleanTopic, undefined, 3);
      const peerContext = formatModelsForAiContext(relevantPeerModels);
      const userPrompt = `Đơn vị tổ chức: ${unitName} (Đảng bộ Phường Thủ Dầu Một, TP. Hồ Chí Minh)\nChủ đề sinh hoạt: ${cleanTopic}\nThời lượng dự kiến: ${durationMinutes} phút.\n\nTHAM KHẢO MÔ HÌNH TIÊU BIỂU TỪ CÁC ĐƠN VỊ BẠN (hãy lồng ghép 1-2 mô hình phù hợp làm ví dụ liên hệ thực tiễn trong Phần II hoặc Phần III):\n${peerContext}`;

      const result = await callGeminiText(systemPrompt, userPrompt, true);
      if (result) {
        try {
          const parsed = JSON.parse(result.text);
          if (parsed?.title && Array.isArray(parsed?.outline)) {
            setCached(cacheKey, parsed, result.model);
            return res.json({ success: true, engine: 'GEMINI_AI', model: result.model, cached: false, data: parsed });
          }
        } catch {
          // fallback below
        }
      }

      const fallback = {
        title: `Đề cương sinh hoạt chuyên đề: ${cleanTopic}`,
        reference: 'Chỉ thị 07-CT/TW · Quy định 144-QĐ/TW · Kế hoạch 157/KH-UBND TP. Hồ Chí Minh',
        summary: `Tổ chức sinh hoạt chuyên đề tại ${unitName} (${durationMinutes} phút), gắn nội dung "${cleanTopic}" với hành động cụ thể phục vụ Nhân dân.`,
        quote: 'Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.',
        quoteCitation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 65 (Thư gửi UBND các cấp, 17/10/1945)',
        outline: [
          `Phần I (10 phút): Nêu mục đích, ý nghĩa chuyên đề "${cleanTopic}" và đọc trích dẫn lời Bác dạy.`,
          'Phần II (15 phút): Liên hệ thực trạng, ưu điểm và hạn chế tại địa bàn khu phố/đơn vị.',
          'Phần III (25 phút): Đảng viên thảo luận, tự soi – tự sửa và đề xuất giải pháp thực hiện theo phương châm 6 Rõ.',
          'Phần IV (10 phút): Kết luận của Bí thư Chi bộ, phân công theo dõi và biểu quyết thông qua.',
        ],
        discussionPrompts: [
          `Tại ${unitName}, việc làm thiết thực nhất để cụ thể hóa "${cleanTopic}" trong tháng này là gì?`,
          'Mỗi đảng viên đăng ký 1 hành động cụ thể gắn với trách nhiệm nêu gương theo Quy định 144-QĐ/TW.',
        ],
      };
      return res.json({ success: true, engine: 'LOCAL_FALLBACK', cached: false, data: fallback });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Không thể soạn đề cương AI.' });
    }
  });

  // 5. BỘ NÃO TRI THỨC MÔ HÌNH TIÊU BIỂU LIÊN ĐƠN VỊ (GET: tra cứu, POST: nạp thêm mô hình đơn vị khác)
  router.get('/models-brain', (req, res) => {
    const sector = String(req.query.sector || '').trim();
    const q = normalizeVi(String(req.query.q || ''));
    let models = getAllBrainModels();

    if (sector && sector !== 'ALL') {
      models = models.filter((m) => m.sector === sector);
    }
    if (q) {
      models = models.filter((m) =>
        normalizeVi(`${m.name} ${m.originUnit} ${m.locality} ${m.summary} ${m.tags.join(' ')}`).includes(q)
      );
    }

    return res.json({
      success: true,
      data: {
        stats: getBrainStats(),
        models,
      },
    });
  });

  router.post('/models-brain', aiLimiter, (req, res) => {
    try {
      const { name, originUnit, locality, sector, pillar, summary, keyPractices, measurableImpact, hcmLesson, tags, sourceDoc } =
        req.body || {};
      if (!String(name || '').trim() || !String(originUnit || '').trim() || !String(summary || '').trim()) {
        return res.status(400).json({
          success: false,
          error: 'Vui lòng nhập đầy đủ Tên mô hình, Đơn vị nguồn và Tóm tắt cách làm hay.',
        });
      }

      const created = addExternalModelToBrain({
        name: String(name),
        originUnit: String(originUnit),
        locality: locality ? String(locality) : undefined,
        sector: sector as ModelSector | undefined,
        pillar,
        summary: String(summary),
        keyPractices: Array.isArray(keyPractices) ? keyPractices : undefined,
        measurableImpact: measurableImpact ? String(measurableImpact) : undefined,
        hcmLesson: hcmLesson ? String(hcmLesson) : undefined,
        tags: Array.isArray(tags) ? tags : undefined,
        sourceDoc: sourceDoc ? String(sourceDoc) : undefined,
      });

      // Xóa cache AI để các lần hỏi tiếp theo lập tức nhận diện mô hình mới vừa nạp
      aiResponseCache.clear();

      return res.status(201).json({
        success: true,
        data: created,
        stats: getBrainStats(),
      });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Không thể nạp mô hình vào Bộ não Tri thức.' });
    }
  });

  return router;
}

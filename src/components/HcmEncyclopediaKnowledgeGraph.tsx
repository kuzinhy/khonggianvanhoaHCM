import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Mic,
  MicOff,
  Network,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  ArrowRight,
  Quote,
} from 'lucide-react';
import { HCM_MASTER_COMPENDIUM_CHAPTERS } from '../data/hcmMasterEncyclopediaData';
import { HCM_TOAN_TAP_CITATIONS } from '../data/hcmToanTapCitationsData';
import {
  HCM_HISTORICAL_FIGURES_25,
  HCM_PEN_NAMES_DIRECTORY,
  HCM_SEMANTIC_SYNONYMS,
} from '../data/hcmEncyclopediaCycle2Data';
import {
  HCM_FOUNDATIONAL_DECREES_12,
  HCM_REVOLUTIONARY_PRESS_6,
} from '../data/hcmDecreesAndPressData';
import { hcmVoiceService } from '../services/hcmVoiceService';
import { emitLucianToast } from './LucianToastAndProgress';

interface GraphNode {
  id: string;
  label: string;
  group: 'CORE' | 'ERA' | 'NAME' | 'WORK' | 'PLACE';
  x: number;
  y: number;
  chapterId: string;
  summary: string;
  citation: string;
}

const GRAPH_NODES: GraphNode[] = [
  { id: 'core', label: 'Chủ tịch Hồ Chí Minh', group: 'CORE', x: 360, y: 185, chapterId: 'ch-bao-vat', summary: 'Anh hùng giải phóng dân tộc, Danh nhân văn hóa thế giới (1890–1969).', citation: 'Nghị quyết UNESCO 24C/18.6.5 (1987)' },
  { id: 'n-1911', label: '1911 · Bến Nhà Rồng', group: 'PLACE', x: 145, y: 80, chapterId: 'ch-ten-goi-but-danh', summary: 'Ngày 05/6/1911, Nguyễn Tất Thành (Văn Ba) rời Bến Nhà Rồng ra đi tìm đường cứu nước.', citation: 'Biên niên tiểu sử, Tập 1' },
  { id: 'n-naq', label: 'Nguyễn Ái Quốc (1919)', group: 'NAME', x: 255, y: 48, chapterId: 'ch-ten-goi-but-danh', summary: 'Tên gọi gắn với Bản Yêu sách gửi Hội nghị Versailles, báo Le Paria và sáng lập Đảng (1930).', citation: 'Hồ Chí Minh Toàn tập, Tập 1–2' },
  { id: 'n-dkm', label: 'Đường Kách mệnh (1927)', group: 'WORK', x: 475, y: 50, chapterId: 'ch-bao-vat', summary: 'Bảo vật Quốc gia nêu 23 tiêu chuẩn Tư cách một người cách mệnh.', citation: 'Hồ Chí Minh Toàn tập, Tập 2, tr. 280' },
  { id: 'n-nktt', label: 'Nhật ký trong tù (1942)', group: 'WORK', x: 585, y: 112, chapterId: 'ch-bao-vat', summary: '133 bài thơ chữ Hán thể hiện khí phách kiên cường và tâm hồn nghệ sĩ.', citation: 'Hồ Chí Minh Toàn tập, Tập 3' },
  { id: 'n-1945', label: '1945–1946 · Sắc lệnh Khai quốc', group: 'ERA', x: 600, y: 245, chapterId: 'ch-sac-lenh-phap-quyen', summary: 'Tuyên ngôn Độc lập, Tổng tuyển cử, Bình dân học vụ & Hiến pháp dân chủ 1946.', citation: 'Cục Văn thư & Lưu trữ Nhà nước' },
  { id: 'n-ngoai-giao', label: 'Dĩ bất biến, ứng vạn biến', group: 'ERA', x: 495, y: 325, chapterId: 'ch-ngoai-giao-hcm', summary: 'Kim chỉ nam nghệ thuật ngoại giao Hồ Chí Minh và ngoại giao cây tre Việt Nam.', citation: 'Hồ Chí Minh Toàn tập, Tập 4' },
  { id: 'n-dan-van', label: 'Dân vận & QĐ 144', group: 'WORK', x: 355, y: 335, chapterId: 'ch-tu-tuong-chi-thi-07', summary: 'Tư tưởng lấy dân làm gốc, 5 chuẩn mực đạo đức cách mạng và Chỉ thị 07-CT/TW.', citation: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 232' },
  { id: 'n-di-chuc', label: 'Di chúc (1965–1969)', group: 'WORK', x: 205, y: 318, chapterId: 'ch-bao-vat', summary: 'Bảo vật Quốc gia kết tinh tư tưởng, đạo đức và tình cảm suốt đời vì nước vì dân.', citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 622' },
  { id: 'n-tdm', label: 'Chùa Hội Khánh · Đất Thủ', group: 'PLACE', x: 118, y: 235, chapterId: 'ch-bac-mien-nam', summary: 'Nơi cụ Phó bảng Nguyễn Sinh Sắc lưu trú (1923–1926), lập Hội Danh dự yêu nước tại Thủ Dầu Một.', citation: 'Di tích lịch sử – văn hóa cấp Quốc gia' },
  { id: 'n-world', label: '20+ Quốc gia · Tượng đài', group: 'PLACE', x: 112, y: 150, chapterId: 'ch-tuong-dai-the-gioi', summary: 'Quảng trường và tượng đài Bác tại Moscow, Pháp, Cuba, Mexico, Ấn Độ, Madagascar...', citation: 'Báo Điện tử Chính phủ · Bộ Ngoại giao' },
];

const GRAPH_EDGES: Array<[string, string]> = [
  ['core', 'n-1911'],
  ['core', 'n-naq'],
  ['core', 'n-dkm'],
  ['core', 'n-nktt'],
  ['core', 'n-1945'],
  ['core', 'n-ngoai-giao'],
  ['core', 'n-dan-van'],
  ['core', 'n-di-chuc'],
  ['core', 'n-tdm'],
  ['core', 'n-world'],
  ['n-1911', 'n-naq'],
  ['n-naq', 'n-dkm'],
  ['n-nktt', 'n-1945'],
  ['n-1945', 'n-ngoai-giao'],
  ['n-dan-van', 'n-di-chuc'],
  ['n-tdm', 'n-dan-van'],
  ['n-world', 'n-ngoai-giao'],
];

const GROUP_COLORS: Record<GraphNode['group'], { fill: string; stroke: string; label: string }> = {
  CORE: { fill: '#751D2C', stroke: '#D4A634', label: 'Trung tâm Di sản' },
  ERA: { fill: '#9A3412', stroke: '#FDBA74', label: 'Dấu mốc & Đường lối' },
  NAME: { fill: '#1E40AF', stroke: '#93C5FD', label: 'Tên gọi & Bút danh' },
  WORK: { fill: '#065F46', stroke: '#6EE7B7', label: 'Tác phẩm & Bảo vật' },
  PLACE: { fill: '#6B21A8', stroke: '#D8B4FE', label: 'Địa danh & Thế giới' },
};

function normalizeVi(text: string): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const SAMPLE_QUESTIONS = [
  'Bác Hồ dùng những tên gọi và bút danh nào?',
  'Cụ Phó bảng Nguyễn Sinh Sắc ở Chùa Hội Khánh năm nào?',
  'Phương châm Dĩ bất biến, ứng vạn biến là gì?',
  'Tượng đài Bác Hồ trên thế giới đặt ở những nước nào?',
  'Bác dạy gì về chống tham ô, lãng phí và liêm chính?',
];

export const HcmEncyclopediaKnowledgeGraph: React.FC<{
  onJumpToChapter: (chapterId: string) => void;
}> = ({ onJumpToChapter }) => {
  const [mode, setMode] = useState<'RAG' | 'GRAPH'>('RAG');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('core');
  const [question, setQuestion] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [aiSynthesis, setAiSynthesis] = useState<{ answer: string; engine: string; cached?: boolean } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const activeNode = useMemo(
    () => GRAPH_NODES.find((n) => n.id === selectedNodeId) || GRAPH_NODES[0],
    [selectedNodeId]
  );

  // Grounded Hybrid Semantic RAG across 12 Chapters + 30 Toàn tập + 25 Figures + 28 Pen Names (0 token cost, 0 hallucination)
  const ragResults = useMemo(() => {
    const qNorm = normalizeVi(question);
    if (!qNorm || qNorm.length < 2) return null;
    const baseTokens = qNorm.split(' ').filter((t) => t.length >= 2);
    if (baseTokens.length === 0) return null;

    // Semantic synonym expansion (e.g. "tham nhũng" -> "tham ô", "liêm chính", "223-sl")
    const expandedTokens = new Set<string>(baseTokens);
    for (const [concept, syns] of Object.entries(HCM_SEMANTIC_SYNONYMS)) {
      if (qNorm.includes(concept) || syns.some((s) => qNorm.includes(s))) {
        expandedTokens.add(concept);
        for (const s of syns) expandedTokens.add(s);
      }
    }
    const tokens = Array.from(expandedTokens);

    const scoredDocs: Array<{
      id: string;
      type: 'BÁCH KHOA' | 'TOÀN TẬP' | 'NHÂN VẬT' | 'BÚT DANH' | 'SẮC LỆNH' | 'BÁO CHÍ';
      title: string;
      excerpt: string;
      citation: string;
      chapterId?: string;
      score: number;
    }> = [];

    for (const ch of HCM_MASTER_COMPENDIUM_CHAPTERS) {
      for (const item of ch.items) {
        const hay = normalizeVi(
          `${ch.fullTitle} ${item.title} ${item.summary} ${item.historicalContext} ${item.fullAnalysis.join(' ')} ${item.originalExcerpt} ${item.thuDauMotLesson}`
        );
        let score = 0;
        if (hay.includes(qNorm)) score += 12;
        for (const tok of tokens) {
          if (hay.includes(tok)) score += baseTokens.includes(tok) ? 3 : 1.5;
        }
        if (score >= 4) {
          scoredDocs.push({
            id: item.id,
            type: 'BÁCH KHOA',
            title: item.title,
            excerpt: item.summary,
            citation: `${ch.shortTitle} · ${item.citation}`,
            chapterId: ch.id,
            score,
          });
        }
      }
    }

    for (const cit of HCM_TOAN_TAP_CITATIONS) {
      const hay = normalizeVi(`${cit.work} ${cit.quote} ${cit.context} ${cit.chiBoApplication} ${cit.categoryLabel}`);
      let score = 0;
      if (hay.includes(qNorm)) score += 12;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += baseTokens.includes(tok) ? 3 : 1.5;
      }
      if (score >= 4) {
        scoredDocs.push({
          id: cit.id,
          type: 'TOÀN TẬP',
          title: cit.work,
          excerpt: `“${cit.quote}”`,
          citation: cit.standardCitation,
          score,
        });
      }
    }

    for (const fig of HCM_HISTORICAL_FIGURES_25) {
      const hay = normalizeVi(`${fig.name} ${fig.role} ${fig.connectionToHcm} ${fig.historicalFact} ${fig.groupLabel}`);
      let score = 0;
      if (hay.includes(qNorm)) score += 14;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += baseTokens.includes(tok) ? 3 : 1.5;
      }
      if (score >= 4) {
        scoredDocs.push({
          id: fig.id,
          type: 'NHÂN VẬT',
          title: `${fig.name} (${fig.lifespan}) — ${fig.role}`,
          excerpt: fig.connectionToHcm,
          citation: fig.citation,
          chapterId: fig.relatedChapterId,
          score,
        });
      }
    }

    for (const pn of HCM_PEN_NAMES_DIRECTORY) {
      const hay = normalizeVi(`${pn.name} ${pn.period} ${pn.location} ${pn.usage} ${pn.notableWork}`);
      let score = 0;
      if (hay.includes(qNorm)) score += 14;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += baseTokens.includes(tok) ? 3 : 1.5;
      }
      if (score >= 4) {
        scoredDocs.push({
          id: pn.id,
          type: 'BÚT DANH',
          title: `Tên gọi / Bút danh “${pn.name}” (${pn.period})`,
          excerpt: `${pn.usage}. Tiêu biểu: ${pn.notableWork}.`,
          citation: pn.citation,
          chapterId: 'ch-ten-goi-but-danh',
          score,
        });
      }
    }

    for (const dec of HCM_FOUNDATIONAL_DECREES_12) {
      const hay = normalizeVi(`${dec.decreeNumber} ${dec.signedDate} ${dec.title} ${dec.coreContent} ${dec.historicalSignificance} ${dec.modernApplication}`);
      let score = 0;
      if (hay.includes(qNorm)) score += 14;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += baseTokens.includes(tok) ? 3 : 1.5;
      }
      if (score >= 4) {
        scoredDocs.push({
          id: dec.id,
          type: 'SẮC LỆNH',
          title: `${dec.decreeNumber} (${dec.signedDate}) — ${dec.title}`,
          excerpt: dec.coreContent,
          citation: dec.citation,
          chapterId: 'ch-sac-lenh-phap-quyen',
          score,
        });
      }
    }

    for (const pr of HCM_REVOLUTIONARY_PRESS_6) {
      const hay = normalizeVi(`${pr.paperName} ${pr.foundedYear} ${pr.penNamesUsed} ${pr.keyHighlights} ${pr.famousLesson}`);
      let score = 0;
      if (hay.includes(qNorm)) score += 14;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += baseTokens.includes(tok) ? 3 : 1.5;
      }
      if (score >= 4) {
        scoredDocs.push({
          id: pr.id,
          type: 'BÁO CHÍ',
          title: `${pr.paperName} (${pr.foundedYear})`,
          excerpt: pr.keyHighlights,
          citation: pr.citation,
          chapterId: 'ch-tho-ca-van-hoc',
          score,
        });
      }
    }

    return scoredDocs.sort((a, b) => b.score - a.score).slice(0, 6);
  }, [question]);

  const handleVoiceInput = () => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      emitLucianToast('Trình duyệt chưa hỗ trợ nhập giọng nói; bạn có thể gõ câu hỏi trực tiếp.', 'warning');
      return;
    }
    if (isListening) return;
    const rec = new SpeechRec();
    rec.lang = 'vi-VN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setIsListening(true);
    rec.onresult = (event: any) => {
      const transcript = event?.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setQuestion(transcript);
        emitLucianToast(`Đã nhận câu hỏi: “${transcript}”`, 'info', 2500);
      }
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);
    rec.start();
  };

  const handleReadRagAnswer = () => {
    if (!ragResults || ragResults.length === 0) return;
    if (isSpeaking) {
      hcmVoiceService.stop();
      setIsSpeaking(false);
      return;
    }
    const text = aiSynthesis?.answer
      ? aiSynthesis.answer
      : ragResults
          .map((r, i) => `Kết quả ${i + 1}: ${r.title}. ${r.excerpt}. Nguồn: ${r.citation}.`)
          .join(' ');
    setIsSpeaking(true);
    void hcmVoiceService.speak(text, () => setIsSpeaking(false));
  };

  const handleAskGemini = async () => {
    if (!question.trim() || !ragResults) return;
    setAiLoading(true);
    setAiSynthesis(null);
    try {
      const resp = await fetch('/api/ai-hub/ask-encyclopedia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: question.trim(), snippets: ragResults }),
      });
      const json = await resp.json();
      if (resp.ok && json?.success && json?.data?.answer) {
        setAiSynthesis({ answer: json.data.answer, engine: json.engine || 'GEMINI_AI', cached: json.cached });
        emitLucianToast(
          json.cached ? 'Đã tải câu trả lời AI từ bộ nhớ đệm (0 tốn token)!' : 'AI Gemini đã tổng hợp câu trả lời bám sát nguồn gốc!',
          'success'
        );
      } else {
        emitLucianToast(json?.error || 'Hệ thống AI tạm bận, bạn xem trực tiếp trích dẫn gốc bên dưới.', 'warning');
      }
    } catch {
      emitLucianToast('Không thể kết nối AI Hub lúc này.', 'warning');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <section className="rounded-3xl border border-amber-300/90 bg-gradient-to-br from-[#FFFDF7] via-white to-[#FDF6EA] p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-50 text-[#751D2C] border border-rose-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" /> CÔNG NGHỆ TRA CỨU BÁCH KHOA THÔNG MINH
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
            Hỏi – Đáp Trích dẫn Nguồn gốc (RAG) &amp; Đồ thị Tri thức Di sản
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-amber-300 bg-amber-50/70 p-1 self-start">
          <button
            type="button"
            onClick={() => setMode('RAG')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
              mode === 'RAG' ? 'bg-[#751D2C] text-white shadow-xs' : 'text-amber-950 hover:bg-amber-100'
            }`}
          >
            <Search className="h-3.5 w-3.5" /> Hỏi – Đáp trích dẫn
          </button>
          <button
            type="button"
            onClick={() => setMode('GRAPH')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors ${
              mode === 'GRAPH' ? 'bg-[#751D2C] text-white shadow-xs' : 'text-amber-950 hover:bg-amber-100'
            }`}
          >
            <Network className="h-3.5 w-3.5" /> Đồ thị Tri thức
          </button>
        </div>
      </div>

      {mode === 'RAG' ? (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Đặt câu hỏi về Bác Hồ (VD: Bút danh của Bác, Chùa Hội Khánh, Dĩ bất biến ứng vạn biến...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-amber-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#751D2C]/25"
              />
            </div>
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-extrabold border cursor-pointer transition-colors ${
                isListening
                  ? 'bg-rose-700 text-white border-rose-700 animate-pulse'
                  : 'bg-white text-[#751D2C] border-amber-300 hover:bg-amber-50'
              }`}
              title="Hỏi bằng giọng nói tiếng Việt"
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              {isListening ? 'Đang nghe...' : 'Hỏi bằng giọng nói'}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_QUESTIONS.map((sq) => (
              <button
                key={sq}
                type="button"
                onClick={() => setQuestion(sq)}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200/90 cursor-pointer"
              >
                {sq}
              </button>
            ))}
          </div>

          {ragResults && (
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-emerald-800">
                  Tìm thấy {ragResults.length} tư liệu đối chiếu chính thống (0% suy diễn, trích dẫn trực tiếp từ kho dữ liệu):
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {ragResults.length > 0 && (
                    <button
                      type="button"
                      disabled={aiLoading}
                      onClick={() => void handleAskGemini()}
                      className="hcm-btn-sheen inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-[#751D2C] hover:bg-[#5E1623] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                      {aiLoading ? 'AI đang tổng hợp...' : 'AI Gemini tổng hợp trả lời'}
                    </button>
                  )}
                  {ragResults.length > 0 && (
                    <button
                      type="button"
                      onClick={handleReadRagAnswer}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-rose-50 hover:bg-rose-100 text-[#751D2C] text-xs font-bold border border-rose-200 cursor-pointer"
                    >
                      {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                      {isSpeaking ? 'Dừng đọc' : 'Nghe tóm tắt'}
                    </button>
                  )}
                </div>
              </div>

              {aiSynthesis && (
                <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-[#FFFDF7] to-amber-50/60 p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-black text-[#751D2C]">
                      <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                      TỔNG HỢP BỞI {aiSynthesis.engine === 'GEMINI_AI' ? 'GEMINI AI (BÁM SÁT NGUỒN GỐC)' : 'HỆ THỐNG TRA CỨU'}
                    </span>
                    {aiSynthesis.cached && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Bộ nhớ đệm 0 token
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                    {aiSynthesis.answer}
                  </p>
                </div>
              )}

              {ragResults.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-xs text-slate-600">
                  Chưa có mục từ khớp chính xác cụm từ này. Hãy thử từ khóa ngắn hơn (ví dụ: <strong>Di chúc</strong>, <strong>Dân vận</strong>, <strong>Hội Khánh</strong>, <strong>bút danh</strong>, <strong>tượng đài</strong>).
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ragResults.map((res) => (
                    <div
                      key={res.id}
                      className="rounded-2xl border border-amber-200 bg-white p-3.5 flex flex-col justify-between gap-2"
                    >
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-50 text-rose-900 border border-rose-200">
                          {res.type === 'TOÀN TẬP' ? <Quote className="h-3 w-3" /> : <BookOpen className="h-3 w-3" />}
                          {res.type}
                        </span>
                        <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">{res.title}</h3>
                        <p className="text-xs text-slate-700 leading-relaxed">{res.excerpt}</p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <span className="text-[10.5px] font-semibold text-amber-900 truncate">{res.citation}</span>
                        {res.chapterId && (
                          <button
                            type="button"
                            onClick={() => onJumpToChapter(res.chapterId!)}
                            className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#751D2C] hover:underline shrink-0 cursor-pointer"
                          >
                            Mở chuyên đề <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-8 rounded-2xl border border-amber-200 bg-[#FAF6EE] p-2 overflow-x-auto">
            <svg viewBox="0 0 720 375" className="w-full min-w-[520px] h-auto" role="img" aria-label="Đồ thị Tri thức Chủ tịch Hồ Chí Minh">
              {GRAPH_EDGES.map(([aId, bId]) => {
                const a = GRAPH_NODES.find((n) => n.id === aId)!;
                const b = GRAPH_NODES.find((n) => n.id === bId)!;
                const highlighted = selectedNodeId === aId || selectedNodeId === bId;
                return (
                  <line
                    key={`${aId}-${bId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={highlighted ? '#751D2C' : '#D6C7B2'}
                    strokeWidth={highlighted ? 2.4 : 1.2}
                    strokeDasharray={highlighted ? undefined : '4 3'}
                  />
                );
              })}

              {GRAPH_NODES.map((node) => {
                const style = GROUP_COLORS[node.group];
                const isSelected = node.id === selectedNodeId;
                const r = node.group === 'CORE' ? 24 : isSelected ? 16 : 12;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle cx={node.x} cy={node.y} r={r + 7} fill="none" stroke="#D4A634" strokeWidth={2} opacity={0.85} />
                    )}
                    <circle cx={node.x} cy={node.y} r={r} fill={style.fill} stroke={style.stroke} strokeWidth={2.5} />
                    <text
                      x={node.x}
                      y={node.y + r + 14}
                      textAnchor="middle"
                      fontSize={node.group === 'CORE' ? 11.5 : 10}
                      fontWeight={isSelected || node.group === 'CORE' ? 800 : 600}
                      fill="#1E293B"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-amber-200 bg-white p-4 space-y-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-amber-50 text-amber-900 border border-amber-200">
              {GROUP_COLORS[activeNode.group].label}
            </span>
            <h3 className="text-base font-extrabold text-slate-900">{activeNode.label}</h3>
            <p className="text-xs text-slate-700 leading-relaxed">{activeNode.summary}</p>
            <p className="text-[11px] font-semibold text-amber-800 border-t border-slate-100 pt-2">
              Nguồn: {activeNode.citation}
            </p>
            <button
              type="button"
              onClick={() => onJumpToChapter(activeNode.chapterId)}
              className="hcm-btn-sheen w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5E1623] text-white px-4 py-2.5 text-xs font-extrabold cursor-pointer"
            >
              Mở chuyên đề liên quan <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  Info,
  PlusCircle,
  Scale,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from 'lucide-react';
import {
  requestAiModelSuggestion,
  type AiModelSuggestionResponse,
  type AiSuggestedModelDto,
} from '../services/communitySyncService';

const SAMPLE_PROMPTS = [
  'Khu phố có nhiều cô bác lớn tuổi và tiểu thương gặp khó khi cài VNeID và nộp dịch vụ công trực tuyến.',
  'Bộ phận Một cửa muốn rút ngắn thời gian chờ, nâng cao thái độ phục vụ và sự hài lòng của người dân.',
  'Sinh hoạt Chi bộ còn khô khan, muốn gắn với giải quyết kiến nghị dân sinh và trách nhiệm nêu gương.',
  'Trường học muốn đổi mới tiết chào cờ kể chuyện học Bác để học sinh hứng thú và làm việc tốt hằng tuần.',
  'Khu phố muốn xóa điểm rác tự phát, chỉnh trang tuyến hẻm xanh sạch đẹp gắn tuyên truyền lời Bác.',
  'Cơ sở tôn giáo muốn xây dựng Không gian Văn hóa Hồ Chí Minh gắn với chăm lo an sinh cho người yếu thế.',
];

export interface BrainModelItem {
  id: string;
  name: string;
  originUnit: string;
  locality: string;
  sector: string;
  sectorLabel: string;
  pillar: string;
  summary: string;
  measurableImpact: string;
  hcmLesson: string;
  isCustomContribution?: boolean;
}

export interface HcmAiModelAdvisorProps {
  onApplyToPractice6Ro?: (model: AiSuggestedModelDto) => void;
}

export const HcmAiModelAdvisor: React.FC<HcmAiModelAdvisorProps> = ({ onApplyToPractice6Ro }) => {
  const [problem, setProblem] = useState('');
  const [unitType, setUnitType] = useState('KHU_PHO');
  const [targetGroup, setTargetGroup] = useState('Nhân dân & Người cao tuổi tại Phường Thủ Dầu Một');
  const [scope, setScope] = useState('LINH_HOAT');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiModelSuggestionResponse | null>(null);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Bộ não Tri thức Mô hình Tiêu biểu Liên đơn vị
  const [brainModels, setBrainModels] = useState<BrainModelItem[]>([]);
  const [brainSectors, setBrainSectors] = useState<Record<string, string>>({});
  const [brainTotalUnits, setBrainTotalUnits] = useState(0);
  const [brainOpen, setBrainOpen] = useState(false);
  const [brainSectorFilter, setBrainSectorFilter] = useState('ALL');
  const [showAddModelForm, setShowAddModelForm] = useState(false);
  const [newModelName, setNewModelName] = useState('');
  const [newModelUnit, setNewModelUnit] = useState('');
  const [newModelSector, setNewModelSector] = useState('KHU_PHO');
  const [newModelSummary, setNewModelSummary] = useState('');
  const [newModelImpact, setNewModelImpact] = useState('');
  const [addingModel, setAddingModel] = useState(false);
  const [addModelNotice, setAddModelNotice] = useState('');

  const fetchBrainModels = async () => {
    try {
      const res = await fetch('/api/ai-hub/models-brain');
      const json = await res.json();
      if (json?.success && json?.data) {
        setBrainModels(Array.isArray(json.data.models) ? json.data.models : []);
        setBrainSectors(json.data.stats?.sectors || {});
        setBrainTotalUnits(Number(json.data.stats?.uniqueUnits || 0));
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    void fetchBrainModels();
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleAddExternalModel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModelName.trim() || !newModelUnit.trim() || !newModelSummary.trim()) return;
    setAddingModel(true);
    setAddModelNotice('');
    try {
      const res = await fetch('/api/ai-hub/models-brain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newModelName.trim(),
          originUnit: newModelUnit.trim(),
          sector: newModelSector,
          summary: newModelSummary.trim(),
          measurableImpact: newModelImpact.trim() || undefined,
        }),
      });
      const json = await res.json();
      if (json?.success) {
        setNewModelName('');
        setNewModelUnit('');
        setNewModelSummary('');
        setNewModelImpact('');
        setShowAddModelForm(false);
        setAddModelNotice('Đã nạp mô hình mới vào Bộ não Tri thức AI thành công! AI sẽ tự động tham chiếu mô hình này.');
        await fetchBrainModels();
      } else {
        setAddModelNotice(json?.error || 'Không thể nạp mô hình lúc này.');
      }
    } catch {
      setAddModelNotice('Lỗi kết nối khi nạp mô hình vào Bộ não AI.');
    } finally {
      setAddingModel(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem.trim()) return;
    setLoading(true);
    setError('');
    const data = await requestAiModelSuggestion({
      problem: problem.trim(),
      unitType,
      targetGroup,
      scope,
    });
    setLoading(false);
    if (!data || !data.ok) {
      setError('Không thể kết nối Trợ lý AI lúc này. Vui lòng thử lại sau.');
      return;
    }
    setResult(data);
  };

  const handleCopyModel = async (m: AiSuggestedModelDto) => {
    const text = [
      `MÔ HÌNH GỢI Ý THAM KHẢO: ${m.modelName}`,
      `Lý do phù hợp: ${m.matchReason}`,
      `Căn cứ văn bản: ${m.legalBasis.join('; ')}`,
      `Lời Bác dạy: ${m.hcmQuote}`,
      `KHUNG TRIỂN KHAI 6 RÕ:`,
      `- Rõ người: ${m.sixRoBlueprint.roNguoi}`,
      `- Rõ việc: ${m.sixRoBlueprint.roViec}`,
      `- Rõ thời gian: ${m.sixRoBlueprint.roThoiGian}`,
      `- Rõ trách nhiệm: ${m.sixRoBlueprint.roTrachNhiem}`,
      `- Rõ sản phẩm: ${m.sixRoBlueprint.roSanPham}`,
      `- Rõ thẩm quyền: ${m.sixRoBlueprint.roThamQuyen}`,
      `LỘ TRÌNH THẤM SÂU (TRI -> TÌNH -> HÀNH):`,
      `- Tri: ${m.thamSauRoadmap.tri}`,
      `- Tình: ${m.thamSauRoadmap.tinh}`,
      `- Hành: ${m.thamSauRoadmap.hanh}`,
      `(Lưu ý: Gợi ý mang tính tham khảo cho Phường Thủ Dầu Một, TP. Hồ Chí Minh)`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId((prev) => (prev === m.id ? null : prev)), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleToggleSpeech = (m: AiSuggestedModelDto) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === m.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const speech = `Mô hình gợi ý tham khảo: ${m.modelName}. ${m.matchReason}. Lời Bác dạy: ${m.hcmQuote}. Khung 6 rõ: Rõ người: ${m.sixRoBlueprint.roNguoi}. Rõ việc: ${m.sixRoBlueprint.roViec}. Rõ sản phẩm: ${m.sixRoBlueprint.roSanPham}.`;
    const utter = new SpeechSynthesisUtterance(speech);
    utter.lang = 'vi-VN';
    utter.rate = 0.98;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(m.id);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="space-y-5">
      {/* Intro Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-rose-50 border border-amber-300 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-900 text-amber-200 text-[11px] font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Trợ lý AI Tham vấn Mô hình Học &amp; Thực hành theo Bác</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full">
            <Info className="w-3.5 h-3.5" />
            <span>Gợi ý mang tính tham khảo</span>
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Đặt vấn đề thực tế tại Chi bộ, Khu phố, Cơ quan, Trường học hay Cơ sở tôn giáo — Trợ lý AI sẽ căn cứ{' '}
          <strong>Chỉ thị 07-CT/TW, Chỉ thị 21-CT/TU, Quy định 144-QĐ/TW, Kế hoạch 138-KH/TU</strong> và{' '}
          <strong>Bộ não Tri thức Liên đơn vị ({brainModels.length || 28} mô hình tiêu biểu)</strong> để gợi ý mô hình kèm khung triển khai <strong>“6 Rõ”</strong> và lộ trình <strong>Tri → Tình → Hành</strong>.
        </p>
      </div>

      {/* Bộ não Tri thức Mô hình Tiêu biểu Liên đơn vị */}
      <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-amber-50/40 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-900 text-amber-200">
              <Database className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs sm:text-sm font-black text-indigo-950">
                Bộ não Tri thức Liên đơn vị — {brainModels.length || 28} Mô hình tiêu biểu đang kết nối AI
              </h4>
              <p className="text-[11px] text-slate-600">
                Tổng hợp từ {brainTotalUnits || 28} đơn vị (Phường/Xã, UBND, Trường học, Bệnh viện, Tôn giáo, Doanh nghiệp, LLVT) làm ngữ cảnh RAG cho Gemini AI.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setBrainOpen(true);
                setShowAddModelForm((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900 text-amber-200 text-[11px] font-bold hover:brightness-110 cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Nạp mô hình đơn vị khác</span>
            </button>
            <button
              type="button"
              onClick={() => setBrainOpen((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-indigo-200 text-indigo-900 text-[11px] font-bold hover:bg-indigo-50 cursor-pointer"
            >
              <span>{brainOpen ? 'Thu gọn kho' : 'Xem kho mô hình'}</span>
              {brainOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {addModelNotice && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-900">
            ✓ {addModelNotice}
          </div>
        )}

        {brainOpen && (
          <div className="space-y-3 pt-2 border-t border-indigo-100">
            {showAddModelForm && (
              <form
                onSubmit={handleAddExternalModel}
                className="rounded-2xl bg-white border border-indigo-200 p-4 space-y-3 shadow-xs"
              >
                <div className="text-xs font-black text-indigo-950 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-indigo-700" />
                  <span>Kết nối thêm Mô hình tiêu biểu từ đơn vị bạn vào Bộ não AI</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                  <input
                    required
                    value={newModelName}
                    onChange={(e) => setNewModelName(e.target.value)}
                    placeholder="Tên mô hình tiêu biểu *"
                    className="px-3 py-2 rounded-xl border border-slate-300"
                  />
                  <input
                    required
                    value={newModelUnit}
                    onChange={(e) => setNewModelUnit(e.target.value)}
                    placeholder="Đơn vị nguồn (VD: Đảng ủy Phường X...) *"
                    className="px-3 py-2 rounded-xl border border-slate-300"
                  />
                  <select
                    value={newModelSector}
                    onChange={(e) => setNewModelSector(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    {Object.entries(brainSectors).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  required
                  rows={2}
                  value={newModelSummary}
                  onChange={(e) => setNewModelSummary(e.target.value)}
                  placeholder="Tóm tắt cách làm hay, sáng tạo để AI học hỏi & vận dụng... *"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    value={newModelImpact}
                    onChange={(e) => setNewModelImpact(e.target.value)}
                    placeholder="Hiệu quả đo lường (không bắt buộc)"
                    className="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={addingModel}
                    className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 cursor-pointer disabled:opacity-60"
                  >
                    {addingModel ? 'Đang nạp vào Bộ não...' : 'Lưu vào Bộ não AI'}
                  </button>
                </div>
              </form>
            )}

            {/* Filter pills by sector */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setBrainSectorFilter('ALL')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                  brainSectorFilter === 'ALL'
                    ? 'bg-indigo-900 text-amber-200'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-indigo-50'
                }`}
              >
                Tất cả ({brainModels.length})
              </button>
              {Object.entries(brainSectors).map(([secKey, secLabel]) => {
                const count = brainModels.filter((m) => m.sector === secKey).length;
                if (!count) return null;
                return (
                  <button
                    key={secKey}
                    type="button"
                    onClick={() => setBrainSectorFilter(secKey)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                      brainSectorFilter === secKey
                        ? 'bg-indigo-900 text-amber-200'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-indigo-50'
                    }`}
                  >
                    {secLabel} ({count})
                  </button>
                );
              })}
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
              {brainModels
                .filter((m) => brainSectorFilter === 'ALL' || m.sector === brainSectorFilter)
                .map((bm) => (
                  <div
                    key={bm.id}
                    className="rounded-2xl bg-white border border-indigo-100 p-3 space-y-1.5 hover:border-indigo-300 transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800">
                        {bm.sectorLabel}
                      </span>
                      {bm.isCustomContribution && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                          Mới nạp
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-black text-slate-900">{bm.name}</div>
                    <div className="text-[11px] font-semibold text-rose-800">🏛️ {bm.originUnit}</div>
                    <p className="text-[11px] text-slate-600 line-clamp-2">{bm.summary}</p>
                    <div className="pt-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setProblem(
                            `Học hỏi mô hình "${bm.name}" của ${bm.originUnit} để triển khai sáng tạo, phù hợp thực tế tại đơn vị Phường Thủ Dầu Một.`
                          );
                          setBrainOpen(false);
                        }}
                        className="text-[11px] font-bold text-indigo-700 hover:text-indigo-950 cursor-pointer"
                      >
                        ✨ Lấy cảm hứng hỏi AI →
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-rose-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div>
          <label className="text-xs font-black text-rose-950 block mb-1.5">
            1. Đặt vấn đề thực tiễn hoặc câu hỏi bạn cần gợi ý mô hình *
          </label>
          <textarea
            rows={3}
            required
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Ví dụ: Khu phố có nhiều cô bác cao tuổi chưa quen nộp dịch vụ công trực tuyến, Chi bộ muốn xây dựng mô hình học theo Bác thiết thực, không tốn kinh phí..."
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-700"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SAMPLE_PROMPTS.map((sp, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setProblem(sp)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200/80 cursor-pointer transition text-left"
              >
                💡 {sp.length > 62 ? sp.slice(0, 62) + '…' : sp}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">2. Loại hình đơn vị</label>
            <select
              value={unitType}
              onChange={(e) => setUnitType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
            >
              <option value="KHU_PHO">Chi bộ / Khu phố</option>
              <option value="CO_QUAN_UBND">Cơ quan hành chính / Bộ phận Một cửa</option>
              <option value="TRUONG_HOC">Trường học / Giáo viên &amp; Học sinh</option>
              <option value="DOAN_THE">MTTQ &amp; Đoàn thể (Đoàn TN, Phụ nữ, CCB)</option>
              <option value="TON_GIAO">Cơ sở tôn giáo / Tín ngưỡng</option>
              <option value="DOANH_NGHIEP">Doanh nghiệp / Khu nhà trọ công nhân / Chợ</option>
              <option value="Y_TE">Y tế / Bệnh viện / Trạm Y tế</option>
              <option value="LLVT">Lực lượng Vũ trang / Công an</option>
            </select>
          </div>
          <div>
            <label className="font-bold text-slate-700 block mb-1">3. Đối tượng thụ hưởng</label>
            <input
              type="text"
              value={targetGroup}
              onChange={(e) => setTargetGroup(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label className="font-bold text-slate-700 block mb-1">4. Định hướng nguồn lực</label>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
            >
              <option value="LINH_HOAT">Linh hoạt, thực chất, dễ nhân rộng</option>
              <option value="KHONG_DONG">Ưu tiên mô hình 0 đồng / Xã hội hóa</option>
              <option value="CHUYEN_DOI_SO">Ưu tiên Chuyển đổi số &amp; Mã QR</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs sm:text-sm hover:brightness-110 cursor-pointer shadow-sm disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'Trợ lý AI đang phân tích căn cứ & đề xuất...' : 'Phân tích & Gợi ý Mô hình theo Bác'}</span>
          </button>
        </div>
      </form>

      {error && (
        <div className="rounded-2xl bg-rose-50 border border-rose-300 p-4 text-xs font-bold text-rose-900">
          {error}
        </div>
      )}

      {/* AI Results */}
      {result && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-emerald-50/90 border border-emerald-300 p-4 text-xs sm:text-sm text-emerald-950 leading-relaxed">
            <div className="flex items-center justify-between gap-2 mb-1">
              <strong className="text-emerald-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <span>Nhận định &amp; Định hướng tiếp cận</span>
              </strong>
              <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-emerald-800">
                {result.engine === 'GEMINI_AI' ? 'Gemini AI + Kho Quy định' : 'Hệ tri thức Quy định & Thực tiễn TP.HCM'}
              </span>
            </div>
            <p>{result.analysis}</p>
            {result.inspiredByModels && result.inspiredByModels.length > 0 && (
              <div className="mt-2.5 pt-2.5 border-t border-emerald-200/80 space-y-1">
                <div className="text-[11px] font-black text-emerald-900">
                  🧠 Bộ não Tri thức AI đã tham chiếu kinh nghiệm từ các đơn vị:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {result.inspiredByModels.map((ref) => (
                    <span
                      key={ref.id}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-emerald-200 text-[11px] text-emerald-900 font-semibold"
                    >
                      🏛️ {ref.originUnit} · {ref.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5">
            {result.suggestions.map((m, idx) => {
              const isSpeaking = speakingId === m.id;
              const isCopied = copiedId === m.id;
              return (
                <div
                  key={m.id || idx}
                  className="rounded-3xl border-2 border-amber-300/90 bg-white p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="space-y-1">
                      <span className="text-[11px] font-black uppercase tracking-wider text-rose-800">
                        Đề xuất tham khảo #{idx + 1}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-black text-slate-900">{m.modelName}</h3>
                      <p className="text-xs sm:text-sm text-slate-600">{m.matchReason}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleSpeech(m)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                          isSpeaking
                            ? 'bg-rose-900 text-amber-200'
                            : 'bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{isSpeaking ? 'Dừng' : 'Nghe'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleCopyModel(m)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isCopied ? 'Đã chép' : 'Sao chép'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Legal basis + Uncle Ho Quote */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                      <div className="text-[11px] font-black uppercase text-slate-700 flex items-center gap-1.5">
                        <Scale className="w-3.5 h-3.5 text-rose-800" />
                        <span>Căn cứ quy định &amp; văn bản chỉ đạo</span>
                      </div>
                      <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1">
                        {m.legalBasis.map((lb, i) => (
                          <li key={i}>{lb}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-3.5 space-y-1.5">
                      <div className="text-[11px] font-black uppercase text-rose-900 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-rose-800" />
                        <span>Lời Bác Hồ dạy gắn với mô hình</span>
                      </div>
                      <p className="text-xs sm:text-sm italic text-rose-950 leading-relaxed">{m.hcmQuote}</p>
                    </div>
                  </div>

                  {/* 6 Rõ Blueprint */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase tracking-wider text-rose-900">
                      Gợi ý khung triển khai theo phương châm “6 Rõ”
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                      {[
                        { label: '1. Rõ người', val: m.sixRoBlueprint.roNguoi },
                        { label: '2. Rõ việc', val: m.sixRoBlueprint.roViec },
                        { label: '3. Rõ thời gian', val: m.sixRoBlueprint.roThoiGian },
                        { label: '4. Rõ trách nhiệm', val: m.sixRoBlueprint.roTrachNhiem },
                        { label: '5. Rõ sản phẩm', val: m.sixRoBlueprint.roSanPham },
                        { label: '6. Rõ thẩm quyền', val: m.sixRoBlueprint.roThamQuyen },
                      ].map((cell) => (
                        <div key={cell.label} className="rounded-xl bg-rose-50/40 border border-rose-200/70 p-2.5">
                          <div className="font-black text-rose-900 text-[11px]">{cell.label}</div>
                          <div className="text-slate-700 mt-0.5 leading-relaxed">{cell.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3-tier Thấm sâu */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                    <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3">
                      <div className="font-black text-indigo-900 text-[11px]">Tầng 1 · TRI (Hiểu sâu sắc)</div>
                      <p className="text-slate-700 mt-1">{m.thamSauRoadmap.tri}</p>
                    </div>
                    <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3">
                      <div className="font-black text-amber-950 text-[11px]">Tầng 2 · TÌNH (Chạm cảm xúc)</div>
                      <p className="text-slate-700 mt-1">{m.thamSauRoadmap.tinh}</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3">
                      <div className="font-black text-emerald-900 text-[11px]">Tầng 3 · HÀNH (Chuyển hành động)</div>
                      <p className="text-slate-700 mt-1">{m.thamSauRoadmap.hanh}</p>
                    </div>
                  </div>

                  {onApplyToPractice6Ro && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onApplyToPractice6Ro(m)}
                        className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs inline-flex items-center justify-center gap-2 hover:brightness-110 cursor-pointer shadow-sm"
                      >
                        <Wand2 className="w-4 h-4" />
                        <span>Nạp mô hình gợi ý này vào Phiếu Thực Hành 6 Rõ để triển khai</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-slate-100 border border-slate-200 p-3.5 text-[11.5px] text-slate-600 flex items-start gap-2">
            <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <span>
              <strong>Lưu ý tham khảo:</strong> {result.disclaimer}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export const HcmAiModelAdvisorModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onApplyToPractice6Ro?: (model: AiSuggestedModelDto) => void;
}> = ({ isOpen, onClose, onApplyToPractice6Ro }) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-slate-50 rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-amber-300 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <div>
              <h2 className="font-serif text-base sm:text-lg font-black">
                AI Gợi Ý Mô Hình Học Tập &amp; Thực Hành Theo Bác (Tham Khảo)
              </h2>
              <p className="text-[11px] text-rose-100">
                Phường Thủ Dầu Một, TP. Hồ Chí Minh · Chỉ thị 07-CT/TW &amp; Chỉ thị 21-CT/TU
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-6 overflow-y-auto">
          <HcmAiModelAdvisor
            onApplyToPractice6Ro={
              onApplyToPractice6Ro
                ? (model) => {
                    onApplyToPractice6Ro(model);
                    onClose();
                  }
                : undefined
            }
          />
        </div>
      </div>
    </div>
  );
};

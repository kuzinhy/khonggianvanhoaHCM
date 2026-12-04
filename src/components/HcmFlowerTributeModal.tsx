import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../AppContext';
import {
  Heart,
  Sparkles,
  X,
  Share2,
  Download,
  CheckCircle2,
  User,
  Building2,
  Calendar,
  Flame,
  Award,
  RefreshCw,
  Volume2,
} from 'lucide-react';

interface FlowerTribute {
  id: string;
  flowerType: 'PINK' | 'GOLD' | 'WHITE';
  authorName: string;
  roleOrUnit: string;
  category: 'Cán bộ & Đảng viên' | 'Đoàn viên & Thanh niên' | 'Giáo viên & Trí thức' | 'Thiếu niên & Nhi đồng' | 'Nhân dân cơ sở';
  message: string;
  hasIncense: boolean;
  timestamp: string;
  certificateCode: string;
}

interface HcmFlowerTributeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGoldenBook?: () => void;
}

// Chime sound generator using Web Audio API
function playTempleChime() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    // Harmonic bell chime frequencies
    const freqs = [528, 792, 1056, 1584];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const baseVol = 0.15 / (idx + 1);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(baseVol, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 3.3);
    });
  } catch (err) {
    // Ignore audio context errors silently
  }
}

const LOTUS_VARIANTS = [
  {
    type: 'PINK' as const,
    title: 'Đóa Sen Hồng Son Sắt',
    meaning: 'Tượng trưng cho lòng biết ơn vô hạn, thủy chung son sắt với lý tưởng độc lập dân tộc và CNXH của Người.',
    badgeBg: 'bg-rose-100 text-rose-900 border-rose-300',
    colorHex: '#E11D48',
    glowHex: 'rgba(225, 29, 72, 0.35)',
    icon: '🌸',
  },
  {
    type: 'GOLD' as const,
    title: 'Đóa Sen Vàng Phụng Sự',
    meaning: 'Tượng trưng cho khát vọng cống hiến, tinh thần đổi mới, phụng sự Tổ quốc và phục vụ Nhân dân.',
    badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
    colorHex: '#D97706',
    glowHex: 'rgba(217, 119, 6, 0.35)',
    icon: '🌼',
  },
  {
    type: 'WHITE' as const,
    title: 'Đóa Sen Trắng Thanh Khiết',
    meaning: 'Tượng trưng cho nếp sống cần kiệm, chí công vô tư, giữ gìn đạo đức cách mạng trong sáng theo gương Bác.',
    badgeBg: 'bg-slate-100 text-slate-800 border-slate-300',
    colorHex: '#64748B',
    glowHex: 'rgba(100, 116, 139, 0.35)',
    icon: '🤍',
  },
];

const PRESET_MESSAGES = [
  'Nguyện suốt đời học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách của Bác.',
  'Quyết tâm rèn luyện chuẩn mực đạo đức cách mạng theo Quy định 144-QĐ/TW, tận tụy phục vụ Nhân dân.',
  'Tuổi trẻ Thủ Dầu Một nguyện là ngọn cờ đầu trong học tập, lao động sáng tạo và xung kích vì cộng đồng.',
  'Kính dâng lên Bác những đóa hoa việc tốt mỗi ngày, xây dựng quê hương Đất Thủ ngày càng văn minh, giàu đẹp.',
  'Thực hiện lời Bác dặn: Nói đi đôi với làm, việc gì lợi cho dân ta phải hết sức làm.',
];

const STORAGE_KEY = 'hcm_tributes_v2';
const TOTAL_COUNT_KEY = 'hcm_tribute_total_counter';

export const HcmFlowerTributeModal: React.FC<HcmFlowerTributeModalProps> = ({
  isOpen,
  onClose,
  onOpenGoldenBook,
}) => {
  const { currentUser } = useApp();
  const [flowerType, setFlowerType] = useState<'PINK' | 'GOLD' | 'WHITE'>('PINK');
  const [hasIncense, setHasIncense] = useState(true);
  const [authorName, setAuthorName] = useState('');
  const [roleOrUnit, setRoleOrUnit] = useState('');
  const [category, setCategory] = useState<FlowerTribute['category']>('Cán bộ & Đảng viên');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTribute, setSubmittedTribute] = useState<FlowerTribute | null>(null);
  const [totalCount, setTotalCount] = useState(12860);
  const [recentTributes, setRecentTributes] = useState<FlowerTribute[]>([]);
  const [activeTab, setActiveTab] = useState<'OFFER' | 'WALL' | 'CERT'>('OFFER');

  // Tự động điền thông tin khi người dùng đã đăng nhập
  useEffect(() => {
    if (isOpen && currentUser && currentUser.role !== 'VIEWER') {
      if (currentUser.name && !authorName) {
        setAuthorName(currentUser.name);
      }
      if (!roleOrUnit) {
        setRoleOrUnit(currentUser.unit || currentUser.khuPho || 'Phường Thủ Dầu Một');
      }
      if (currentUser.affiliation === 'Đảng viên') {
        setCategory('Cán bộ & Đảng viên');
      } else if (currentUser.affiliation === 'Đoàn viên' || currentUser.affiliation === 'Thanh niên') {
        setCategory('Đoàn viên & Thanh niên');
      } else if (currentUser.affiliation === 'Hội viên') {
        setCategory('Nhân dân cơ sở');
      }
    }
  }, [isOpen, currentUser]);

  useEffect(() => {
    try {
      const storedCount = localStorage.getItem(TOTAL_COUNT_KEY);
      if (storedCount) {
        setTotalCount(parseInt(storedCount, 10));
      } else {
        localStorage.setItem(TOTAL_COUNT_KEY, '12860');
      }

      const storedList = localStorage.getItem(STORAGE_KEY);
      if (storedList) {
        setRecentTributes(JSON.parse(storedList));
      } else {
        const seedTributes: FlowerTribute[] = [
          {
            id: 'tr-01',
            flowerType: 'PINK',
            authorName: 'Đ/c Nguyễn Văn An',
            roleOrUnit: 'Đảng bộ phường Thủ Dầu Một',
            category: 'Cán bộ & Đảng viên',
            message: 'Kính dâng Bác đóa sen hồng son sắt. Cán bộ, đảng viên nguyện gương mẫu, liêm chính, trọn đời vì hạnh phúc nhân dân.',
            hasIncense: true,
            timestamp: 'Hôm nay lúc 08:30',
            certificateCode: 'KGVH-2026-0830',
          },
          {
            id: 'tr-02',
            flowerType: 'GOLD',
            authorName: 'Chi đoàn Khu phố 3',
            roleOrUnit: 'Đoàn Thanh niên Phường',
            category: 'Đoàn viên & Thanh niên',
            message: 'Tuổi trẻ Thủ Dầu Một dâng Bác đóa sen vàng khát vọng, xung kích xây dựng đô thị văn minh, chuyển đổi số.',
            hasIncense: true,
            timestamp: 'Hôm nay lúc 09:15',
            certificateCode: 'KGVH-2026-0915',
          },
          {
            id: 'tr-03',
            flowerType: 'WHITE',
            authorName: 'Cô giáo Trần Mai Anh',
            roleOrUnit: 'Trường Tiểu học Phú Cường',
            category: 'Giáo viên & Trí thức',
            message: 'Ghi nhớ lời Bác: Vì lợi ích trăm năm trồng người. Dâng Bác đóa sen trắng thanh bạch và tấm lòng yêu trò.',
            hasIncense: true,
            timestamp: 'Hôm nay lúc 09:45',
            certificateCode: 'KGVH-2026-0945',
          },
        ];
        setRecentTributes(seedTributes);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTributes));
      }
    } catch {
      // Ignore localStorage issues
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !message.trim()) return;

    setIsSubmitting(true);
    playTempleChime();

    const now = new Date();
    const dateStr = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
    const code = `KGVH-TDM-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newTribute: FlowerTribute = {
      id: `tr_${Date.now()}`,
      flowerType,
      authorName: authorName.trim(),
      roleOrUnit: roleOrUnit.trim() || 'Nhân dân Phường Thủ Dầu Một',
      category,
      message: message.trim(),
      hasIncense,
      timestamp: dateStr,
      certificateCode: code,
    };

    setTimeout(() => {
      const updatedList = [newTribute, ...recentTributes].slice(0, 30);
      setRecentTributes(updatedList);
      const updatedCount = totalCount + 1;
      setTotalCount(updatedCount);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
        localStorage.setItem(TOTAL_COUNT_KEY, updatedCount.toString());
      } catch {
        // Ignore storage error
      }

      setSubmittedTribute(newTribute);
      setIsSubmitting(false);
      setActiveTab('CERT');
    }, 700);
  };

  const currentLotus = LOTUS_VARIANTS.find((l) => l.type === flowerType) || LOTUS_VARIANTS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-2 border-amber-300 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-labelledby="tribute-modal-title"
      >
        {/* Header Tôn Nghiêm */}
        <div
          className="relative px-5 py-4 text-white overflow-hidden shrink-0 border-b border-amber-400/40"
          style={{
            background: 'linear-gradient(135deg, #4A0E17 0%, #751D2C 60%, #9E2A2B 100%)',
          }}
        >
          {/* Subtle Watermark */}
          <div
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath fill='%23ffffff' d='M40 0L48 12h16L52 20l8 12-20-8-20 8 8-12-12-8h16z'/%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 p-1 flex items-center justify-center shadow-lg border border-amber-200 shrink-0">
                <img
                  src="/assets/hcm-space/logo-sen-gold-transparent.png"
                  alt="Sen vàng"
                  className="w-full h-full object-contain filter drop-shadow-xs"
                />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-amber-200 font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  NGHI LỄ DI SẢN SỐ · TÔN VINH &amp; TRI ÂN
                </span>
                <h3 id="tribute-modal-title" className="text-base sm:text-lg font-bold font-serif text-white tracking-tight">
                  Kính Dâng Hoa Sen &amp; Nén Tâm Hương Lên Bác Hồ
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-amber-200/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Đóng cửa sổ"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="relative mt-3.5 flex items-center gap-2 pt-2 border-t border-white/10 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('OFFER')}
              className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-all ${
                activeTab === 'OFFER'
                  ? 'bg-amber-400 text-[#4A0E17] shadow-sm'
                  : 'text-amber-100 hover:bg-white/10'
              }`}
            >
              🌸 Kính Dâng Hoa &amp; Tâm Hương
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('WALL')}
              className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-all ${
                activeTab === 'WALL'
                  ? 'bg-amber-400 text-[#4A0E17] shadow-sm'
                  : 'text-amber-100 hover:bg-white/10'
              }`}
            >
              🕊️ Vườn Sen Tri Ân ({totalCount.toLocaleString('vi-VN')})
            </button>
            {submittedTribute && (
              <button
                type="button"
                onClick={() => setActiveTab('CERT')}
                className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-all ${
                  activeTab === 'CERT'
                    ? 'bg-amber-400 text-[#4A0E17] shadow-sm'
                    : 'text-amber-100 hover:bg-white/10'
                }`}
              >
                📜 Chứng Nhận Tấm Lòng Tri Ân
              </button>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gradient-to-b from-[#FAF5EA]/50 via-white to-[#FBF8F2]">
          {activeTab === 'OFFER' && (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Counter Highlight Banner */}
              <div className="flex items-center justify-between rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-2.5 text-xs text-amber-950">
                <span className="font-semibold flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-600 fill-rose-600" />
                  Tấm lòng thành kính của đồng bào, cán bộ:
                </span>
                <span className="font-mono font-black text-amber-900 text-sm">
                  {totalCount.toLocaleString('vi-VN')} đóa sen đã dâng
                </span>
              </div>

              {/* Step 1: Chọn Đóa Sen */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                  1. Chọn đóa sen kính dâng lên Bác
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {LOTUS_VARIANTS.map((lotus) => {
                    const isSelected = flowerType === lotus.type;
                    return (
                      <button
                        key={lotus.type}
                        type="button"
                        onClick={() => setFlowerType(lotus.type)}
                        className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                          isSelected
                            ? 'border-amber-500 bg-amber-50 shadow-md ring-2 ring-amber-400/40'
                            : 'border-slate-200 bg-white hover:border-amber-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-2xl">{lotus.icon}</span>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-amber-600" />
                          )}
                        </div>
                        <h4 className="text-xs font-bold text-slate-900">{lotus.title}</h4>
                        <p className="text-[10.5px] text-slate-500 leading-snug">{lotus.meaning}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Thắp Nén Tâm Hương */}
              <div className="rounded-2xl border border-amber-200 bg-white p-3.5 flex items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    hasIncense ? 'bg-orange-500 text-white shadow-xs' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <Flame className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      Thắp nén tâm hương thành kính
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Tâm hương trầm mặc, thể hiện lòng biết ơn vô hạn của thế hệ hôm nay.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setHasIncense(!hasIncense)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    hasIncense
                      ? 'bg-orange-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {hasIncense ? 'Đã thắp hương ✓' : 'Thắp hương'}
                </button>
              </div>

              {/* Step 3: Thông tin người dâng */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-amber-700" />
                    <span>Họ và tên / Đơn vị dâng hoa: *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Ví dụ: Đ/c Lê Văn Hòa..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-amber-700" />
                    <span>Chi bộ / Khu phố / Đơn vị công tác:</span>
                  </label>
                  <input
                    type="text"
                    value={roleOrUnit}
                    onChange={(e) => setRoleOrUnit(e.target.value)}
                    placeholder="Ví dụ: Chi bộ Khu phố 1, Phường Thủ Dầu Một..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs font-medium"
                  />
                </div>
              </div>

              {/* Step 4: Đối tượng */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Thuộc khối / lực lượng:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(['Cán bộ & Đảng viên', 'Đoàn viên & Thanh niên', 'Giáo viên & Trí thức', 'Thiếu niên & Nhi đồng', 'Nhân dân cơ sở'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        category === cat
                          ? 'bg-[#751D2C] text-amber-200 shadow-2xs'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 5: Lời tri ân / Lời hứa */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">
                    Lời hứa tu dưỡng &amp; tâm nguyện dâng Bác: *
                  </label>
                  <span className="text-[10.5px] text-slate-400">Gợi ý nhanh:</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-2">
                  {PRESET_MESSAGES.slice(0, 3).map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMessage(p)}
                      className="text-[10px] text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-lg transition truncate max-w-full text-left cursor-pointer"
                    >
                      ✦ {p.slice(0, 50)}...
                    </button>
                  ))}
                </div>

                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Viết lời tri ân thiêng liêng hoặc lời hứa rèn luyện theo tấm gương đạo đức Bác Hồ..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs font-medium leading-relaxed"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Âm thanh khánh ngân vang khi dâng hoa</span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    Đóng
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !authorName.trim() || !message.trim()}
                    className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9E2A2B] hover:from-[#5C1622] hover:to-[#7E2122] text-amber-300 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                        <span>Đang kính dâng...</span>
                      </>
                    ) : (
                      <>
                        <span>Kính Dâng Lên Bác</span>
                        <span className="text-base">🌸</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}

          {activeTab === 'WALL' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-4 text-center space-y-1">
                <h4 className="text-sm font-bold text-[#751D2C] font-serif">
                  Vườn Sen Tri Ân Của Đồng Bào &amp; Cán Bộ Phường Thủ Dầu Một
                </h4>
                <p className="text-xs text-slate-600">
                  Tổng số: <strong className="text-amber-800 font-mono text-sm">{totalCount.toLocaleString('vi-VN')}</strong> đóa sen và nén tâm hương đã được kính dâng lên Chủ tịch Hồ Chí Minh.
                </p>
              </div>

              <div className="space-y-3">
                {recentTributes.map((tr) => {
                  const lotusCfg = LOTUS_VARIANTS.find((l) => l.type === tr.flowerType) || LOTUS_VARIANTS[0];
                  return (
                    <article
                      key={tr.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2 hover:border-amber-300 transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{lotusCfg.icon}</span>
                          <div>
                            <h5 className="text-xs font-bold text-slate-900">{tr.authorName}</h5>
                            <p className="text-[10px] text-slate-500">{tr.roleOrUnit}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${lotusCfg.badgeBg}`}>
                            {lotusCfg.title.split(' ')[2]}
                          </span>
                          {tr.hasIncense && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-orange-50 text-orange-800 border border-orange-200 flex items-center gap-1">
                              <Flame className="w-2.5 h-2.5" />
                              Tâm hương
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-slate-700 italic font-serif leading-relaxed pl-7 border-l-2 border-amber-300">
                        "{tr.message}"
                      </p>
                      <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 pl-7">
                        <span>{tr.category}</span>
                        <span>{tr.timestamp}</span>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('OFFER')}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Kính Dâng Đóa Sen Của Bạn</span>
                  <span>🌸</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'CERT' && submittedTribute && (
            <div className="space-y-4">
              {/* Tấm Giấy Chứng Nhận Tấm Lòng Tri Ân Số */}
              <div
                className="relative rounded-3xl border-4 border-double border-amber-400 p-6 sm:p-8 bg-[#FFFDF9] shadow-xl text-center space-y-4 overflow-hidden"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, rgba(217, 191, 151, 0.15) 0%, transparent 80%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath fill='%23C5A880' fill-opacity='0.04' d='M40 0L48 12h16L52 20l8 12-20-8-20 8 8-12-12-8h16z'/%3E%3C/svg%3E")`,
                }}
              >
                {/* Góc Hoa Văn Trống Đồng */}
                <div className="absolute top-2 left-2 text-amber-300/40 font-mono text-xs">╔══</div>
                <div className="absolute top-2 right-2 text-amber-300/40 font-mono text-xs">══╗</div>
                <div className="absolute bottom-2 left-2 text-amber-300/40 font-mono text-xs">╚══</div>
                <div className="absolute bottom-2 right-2 text-amber-300/40 font-mono text-xs">══╝</div>

                {/* Biểu trưng đỉnh */}
                <div className="flex flex-col items-center justify-center space-y-1">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-300 to-amber-600 p-1 flex items-center justify-center shadow-lg border-2 border-white">
                    <img
                      src="/assets/hcm-space/logo-sen-gold-transparent.png"
                      alt="Logo Sen"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-amber-800 font-extrabold mt-1">
                    KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH · PHƯỜNG THỦ DẦU MỘT
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black font-serif text-[#751D2C] tracking-wide">
                    GIẤY CHỨNG NHẬN TẤM LÒNG TRI ÂN SỐ
                  </h3>
                  <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent my-1" />
                </div>

                {/* Nội dung chứng nhận */}
                <div className="space-y-2 text-xs sm:text-sm text-slate-800 leading-relaxed max-w-lg mx-auto">
                  <p>Trân trọng ghi nhận và tôn vinh tấm lòng thành kính của:</p>
                  <p className="text-lg sm:text-xl font-bold font-serif text-[#751D2C] uppercase tracking-wide">
                    {submittedTribute.authorName}
                  </p>
                  <p className="text-xs text-slate-600 font-medium">
                    {submittedTribute.roleOrUnit} · ({submittedTribute.category})
                  </p>

                  <div className="my-3 p-3 rounded-2xl bg-amber-50/80 border border-amber-200">
                    <p className="text-xs text-amber-950 font-serif italic leading-relaxed">
                      "{submittedTribute.message}"
                    </p>
                  </div>

                  <p className="text-xs text-slate-600">
                    Đã kính dâng <strong>{currentLotus.title}</strong>{' '}
                    {submittedTribute.hasIncense && 'cùng nén tâm hương tưởng niệm'}{' '}
                    lên Chủ tịch Hồ Chí Minh vĩ đại.
                  </p>
                </div>

                {/* Con dấu & Mã xác thực */}
                <div className="pt-3 border-t border-amber-200/80 flex flex-wrap items-center justify-between text-[11px] text-slate-500 gap-3">
                  <div className="text-left font-mono">
                    <p className="text-amber-800 font-bold">Mã xác thực: {submittedTribute.certificateCode}</p>
                    <p className="text-[10px]">Ngày ghi nhận: {submittedTribute.timestamp}</p>
                  </div>
                  <div className="rounded-xl border border-red-300 bg-red-50/80 px-3 py-1.5 text-red-900 font-bold text-center">
                    <div className="text-[9px] uppercase tracking-wider text-red-700">BAN CHỈ ĐẠO KGVH-HCM</div>
                    <div className="text-xs">ĐÃ XÁC THỰC SỐ ✓</div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl border border-amber-300 bg-white hover:bg-amber-50 text-xs font-bold text-amber-900 shadow-2xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>In / Lưu Giấy Chứng Nhận</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: 'Giấy Chứng Nhận Tấm Lòng Tri Ân Bác Hồ',
                        text: `${submittedTribute.authorName} vừa kính dâng đóa sen tri ân Bác Hồ tại Không Gian Văn Hóa Hồ Chí Minh Phường Thủ Dầu Một.`,
                        url: window.location.href,
                      }).catch(() => {});
                    } else {
                      navigator.clipboard?.writeText(window.location.href);
                      alert('Đã sao chép liên kết để chia sẻ!');
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Chia Sẻ Tấm Lòng Tri Ân</span>
                </button>
                {onOpenGoldenBook && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenGoldenBook();
                    }}
                    className="px-4 py-2 rounded-xl bg-[#751D2C] hover:bg-[#5C1622] text-amber-300 text-xs font-bold shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Xem Sổ Vàng Truyền Thống</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

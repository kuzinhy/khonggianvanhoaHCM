import React, { useMemo, useState } from 'react';
import {
  Archive,
  Search,
  Filter,
  ChevronRight,
  X,
  MapPin,
  Calendar,
  ShieldCheck,
  Image as ImageIcon,
  FileText,
  Mic,
  Film,
  Box,
  ArrowLeft,
  Heart,
  Users,
  Sparkles,
  Landmark,
  BookOpen,
  Award,
  Send,
} from 'lucide-react';
import {
  ARTIFACT_ITEMS,
  ARTIFACT_CATEGORY_INFO,
  ARTIFACT_DONATION_GUIDELINES,
  ARTIFACT_CONTRIBUTION_STATS,
  VERIFICATION_INFO,
  DIGITIZED_FORMAT_INFO,
  getArtifactStats,
  type ArtifactItem,
  type ArtifactCategory,
  type VerificationStatus,
} from '../data/hcmArtifactArchiveData';
import { hcmSfx } from '../services/hcmSoundEffects';
import { HcmArtifactDonationModal } from './HcmArtifactDonationModal';

interface HcmArtifactArchiveViewProps {
  onBackToFoyer?: () => void;
  onNavigateTab?: (tab: string) => void;
}

const MEDIA_ICON: Record<ArtifactItem['mediaHint'], React.ComponentType<{ className?: string }>> = {
  document: FileText,
  image: ImageIcon,
  audio: Mic,
  video: Film,
  object: Box,
};

export const HcmArtifactArchiveView: React.FC<HcmArtifactArchiveViewProps> = ({
  onBackToFoyer,
  onNavigateTab,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ArtifactCategory>('ALL');
  const [verificationFilter, setVerificationFilter] = useState<'ALL' | VerificationStatus>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<ArtifactItem | null>(null);
  const [donationOpen, setDonationOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const stats = useMemo(() => getArtifactStats(), []);

  const filteredItems = useMemo(() => {
    return ARTIFACT_ITEMS.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      if (verificationFilter !== 'ALL' && item.verification !== verificationFilter) return false;
      if (searchTerm.trim()) {
        const t = searchTerm.toLowerCase();
        return (
          item.name.toLowerCase().includes(t) ||
          item.summary.toLowerCase().includes(t) ||
          item.description.toLowerCase().includes(t) ||
          item.provenance.toLowerCase().includes(t) ||
          item.keywords.some((k) => k.toLowerCase().includes(t)) ||
          item.era.toLowerCase().includes(t)
        );
      }
      return true;
    });
  }, [categoryFilter, verificationFilter, searchTerm]);

  const handleSuccessNotice = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  return (
    <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackToFoyer}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-900 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Về trang chủ
          </button>
          <div className="flex items-center gap-3">
            <span className="p-3 rounded-2xl bg-gradient-to-br from-amber-700 to-[#92400E] text-amber-200 shadow-lg">
              <Archive className="w-7 h-7" />
            </span>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                Hiện Vật & Lưu Trữ Số
              </h1>
              <p className="text-sm text-slate-600 max-w-2xl">
                Bộ sưu tập tư liệu, hiện vật, kỷ vật được số hóa lưu giữ tại KGVH Phường Thủ Dầu Một —
                nơi mỗi món đồ là một trang sử sống.
              </p>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => { hcmSfx.playClick(800); setDonationOpen(true); }}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-[#92400E] text-white font-bold text-sm shadow-md hover:from-amber-800 hover:to-[#78350F] transition cursor-pointer flex items-center gap-2"
        >
          <Send className="w-4 h-4" />
          Góp tư liệu / hiện vật
        </button>
      </div>

      {/* Success notice */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-semibold flex items-center gap-2 animate-in fade-in">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          {successMsg}
        </div>
      )}

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center shadow-sm">
          <div className="text-2xl font-black text-amber-700">{stats.total}</div>
          <div className="text-xs text-slate-500 font-semibold">Hiện vật trong BST</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center shadow-sm">
          <div className="text-2xl font-black text-blue-700">{stats.digitized}</div>
          <div className="text-xs text-slate-500 font-semibold">Đã số hóa</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center shadow-sm">
          <div className="text-2xl font-black text-rose-700">{ARTIFACT_CONTRIBUTION_STATS.totalDonors}</div>
          <div className="text-xs text-slate-500 font-semibold">Người đóng góp</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center shadow-sm">
          <div className="text-2xl font-black text-emerald-700">{ARTIFACT_CONTRIBUTION_STATS.lastUpdated}</div>
          <div className="text-xs text-slate-500 font-semibold">Cập nhật gần nhất</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm theo tên, mô tả, từ khóa, thời kỳ..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
            className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
          >
            <option value="ALL">Tất cả loại hình</option>
            {Object.entries(ARTIFACT_CATEGORY_INFO).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
          <select
            value={verificationFilter}
            onChange={(e) => setVerificationFilter(e.target.value as any)}
            className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
          >
            <option value="ALL">Tất cả trạng thái</option>
            {Object.entries(VERIFICATION_INFO).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>
        <p className="text-xs text-slate-500">
          Hiển thị {filteredItems.length}/{ARTIFACT_ITEMS.length} hiện vật
        </p>
      </div>

      {/* Category legend */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(ARTIFACT_CATEGORY_INFO).map(([key, info]) => {
          const count = stats.byCategory[key] || 0;
          if (count === 0) return null;
          return (
            <button
              key={key}
              type="button"
              onClick={() => { hcmSfx.playClick(500); setCategoryFilter(categoryFilter === key ? 'ALL' : key as ArtifactCategory); }}
              className={`px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer transition-all ${
                categoryFilter === key ? 'ring-2 ring-amber-400 scale-105' : 'opacity-80 hover:opacity-100'
              } ${info.color}`}
            >
              {info.icon} {info.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Artifact grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => {
          const catInfo = ARTIFACT_CATEGORY_INFO[item.category];
          const verInfo = VERIFICATION_INFO[item.verification];
          const MediaIcon = MEDIA_ICON[item.mediaHint];
          return (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md hover:border-amber-300 transition-all cursor-pointer group flex flex-col"
              onClick={() => { hcmSfx.playClick(600); setSelectedItem(item); }}
            >
              {/* Artifact visual thumbnail */}
              {item.imageUrl && (
                <div className="relative h-40 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="text-[10px] font-black text-white bg-black/65 backdrop-blur-xs px-2 py-0.5 rounded">{item.code}</span>
                  </div>
                  <div className="absolute top-2.5 right-2.5">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full shadow-xs ${verInfo.cls}`}>{verInfo.label}</span>
                  </div>
                </div>
              )}
              {/* Card header */}
              <div className="p-4 pb-3 flex-1">
                {!item.imageUrl && (
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{item.code}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${verInfo.cls}`}>{verInfo.label}</span>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${catInfo.color.split(' ')[0]} border ${catInfo.color.split(' ').slice(1).join(' ')}`}>
                    <MediaIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-amber-800 transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500">
                      <Calendar className="w-3 h-3" />
                      <span>{item.era}{item.year ? ` · ${item.year}` : ''}</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Card body */}
              <div className="px-4 pb-3">
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{item.summary}</p>
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {item.digitizedAs.slice(0, 3).map((f) => (
                    <span key={f} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                      {DIGITIZED_FORMAT_INFO[f]}
                    </span>
                  ))}
                  {item.digitizedAs.length > 3 && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-semibold">
                      +{item.digitizedAs.length - 3}
                    </span>
                  )}
                </div>
              </div>
              {/* Card footer */}
              <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold text-amber-700">{catInfo.label}</span>
                <span className="text-[10px] text-slate-400 flex items-center gap-0.5 group-hover:text-amber-700 transition-colors">
                  Chi tiết <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <Archive className="w-12 h-12 mx-auto mb-3 text-slate-300" />
          <p className="font-semibold">Không tìm thấy hiện vật phù hợp</p>
          <p className="text-sm mt-1">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
        </div>
      )}

      {/* Donation guidelines section */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="font-serif text-2xl font-black text-slate-900 flex items-center justify-center gap-2">
            <Heart className="w-6 h-6 text-rose-600" />
            Góp Tư Liệu & Hiện Vật — Cùng Viết Nên Lịch Sử Sống
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">{ARTIFACT_DONATION_GUIDELINES.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What to donate */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-amber-900 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Chúng tôi tiếp nhận
            </h3>
            <div className="space-y-3">
              {ARTIFACT_DONATION_GUIDELINES.whatToDonate.map((w, i) => (
                <div key={i} className="bg-white rounded-xl border border-amber-200 p-3.5">
                  <div className="text-sm font-bold text-slate-900 mb-1.5">{w.category}</div>
                  <ul className="space-y-1">
                    {w.examples.map((ex, j) => (
                      <li key={j} className="text-xs text-slate-600 flex items-start gap-1.5">
                        <span className="text-amber-500 mt-0.5">•</span> {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-amber-900 mb-3 flex items-center gap-1.5">
              <Landmark className="w-4 h-4" /> Quy trình 4 bước
            </h3>
            <div className="space-y-3">
              {ARTIFACT_DONATION_GUIDELINES.steps.map((s) => (
                <div key={s.step} className="flex gap-3 bg-white rounded-xl border border-amber-200 p-3.5">
                  <div className="w-8 h-8 rounded-full bg-amber-700 text-white flex items-center justify-center font-black text-sm shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{s.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{s.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl border border-amber-200 p-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start gap-2">
              <Landmark className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
              <div>
                <div className="font-bold text-slate-900">{ARTIFACT_DONATION_GUIDELINES.contact.unit}</div>
                <div className="text-xs text-slate-600">{ARTIFACT_DONATION_GUIDELINES.contact.address}</div>
              </div>
            </div>
            <div className="text-xs text-slate-600">
              <div className="font-bold text-slate-900 mb-1">Giờ tiếp nhận</div>
              <div>{ARTIFACT_DONATION_GUIDELINES.contact.hours}</div>
            </div>
            <div className="text-xs text-slate-600">
              <div className="font-bold text-slate-900 mb-1">Dịch vụ số hóa</div>
              <div>{ARTIFACT_DONATION_GUIDELINES.digitizationService}</div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-500 italic">{ARTIFACT_DONATION_GUIDELINES.note}</p>
            <button
              type="button"
              onClick={() => { hcmSfx.playClick(800); setDonationOpen(true); }}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-[#92400E] text-white font-bold text-sm shadow-md hover:from-amber-800 hover:to-[#78350F] transition cursor-pointer flex items-center gap-2 whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              Gửi đăng ký đóng góp
            </button>
          </div>
        </div>
      </div>

      {/* Detail modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="sticky top-0 bg-gradient-to-r from-amber-800 to-[#92400E] text-white p-5 rounded-t-3xl flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded">{selectedItem.code}</span>
                  <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded">{ARTIFACT_CATEGORY_INFO[selectedItem.category].label}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${VERIFICATION_INFO[selectedItem.verification].cls}`}>
                    {VERIFICATION_INFO[selectedItem.verification].label}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold leading-snug">{selectedItem.name}</h3>
                <p className="text-amber-200 text-xs mt-1">{selectedItem.era}{selectedItem.year ? ` · ${selectedItem.year}` : ''}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-5 space-y-4">
              {selectedItem.imageUrl && (
                <div className="rounded-2xl overflow-hidden border border-amber-200 shadow-sm bg-slate-50">
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.name}
                    className="w-full max-h-[300px] object-cover"
                  />
                </div>
              )}
              <p className="text-sm text-slate-700 leading-relaxed">{selectedItem.summary}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedItem.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Nguồn gốc / lưu giữ</div>
                  <div className="text-xs text-slate-700 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-700 mt-0.5 shrink-0" />
                    {selectedItem.provenance}
                  </div>
                </div>
                {selectedItem.donor && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Người đóng góp</div>
                    <div className="text-xs text-slate-700 flex items-start gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-700 mt-0.5 shrink-0" />
                      {selectedItem.donor}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-2">Hình thức số hóa</div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.digitizedAs.map((f) => (
                    <span key={f} className="text-xs px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                      {DIGITIZED_FORMAT_INFO[f]}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-2">Từ khóa</div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedItem.keywords.map((k) => (
                    <span key={k} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{k}</span>
                  ))}
                </div>
              </div>

              {selectedItem.verification === 'CHO_BO_SUNG' && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-900">
                  <span className="font-bold">Lưu ý: </span>
                  Hiện vật này đang trong quá trình bổ sung tư liệu và thẩm định. KGVH phường cam kết cập nhật khi có thông tin xác thực.
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="text-[10px] text-slate-400">
                  Thêm vào bộ sưu tập: {selectedItem.addedAt}
                </div>
                <div className="flex gap-2">
                  {selectedItem.relatedSection && onNavigateTab && (
                    <button
                      type="button"
                      onClick={() => { onNavigateTab(selectedItem.relatedSection!); setSelectedItem(null); }}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Xem chuyên mục liên quan
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-xl bg-amber-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Donation modal */}
      <HcmArtifactDonationModal
        isOpen={donationOpen}
        onClose={() => setDonationOpen(false)}
        onSuccessNotice={handleSuccessNotice}
      />
    </div>
  );
};

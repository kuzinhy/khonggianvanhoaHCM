import React, { useState } from 'react';
import {
  Send,
  X,
  CheckCircle2,
  Sparkles,
  Archive,
  Camera,
  FileText,
  Image as ImageIcon,
  Mic,
  Film,
} from 'lucide-react';
import { hcmSfx } from '../services/hcmSoundEffects';
import { ARTIFACT_CATEGORY_INFO, type ArtifactCategory } from '../data/hcmArtifactArchiveData';

interface HcmArtifactDonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessNotice?: (msg: string) => void;
}

const DONATION_TYPES: { value: ArtifactCategory; label: string }[] = [
  { value: 'VAN_KIEN', label: 'Văn kiện / thư từ / bản thảo' },
  { value: 'TAC_PHAM', label: 'Sách / báo / tác phẩm' },
  { value: 'HIEN_VAT', label: 'Hiện vật / đồ dùng / kỷ vật' },
  { value: 'ANH_TU_LIEU', label: 'Ảnh tư liệu / bản đồ' },
  { value: 'GHI_AM', label: 'Bản ghi âm / bài phát thanh' },
  { value: 'PHIM_TU_LIEU', label: 'Phim tư liệu / video' },
  { value: 'DO_CHI_TU_PHAT', label: 'Đồ chỉ tự phát / quà tặng' },
];

export const HcmArtifactDonationModal: React.FC<HcmArtifactDonationModalProps> = ({
  isOpen,
  onClose,
  onSuccessNotice,
}) => {
  const [itemName, setItemName] = useState('');
  const [itemType, setItemType] = useState<ArtifactCategory>('HIEN_VAT');
  const [era, setEra] = useState('');
  const [description, setDescription] = useState('');
  const [provenance, setProvenance] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    hcmSfx.playClick(800);

    const donationData = {
      id: `don_${Date.now()}`,
      itemName,
      itemType,
      era,
      description,
      provenance,
      senderName: senderName || 'Người dân ẩn danh',
      senderPhone,
      submittedAt: new Date().toISOString(),
      status: 'PENDING_REVIEW',
    };

    try {
      const stored = localStorage.getItem('hcm_artifact_donations') || '[]';
      const list = JSON.parse(stored);
      list.unshift(donationData);
      localStorage.setItem('hcm_artifact_donations', JSON.stringify(list));

      await fetch('/api/hcm-space/artifact-donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(donationData),
      }).catch(() => {});

      hcmSfx.playSuccess();
      setIsSubmitted(true);
      if (onSuccessNotice) {
        onSuccessNotice(`Đã tiếp nhận đóng góp "${itemName}"!`);
      }
    } catch {
      hcmSfx.playSuccess();
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setItemName('');
    setEra('');
    setDescription('');
    setProvenance('');
    setSenderName('');
    setSenderPhone('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-3xl border-2 border-amber-300 shadow-2xl overflow-hidden animate-in zoom-in-95 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-700 via-[#92400E] to-[#B45309] p-4 text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-white/10 text-amber-200">
              <Archive className="w-5 h-5" />
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] uppercase font-bold tracking-wider text-amber-200 bg-black/20 px-2 py-0.5 rounded">
                  LƯU TRỮ SỐ • DI SẢN SỐNG
                </span>
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-white mt-0.5">
                Góp Tư Liệu / Hiện Vật / Kỷ Vật
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nội dung */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-3 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-lg font-bold text-slate-900">
                Tiếp Nhận Đóng Góp Thành Công!
              </h4>
              <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
                Ban Tuyên giáo &amp; Ban Lưu trữ Phường Thủ Dầu Một xin trân trọng cảm ơn tấm lòng hiến tặng di sản của quý bà con.
                Hiện vật của bạn sẽ được kiểm định, số hóa và lưu giữ vĩnh viễn trong bộ sưu tập KGVH phường.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-amber-700 text-white font-bold hover:bg-amber-800 transition cursor-pointer shadow-md"
                >
                  Hoàn Tất
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 leading-relaxed space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-amber-900">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Mỗi hiện vật đều là một trang sử sống</span>
                </div>
                <p className="text-[11.5px] text-slate-700">
                  KGVH phường tiếp nhận mọi đóng góp tư liệu, hiện vật, kỷ vật có giá trị lịch sử, văn hóa.
                  Dịch vụ số hóa miễn phí: scan tài liệu, khôi phục ảnh cũ, ghi âm tư liệu.
                </p>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800 flex items-center gap-1">
                  <span>Tên hiện vật / tư liệu</span>
                  <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="Ví dụ: Thư tay của cụ Nguyễn Văn A gửi Bác năm 1955..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Loại hình đóng góp:</label>
                  <select
                    value={itemType}
                    onChange={(e) => setItemType(e.target.value as ArtifactCategory)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-amber-500 font-medium"
                  >
                    {DONATION_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Thời kỳ / năm (ước lượng):</label>
                  <input
                    type="text"
                    value={era}
                    onChange={(e) => setEra(e.target.value)}
                    placeholder="Ví dụ: 1950–1960, thời kháng chiến..."
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-amber-700" />
                  <span>Mô tả chi tiết</span>
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Mô tả hiện vật: nguồn gốc, nội dung, tình trạng, ý nghĩa lịch sử..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-amber-500 leading-relaxed"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800">Nguồn gốc / xuất xứ (nếu biết):</label>
                <input
                  type="text"
                  value={provenance}
                  onChange={(e) => setProvenance(e.target.value)}
                  placeholder="Ví dụ: Gia đình cụ..., lưu giữ tại nhà từ năm 1955..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Media hint */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-2">Định dạng số hóa hỗ trợ</div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-lg bg-white border border-slate-300 text-slate-600"><ImageIcon className="w-3 h-3" /> Ảnh scan</span>
                  <span className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-lg bg-white border border-slate-300 text-slate-600"><FileText className="w-3 h-3" /> PDF</span>
                  <span className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-lg bg-white border border-slate-300 text-slate-600"><Mic className="w-3 h-3" /> Audio</span>
                  <span className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-lg bg-white border border-slate-300 text-slate-600"><Film className="w-3 h-3" /> Video</span>
                  <span className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-lg bg-white border border-slate-300 text-slate-600"><Camera className="w-3 h-3" /> Ảnh gốc</span>
                </div>
              </div>

              {/* Sender info */}
              <div className="pt-2 border-t border-slate-200 space-y-2">
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                  Thông tin người gửi (bảo mật):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Họ tên của bạn..."
                    className="p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-amber-500"
                  />
                  <input
                    type="tel"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                    placeholder="Số điện thoại liên hệ..."
                    className="p-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="hcm-btn-flat px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-[#92400E] text-white font-bold shadow-md cursor-pointer flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-amber-300" />
                  <span>{isSubmitting ? 'Đang gửi...' : 'Gửi Đóng Góp'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

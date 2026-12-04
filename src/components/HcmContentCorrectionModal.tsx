import React, { useState } from 'react';
import { CheckCircle2, FileWarning, Send, ShieldCheck, X } from 'lucide-react';

export interface HcmContentCorrectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTargetTitle?: string;
  defaultTargetType?: 'DOSSIER' | 'PHOTO' | 'QR_REGISTER' | 'GENERAL';
}

export const HcmContentCorrectionModal: React.FC<HcmContentCorrectionModalProps> = ({
  isOpen,
  onClose,
  defaultTargetTitle = '',
  defaultTargetType = 'GENERAL',
}) => {
  const [issueType, setIssueType] = useState<'FACT' | 'CITATION' | 'TYPO' | 'QR_REGISTER'>(
    defaultTargetType === 'QR_REGISTER' ? 'QR_REGISTER' : 'FACT'
  );
  const [targetTitle, setTargetTitle] = useState(defaultTargetTitle);
  const [description, setDescription] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot anti-spam
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (description.trim().length < 10) {
      setErrorMsg('Vui lòng mô tả chi tiết nội dung góp ý hoặc đăng ký (tối thiểu 10 ký tự).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/hcm-space/corrections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetId: `pub-${Date.now()}`,
          targetTitle:
            targetTitle.trim() ||
            (issueType === 'QR_REGISTER'
              ? 'Đăng ký lắp đặt Trạm QR Không gian Văn hóa HCM'
              : 'Tư liệu Cổng Không gian Văn hóa Hồ Chí Minh'),
          targetType: defaultTargetType,
          issueType,
          description: description.trim(),
          evidenceUrl: evidenceUrl.trim(),
          contactInfo: contactInfo.trim(),
          website,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.success) {
        throw new Error(json?.error || 'Không thể gửi phản ánh lúc này. Vui lòng thử lại sau.');
      }
      setSuccessMsg(
        json.message ||
          'Đã tiếp nhận thành công! Ban Tuyên giáo & Tổ Thẩm định tư liệu Đảng ủy Phường Thủ Dầu Một sẽ đối chiếu và phản hồi.'
      );
      setDescription('');
      setEvidenceUrl('');
    } catch (err: any) {
      setErrorMsg(err?.message || 'Lỗi kết nối máy chủ.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[95] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="correction-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl border-2 border-[#E5D3B2] bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#751D2C] to-[#5B1522] px-5 py-4 text-white flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
              <ShieldCheck className="h-3.5 w-3.5" /> Chuẩn Cổng TTĐT (NĐ 42/2022/NĐ-CP) · Chuẩn 5,0/5,0
            </span>
            <h3 id="correction-modal-title" className="font-serif text-lg font-black mt-1">
              Góp Ý, Đính Chính Tư Liệu &amp; Đăng Ký Trạm QR
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="rounded-full p-1.5 text-amber-200 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 text-xs">
          {successMsg ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center space-y-3">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
              <p className="text-sm font-bold text-emerald-950">{successMsg}</p>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#751D2C] px-5 py-2 text-xs font-bold text-amber-200 cursor-pointer"
              >
                Đóng cửa sổ
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {errorMsg && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-rose-800 font-semibold flex items-center gap-2">
                  <FileWarning className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Honeypot field hidden from real users */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nội dung tiếp nhận *</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'FACT', label: 'Đính chính dữ kiện / mốc sử' },
                    { id: 'CITATION', label: 'Bổ sung nguồn trích dẫn' },
                    { id: 'TYPO', label: 'Lỗi chính tả / ảnh / hiển thị' },
                    { id: 'QR_REGISTER', label: 'Đăng ký Trạm QR cho đơn vị' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setIssueType(opt.id as typeof issueType)}
                      className={`rounded-xl border px-3 py-2 text-left font-bold transition cursor-pointer ${
                        issueType === opt.id
                          ? 'border-[#751D2C] bg-rose-50 text-[#751D2C]'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-amber-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {issueType === 'QR_REGISTER' ? 'Tên Doanh nghiệp / Trường học / Khu phố' : 'Chuyên mục hoặc Tiêu đề tư liệu'}
                </label>
                <input
                  type="text"
                  value={targetTitle}
                  onChange={(e) => setTargetTitle(e.target.value)}
                  placeholder={
                    issueType === 'QR_REGISTER'
                      ? 'VD: Công ty TNHH ..., Trường THCS ..., Khu phố ...'
                      : 'VD: Ảnh TLH-03, Chuyên đề Chỉ thị 07...'
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Mô tả chi tiết *</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={
                    issueType === 'QR_REGISTER'
                      ? 'Nêu địa chỉ đơn vị, loại hình thiết chế và nhu cầu đặt Poster QR...'
                      : 'Nêu rõ thông tin cần đính chính, đề xuất chỉnh sửa theo nguồn chính thống...'
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Link / Nguồn đối chiếu (Tùy chọn)</label>
                  <input
                    type="text"
                    value={evidenceUrl}
                    onChange={(e) => setEvidenceUrl(e.target.value)}
                    placeholder="VD: hochiminh.vn, baotanghochiminh.vn..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Họ tên &amp; SĐT / Email (Tùy chọn)</label>
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Để Ban Biên tập phản hồi kết quả"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-300 px-4 py-2 font-bold text-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-5 py-2 font-bold text-amber-200 cursor-pointer disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Đang gửi...' : 'Gửi Ban Biên tập'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ImagePlus,
  ShieldCheck,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../AppContext';
import { isKnownAdminEmail } from '../services/adminConfig';
import {
  createCuratedPhotoSubmission,
  deleteCuratedPhotoSubmission,
  fetchCuratedPhotoSubmissions,
  reviewCuratedPhotoSubmission,
  uploadAdminFile,
  type CuratedPhotoSubmissionDto,
} from '../services/communitySyncService';

export const HcmPhotoCmsModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onPhotosChanged: () => void;
}> = ({ isOpen, onClose, onPhotosChanged }) => {
  const { currentUser } = useApp();
  const canApprove =
    currentUser.role === 'ADMIN' ||
    currentUser.role === 'EDITOR' ||
    isKnownAdminEmail(currentUser.email);

  const [tab, setTab] = useState<'SUBMIT' | 'QUEUE'>('SUBMIT');
  const [items, setItems] = useState<CuratedPhotoSubmissionDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Form bước 1: Biên tập / Đóng góp ảnh
  const [title, setTitle] = useState('');
  const [yearOrPeriod, setYearOrPeriod] = useState('2026');
  const [location, setLocation] = useState('Phường Thủ Dầu Một, TP. Hồ Chí Minh');
  const [theme, setTheme] = useState<CuratedPhotoSubmissionDto['theme']>('GAN_DAN_THIEU_NHI');
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [historicalSignificance, setHistoricalSignificance] = useState('');
  const [citation, setCitation] = useState('');
  const [unit, setUnit] = useState(currentUser.unit || 'Phường Thủ Dầu Một');
  const [submittedBy, setSubmittedBy] = useState(currentUser.name || 'Biên tập viên cơ sở');

  const loadList = async () => {
    setLoading(true);
    try {
      const list = await fetchCuratedPhotoSubmissions();
      setItems(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      void loadList();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const pendingCount = items.filter((i) => i.status === 'PENDING').length;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadAdminFile(file, false);
      if (res?.url) {
        setImageUrl(res.url);
        setNotice('Đã tải ảnh lên thành công.');
      } else {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') setImageUrl(reader.result);
        };
        reader.readAsDataURL(file);
      }
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim() || !caption.trim() || !citation.trim()) {
      setNotice('Vui lòng nhập đầy đủ Tiêu đề, Ảnh, Ghi chú và Nguồn trích dẫn (bắt buộc để thẩm định 5,0/5,0).');
      return;
    }
    setSubmitting(true);
    try {
      const created = await createCuratedPhotoSubmission({
        title: title.trim(),
        yearOrPeriod: yearOrPeriod.trim() || '2026',
        location: location.trim() || 'Phường Thủ Dầu Một, TP.HCM',
        imageUrl: imageUrl.trim(),
        caption: caption.trim(),
        historicalSignificance: historicalSignificance.trim() || undefined,
        citation: citation.trim(),
        theme,
        submittedBy: submittedBy.trim() || 'Biên tập viên',
        unit: unit.trim() || 'Phường Thủ Dầu Một',
        status: 'PENDING',
      });
      if (created) {
        setNotice('Bước 1 hoàn tất! Ảnh đã vào Hàng đợi Thẩm định nguồn (Bước 2) trước khi hiển thị công khai.');
        setTitle('');
        setImageUrl('');
        setCaption('');
        setHistoricalSignificance('');
        setCitation('');
        await loadList();
        setTab('QUEUE');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReview = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    const updated = await reviewCuratedPhotoSubmission(id, {
      status,
      verifiedBy: currentUser.name || 'Ban Tuyên giáo Đảng ủy Phường',
      reviewNote:
        status === 'APPROVED'
          ? 'Đã đối chiếu nguồn trích dẫn đạt chuẩn chính xác 5,0/5,0.'
          : 'Cần bổ sung rõ mốc thời gian hoặc nguồn gốc ảnh chính thống.',
    });
    if (updated) {
      setNotice(
        status === 'APPROVED'
          ? `Đã phê duyệt & gắn nhãn "Đã thẩm định nguồn 5,0/5,0" cho ảnh ${updated.code}.`
          : `Đã chuyển ảnh ${updated.code} sang trạng thái cần bổ sung nguồn.`
      );
      await loadList();
      onPhotosChanged();
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Xóa tư liệu ảnh này khỏi hệ thống?')) return;
    const ok = await deleteCuratedPhotoSubmission(id);
    if (ok) {
      await loadList();
      onPhotosChanged();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[95] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-[#E5D3B2] bg-white shadow-2xl p-5 sm:p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#751D2C] px-2.5 py-0.5 text-[10.5px] font-black text-amber-200">
              <ShieldCheck className="h-3.5 w-3.5" /> QUY TRÌNH CMS 2 BƯỚC · CHUẨN CHÍNH XÁC TƯ LIỆU 5,0/5,0
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-black text-[#5B1522] mt-1">
              Quản Trị &amp; Thẩm Định Nguồn Tư Liệu Hình Ảnh
            </h3>
            <p className="text-xs text-slate-600">
              Bước 1: Biên tập viên / Chi bộ gửi ảnh kèm ghi chú &amp; nguồn → Bước 2: Quản trị viên đối chiếu thẩm định nguồn trước khi công bố.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Switch */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('SUBMIT')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              tab === 'SUBMIT' ? 'bg-[#751D2C] text-amber-200' : 'bg-slate-100 text-slate-700 hover:bg-rose-50'
            }`}
          >
            <ImagePlus className="h-3.5 w-3.5" /> Bước 1: Gửi / Biên tập ảnh mới
          </button>
          <button
            type="button"
            onClick={() => setTab('QUEUE')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              tab === 'QUEUE' ? 'bg-[#751D2C] text-amber-200' : 'bg-slate-100 text-slate-700 hover:bg-rose-50'
            }`}
          >
            <Clock className="h-3.5 w-3.5" /> Bước 2: Hàng đợi Thẩm định &amp; Đã duyệt ({items.length})
            {pendingCount > 0 && (
              <span className="rounded-full bg-amber-400 px-1.5 py-0.2 text-[10px] font-black text-amber-950">
                {pendingCount} chờ duyệt
              </span>
            )}
          </button>
        </div>

        {notice && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900">
            {notice}
          </div>
        )}

        {tab === 'SUBMIT' ? (
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Tiêu đề bức ảnh *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="VD: Không gian Văn hóa Hồ Chí Minh tại Nhà văn hóa Khu phố 1"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Chủ đề phân loại *</label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as CuratedPhotoSubmissionDto['theme'])}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white"
                >
                  <option value="QUE_HUONG_CUU_NUOC">Quê hương &amp; Ra đi cứu nước</option>
                  <option value="CACH_MANG_KHANG_CHIEN">Cách mạng &amp; Kháng chiến</option>
                  <option value="GAN_DAN_THIEU_NHI">Bác Hồ với Nhân dân &amp; Thiếu nhi / Hoạt động cơ sở</option>
                  <option value="NHA_SAN_DI_CHUC">Nhà sàn, Thủ bút &amp; Di chúc</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Thời gian / Mốc năm</label>
                <input
                  type="text"
                  value={yearOrPeriod}
                  onChange={(e) => setYearOrPeriod(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Địa điểm</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block font-bold text-slate-700">Hình ảnh (Tải tệp lên hoặc dán URL ảnh) *</label>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 px-3 py-2 font-bold text-[#751D2C] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploading ? 'Đang tải...' : 'Chọn tệp ảnh'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Hoặc dán đường dẫn URL ảnh..."
                  className="flex-1 min-w-[220px] rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              {imageUrl && (
                <img src={imageUrl} alt="Xem trước" className="h-36 rounded-xl border border-slate-200 object-cover mt-2" />
              )}
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Ghi chú / Chú thích nội dung ảnh *</label>
              <textarea
                required
                rows={3}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Mô tả rõ bối cảnh, nhân vật, sự kiện trong ảnh..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Nguồn trích dẫn chính thống * (Bắt buộc chuẩn 5,0/5,0)
                </label>
                <input
                  type="text"
                  required
                  value={citation}
                  onChange={(e) => setCitation(e.target.value)}
                  placeholder="VD: Bảo tàng Hồ Chí Minh / Ban Tuyên giáo Đảng ủy Phường Thủ Dầu Một"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Ý nghĩa lịch sử / Giáo dục (Tùy chọn)</label>
                <input
                  type="text"
                  value={historicalSignificance}
                  onChange={(e) => setHistoricalSignificance(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Người gửi / Biên tập</label>
                <input
                  type="text"
                  value={submittedBy}
                  onChange={(e) => setSubmittedBy(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Chi bộ / Đơn vị</label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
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
                Đóng
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-5 py-2 font-bold text-amber-200 cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Đang gửi...' : 'Gửi vào Hàng đợi Thẩm định'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3">
            {loading ? (
              <p className="text-xs text-slate-500 py-6 text-center">Đang tải danh sách ảnh...</p>
            ) : items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
                Chưa có tư liệu ảnh đóng góp nào. Bấm sang thẻ <strong>“Bước 1: Gửi / Biên tập ảnh mới”</strong> để tải thêm ảnh tư liệu hoặc ảnh hoạt động của Chi bộ.
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-3.5 flex flex-col sm:flex-row gap-3.5"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-28 w-full sm:w-40 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 space-y-1 text-xs min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-black text-white">
                        {item.code}
                      </span>
                      {item.status === 'APPROVED' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-800">
                          <ShieldCheck className="h-3 w-3" /> Đã thẩm định nguồn 5,0/5,0
                        </span>
                      )}
                      {item.status === 'PENDING' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-black text-amber-900">
                          <Clock className="h-3 w-3" /> Chờ thẩm định (Bước 2)
                        </span>
                      )}
                      {item.status === 'REJECTED' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-black text-rose-800">
                          <XCircle className="h-3 w-3" /> Cần bổ sung nguồn
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-700 leading-relaxed">{item.caption}</p>
                    <p className="text-[11px] text-slate-500">
                      <strong>Nguồn:</strong> {item.citation} · <strong>Gửi bởi:</strong> {item.submittedBy} ({item.unit})
                    </p>
                    {canApprove ? (
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        {item.status !== 'APPROVED' && (
                          <button
                            type="button"
                            onClick={() => void handleReview(item.id, 'APPROVED')}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Duyệt &amp; Công bố (5,0/5,0)
                          </button>
                        )}
                        {item.status !== 'REJECTED' && (
                          <button
                            type="button"
                            onClick={() => void handleReview(item.id, 'REJECTED')}
                            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-950 cursor-pointer"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Yêu cầu bổ sung nguồn
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void handleDelete(item.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Xóa
                        </button>
                      </div>
                    ) : (
                      <p className="text-[10.5px] italic text-amber-800 pt-1">
                        Đăng nhập tài khoản Quản trị / Biên tập viên để phê duyệt bước 2.
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

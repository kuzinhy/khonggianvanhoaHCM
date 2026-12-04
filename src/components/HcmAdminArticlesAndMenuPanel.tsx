import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  FileUp,
  FolderPlus,
  Image as ImageIcon,
  Menu as MenuIcon,
  Pin,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  createLocalReport,
  deleteLocalReport,
  fetchLocalReports,
  fetchSiteNavigation,
  resetSiteNavigation,
  saveSiteNavigation,
  updateLocalReport,
  uploadAdminFile,
  type LocalReportDto,
  type ReportCategoryConfig,
  type SiteMenuGroupConfig,
} from '../services/communitySyncService';

const INTERNAL_TAB_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'MASTER_COMPENDIUM', label: 'Chuyên đề toàn khóa A–Z (/chuyen-de-toan-khoa)' },
  { value: 'PRACTICE_07', label: 'Thực hành Chỉ thị 07 - 6 Rõ (/thuc-hanh-theo-bac)' },
  { value: 'LOCAL_REPORTS', label: 'Bài viết & Báo cáo địa phương (/bai-viet-bao-cao-dia-phuong)' },
  { value: 'CREATIVE_HUB', label: 'Radio Podcast · Thế giới · Check-in (/trai-nghiem-sang-tao)' },
  { value: 'NEWS', label: 'Tin tức & hoạt động (/tin-tuc)' },
  { value: 'BIO', label: 'Cuộc đời & sự nghiệp (/tieu-su)' },
  { value: 'TIMELINE', label: 'Dòng thời gian (/dong-thoi-gian)' },
  { value: 'FOOTPRINTS', label: 'Hành trình & bản đồ (/dau-chan-bac)' },
  { value: 'QUOTES', label: 'Tư tưởng & lời dạy (/loi-bac-day)' },
  { value: 'EVALUATION', label: 'Tự đánh giá QĐ 144 (/tu-danh-gia)' },
  { value: 'MODELS', label: 'Mô hình tiêu biểu (/mo-hinh)' },
  { value: 'EXEMPLARY_PEOPLE', label: 'Gương sáng tiêu biểu (/guong-sang-tieu-bieu)' },
  { value: 'PHOTO_ARCHIVE', label: 'Tư liệu hình ảnh Bác Hồ (/tu-lieu-hinh-anh)' },
  { value: 'BOOKS', label: 'Tác phẩm & tủ sách (/thu-vien-so)' },
  { value: 'MEDIA', label: 'Âm thanh & phim tư liệu (/da-phuong-tien)' },
  { value: 'ARCHIVE', label: 'Hiện vật & lưu trữ số (/hien-vat-luu-tru)' },
  { value: 'EXPLORER', label: 'Tra cứu hồ sơ (/khao-cuu)' },
  { value: 'OFFICIAL_PORTALS', label: '20 Nguồn tư liệu chính thống (/chuyen-trang-tu-lieu)' },
  { value: 'TDM_HOUSE', label: 'Di tích & nhà truyền thống 3D (/di-tich-dat-thu)' },
  { value: 'PARTY_HISTORY', label: 'Lịch sử Đảng bộ 600 trang (/lich-su-dang-bo)' },
  { value: 'TDM_CHRONOLOGY', label: 'Biên niên sử phường (/bien-nien-su-phuong)' },
  { value: 'CONTEST', label: 'Hội thi trực tuyến (/hoi-thi)' },
  { value: 'DISCOVERY', label: 'Góc khám phá (/kham-pha)' },
  { value: 'EXHIBIT', label: 'Bảo tàng số 3D (/kham-pha-di-san)' },
  { value: 'STORIES_LEARNING', label: 'Chuyện kể học Bác (/chuyen-ke-hoc-bac)' },
  { value: 'KIDS', label: 'Không gian thiếu nhi (/thieu-nhi)' },
  { value: 'AI_STUDIO', label: 'Trợ lý học tập AI (/ai-studio)' },
];

export const HcmAdminArticlesAndMenuPanel: React.FC<{
  mode: 'ARTICLES_UPLOAD' | 'MENU_CATEGORIES';
}> = ({ mode }) => {
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const showMsg = (text: string, type: 'ok' | 'err' = 'ok') => {
    setNotice({ type, text });
    setTimeout(() => setNotice((p) => (p?.text === text ? null : p)), 4500);
  };

  // === ARTICLES & UPLOAD STATE ===
  const [reports, setReports] = useState<LocalReportDto[]>([]);
  const [categories, setCategories] = useState<ReportCategoryConfig[]>([]);
  const [searchQ, setSearchQ] = useState('');
  const [catFilter, setCatFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PUBLISHED' | 'DRAFT'>('ALL');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);

  // Editor fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('BAI_VIET_THAM_LUAN');
  const [docNumber, setDocNumber] = useState('');
  const [issuedDate, setIssuedDate] = useState(() => new Date().toLocaleDateString('vi-VN'));
  const [unit, setUnit] = useState('Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh');
  const [author, setAuthor] = useState('Ban Tuyên giáo và Dân vận Đảng ủy Phường');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [status, setStatus] = useState<'PUBLISHED' | 'DRAFT'>('PUBLISHED');
  const [pinned, setPinned] = useState(false);
  const [savingArticle, setSavingArticle] = useState(false);
  const [uploading, setUploading] = useState(false);

  // === MENU & CATEGORIES STATE ===
  const [menuGroups, setMenuGroups] = useState<SiteMenuGroupConfig[]>([]);
  const [savingNav, setSavingNav] = useState(false);
  const [newGroupLabel, setNewGroupLabel] = useState('');
  const [newCatLabel, setNewCatLabel] = useState('');

  useEffect(() => {
    void (async () => {
      const [list, nav] = await Promise.all([fetchLocalReports(), fetchSiteNavigation()]);
      setReports(list);
      if (nav) {
        setMenuGroups(nav.menuGroups);
        setCategories(nav.reportCategories);
      }
    })();
  }, []);

  const filteredReports = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    return reports.filter((r) => {
      const st = r.status || 'PUBLISHED';
      if (statusFilter !== 'ALL' && st !== statusFilter) return false;
      if (catFilter !== 'ALL' && r.category !== catFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.docNumber.toLowerCase().includes(q) ||
        r.unit.toLowerCase().includes(q)
      );
    });
  }, [reports, searchQ, catFilter, statusFilter]);

  const openCreateEditor = () => {
    setEditingId(null);
    setTitle('');
    setCategory(categories[0]?.id || 'BAI_VIET_THAM_LUAN');
    setDocNumber('');
    setIssuedDate(new Date().toLocaleDateString('vi-VN'));
    setUnit('Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh');
    setAuthor('Ban Tuyên giáo và Dân vận Đảng ủy Phường');
    setSummary('');
    setContent('');
    setAttachmentUrl('');
    setCoverImageUrl('');
    setStatus('PUBLISHED');
    setPinned(false);
    setShowEditor(true);
  };

  const openEditEditor = (item: LocalReportDto) => {
    setEditingId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setDocNumber(item.docNumber);
    setIssuedDate(item.issuedDate);
    setUnit(item.unit);
    setAuthor(item.author);
    setSummary(item.summary);
    setContent(item.content);
    setAttachmentUrl(item.attachmentUrl || '');
    setCoverImageUrl(item.coverImageUrl || '');
    setStatus(item.status || 'PUBLISHED');
    setPinned(Boolean(item.pinned));
    setShowEditor(true);
  };

  const handleUploadDocxOrTxt = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    const res = await uploadAdminFile(file, true);
    setUploading(false);
    if (!res.ok) {
      showMsg(res.error || 'Tải tệp thất bại.', 'err');
      return;
    }
    if (res.url) setAttachmentUrl(res.url);
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '));
    }
    if (res.extractedText) {
      setContent(res.extractedText);
      if (!summary.trim()) {
        setSummary(res.extractedText.slice(0, 220).replace(/\s+/g, ' ') + '...');
      }
      showMsg(`Đã tải lên "${file.name}" và tự động trích xuất nội dung vào khung soạn thảo!`);
    } else {
      showMsg(`Đã đính kèm tệp "${file.name}" thành công (${res.url}).`);
    }
  };

  const handleUploadCoverImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    const res = await uploadAdminFile(file, false);
    setUploading(false);
    if (!res.ok || !res.url) {
      showMsg(res.error || 'Tải ảnh bìa thất bại.', 'err');
      return;
    }
    setCoverImageUrl(res.url);
    showMsg(`Đã tải ảnh bìa "${file.name}" lên máy chủ!`);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSavingArticle(true);
    const payload = {
      title: title.trim(),
      category,
      docNumber: docNumber.trim() || 'Tài liệu địa phương',
      issuedDate: issuedDate.trim() || new Date().toLocaleDateString('vi-VN'),
      unit: unit.trim(),
      author: author.trim(),
      summary: summary.trim() || content.trim().slice(0, 200),
      content: content.trim() || summary.trim(),
      attachmentUrl: attachmentUrl.trim() || undefined,
      coverImageUrl: coverImageUrl.trim() || undefined,
      status,
      pinned,
    };

    if (editingId) {
      const updated = await updateLocalReport(editingId, payload);
      setSavingArticle(false);
      if (updated) {
        setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
        setShowEditor(false);
        showMsg('Đã cập nhật bài viết / báo cáo thành công!');
      } else {
        showMsg('Không thể cập nhật bài viết.', 'err');
      }
    } else {
      const created = await createLocalReport(payload);
      setSavingArticle(false);
      if (created) {
        setReports((prev) => [created, ...prev]);
        setShowEditor(false);
        showMsg('Đã thêm mới và lưu bài viết / báo cáo thành công!');
      } else {
        showMsg('Không thể lưu bài viết mới.', 'err');
      }
    }
  };

  const handleToggleStatus = async (item: LocalReportDto) => {
    const nextStatus = (item.status || 'PUBLISHED') === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    const updated = await updateLocalReport(item.id, { status: nextStatus });
    if (updated) {
      setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      showMsg(nextStatus === 'PUBLISHED' ? 'Đã xuất bản bài viết.' : 'Đã chuyển bài viết sang Bản nháp (ẩn).');
    }
  };

  const handleTogglePin = async (item: LocalReportDto) => {
    const updated = await updateLocalReport(item.id, { pinned: !item.pinned });
    if (updated) {
      setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      showMsg(updated.pinned ? 'Đã ghim bài viết lên đầu trang.' : 'Đã bỏ ghim bài viết.');
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!window.confirm('Xác nhận xóa vĩnh viễn bài viết / báo cáo này?')) return;
    const ok = await deleteLocalReport(id);
    if (ok) {
      setReports((prev) => prev.filter((r) => r.id !== id));
      showMsg('Đã xóa bài viết khỏi hệ thống.');
    }
  };

  // === MENU & CATEGORY BUILDER ACTIONS ===
  const moveGroup = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= menuGroups.length) return;
    const copy = [...menuGroups];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setMenuGroups(copy);
  };

  const moveSubItem = (gIdx: number, iIdx: number, dir: -1 | 1) => {
    const copy = [...menuGroups];
    const items = [...copy[gIdx].items];
    const target = iIdx + dir;
    if (target < 0 || target >= items.length) return;
    [items[iIdx], items[target]] = [items[target], items[iIdx]];
    copy[gIdx] = { ...copy[gIdx], items };
    setMenuGroups(copy);
  };

  const addMenuGroup = () => {
    if (!newGroupLabel.trim()) return;
    setMenuGroups((prev) => [
      ...prev,
      {
        id: `grp-${Date.now()}`,
        label: newGroupLabel.trim(),
        visible: true,
        items: [{ id: `mi-${Date.now()}`, label: 'Mục con mới', tab: 'LOCAL_REPORTS', visible: true }],
      },
    ]);
    setNewGroupLabel('');
  };

  const addSubItem = (gIdx: number) => {
    const copy = [...menuGroups];
    copy[gIdx] = {
      ...copy[gIdx],
      items: [
        ...copy[gIdx].items,
        { id: `mi-${Date.now()}`, label: 'Chuyên mục mới', tab: 'LOCAL_REPORTS', visible: true },
      ],
    };
    setMenuGroups(copy);
  };

  const addCategory = () => {
    if (!newCatLabel.trim()) return;
    const slugId =
      newCatLabel
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .toUpperCase()
        .slice(0, 32) || `CAT_${Date.now()}`;
    setCategories((prev) => [
      ...prev,
      { id: slugId, label: newCatLabel.trim(), shortLabel: newCatLabel.trim(), visible: true },
    ]);
    setNewCatLabel('');
  };

  const handleSaveNavigation = async () => {
    setSavingNav(true);
    const saved = await saveSiteNavigation({ menuGroups, reportCategories: categories });
    setSavingNav(false);
    if (saved) {
      setMenuGroups(saved.menuGroups);
      setCategories(saved.reportCategories);
      showMsg('Đã lưu cấu hình Menu & Chuyên mục! Thanh điều hướng toàn trang đã cập nhật ngay lập tức.');
    } else {
      showMsg('Lỗi khi lưu cấu hình Menu.', 'err');
    }
  };

  const handleResetNavigation = async () => {
    if (!window.confirm('Khôi phục toàn bộ Thanh Menu và Chuyên mục về cấu hình mặc định chuẩn?')) return;
    const fresh = await resetSiteNavigation();
    if (fresh) {
      setMenuGroups(fresh.menuGroups);
      setCategories(fresh.reportCategories);
      showMsg('Đã khôi phục cấu hình Menu & Chuyên mục mặc định.');
    }
  };

  return (
    <div className="space-y-5">
      {notice && (
        <div
          className={`rounded-2xl px-4 py-3 text-xs font-bold flex items-center gap-2 border ${
            notice.type === 'ok'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice.text}</span>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODE 1: QUẢN LÝ BÀI VIẾT, SỬA BÀI & UPLOAD TỆP (.DOCX/.PDF/ẢNH)      */}
      {/* =================================================================== */}
      {mode === 'ARTICLES_UPLOAD' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
            <div>
              <h3 className="font-serif text-lg font-black text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-rose-800" />
                <span>Trung Tâm Quản Lý Bài Viết, Báo Cáo &amp; Upload Tài Liệu ({reports.length})</span>
              </h3>
              <p className="text-xs text-slate-500">
                Hỗ trợ Thêm mới, Chỉnh sửa, Ẩn/Hiện bản nháp, Ghim đầu trang và Upload trực tiếp file Word (.docx), PDF, Ảnh từ máy tính.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateEditor}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs shadow-sm cursor-pointer hover:brightness-110"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm bài viết / Upload tài liệu</span>
            </button>
          </div>

          {/* Article Editor Form */}
          {showEditor && (
            <form
              onSubmit={handleSaveArticle}
              className="rounded-3xl border-2 border-amber-300 bg-white p-5 sm:p-6 shadow-md space-y-4 text-xs"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h4 className="font-serif text-base font-black text-rose-950">
                  {editingId ? 'Chỉnh Sửa Bài Viết / Báo Cáo' : 'Thêm Mới & Upload Bài Viết / Báo Cáo'}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowEditor(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Upload Strip */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200">
                <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white border-2 border-dashed border-rose-300 hover:bg-rose-50 text-rose-900 font-bold cursor-pointer transition">
                  <FileUp className="w-4 h-4" />
                  <span>{uploading ? 'Đang tải lên...' : 'Upload file Word (.docx) / .txt / PDF (tự trích nội dung)'}</span>
                  <input
                    type="file"
                    accept=".docx,.doc,.pdf,.txt,.xlsx"
                    onChange={(e) => void handleUploadDocxOrTxt(e)}
                    className="hidden"
                  />
                </label>

                <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white border-2 border-dashed border-amber-400 hover:bg-amber-50 text-amber-950 font-bold cursor-pointer transition">
                  <ImageIcon className="w-4 h-4" />
                  <span>{coverImageUrl ? 'Đổi ảnh bìa bài viết' : 'Upload ảnh bìa (.jpg, .png, .webp)'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleUploadCoverImage(e)}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="md:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">Tiêu đề bài viết / báo cáo *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Chuyên mục</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Số hiệu / Ký hiệu</label>
                    <input
                      type="text"
                      value={docNumber}
                      onChange={(e) => setDocNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Ngày ban hành</label>
                    <input
                      type="text"
                      value={issuedDate}
                      onChange={(e) => setIssuedDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Cơ quan / Đơn vị</label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Tác giả / Bộ phận soạn thảo</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">Trích yếu / Tóm tắt</label>
                  <textarea
                    rows={2}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">Toàn văn nội dung *</label>
                  <textarea
                    rows={7}
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-sans leading-relaxed"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Đường dẫn tệp đính kèm (tự điền khi upload)</label>
                  <input
                    type="text"
                    value={attachmentUrl}
                    onChange={(e) => setAttachmentUrl(e.target.value)}
                    placeholder="/uploads/... hoặc https://drive.google.com/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Đường dẫn ảnh bìa (tự điền khi upload)</label>
                  <input
                    type="text"
                    value={coverImageUrl}
                    onChange={(e) => setCoverImageUrl(e.target.value)}
                    placeholder="/uploads/... hoặc /assets/hcm-space/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex items-center gap-1.5 font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={status === 'PUBLISHED'}
                      onChange={(e) => setStatus(e.target.checked ? 'PUBLISHED' : 'DRAFT')}
                      className="accent-emerald-700 w-4 h-4"
                    />
                    <span>Xuất bản công khai ngay</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 font-bold text-amber-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pinned}
                      onChange={(e) => setPinned(e.target.checked)}
                      className="accent-amber-600 w-4 h-4"
                    />
                    <span>Ghim nổi bật đầu trang</span>
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowEditor(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={savingArticle}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-rose-900 text-amber-200 font-bold cursor-pointer shadow-sm"
                  >
                    <Save className="w-4 h-4" />
                    <span>{savingArticle ? 'Đang lưu...' : editingId ? 'Lưu chỉnh sửa' : 'Xuất bản bài viết'}</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Filter & Table */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white p-3 rounded-2xl border border-slate-200 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white font-semibold"
              >
                <option value="ALL">Tất cả chuyên mục</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'PUBLISHED' | 'DRAFT')}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white font-semibold"
              >
                <option value="ALL">Mọi trạng thái</option>
                <option value="PUBLISHED">Đang xuất bản</option>
                <option value="DRAFT">Bản nháp (Đang ẩn)</option>
              </select>
            </div>
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Tìm tiêu đề, số hiệu..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredReports.map((item) => {
              const catObj = categories.find((c) => c.id === item.category);
              const isDraft = item.status === 'DRAFT';
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold">
                      {item.pinned && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-950">📌 Ghim</span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded-full ${
                          isDraft ? 'bg-slate-200 text-slate-700' : 'bg-emerald-100 text-emerald-900'
                        }`}
                      >
                        {isDraft ? 'Bản nháp (Ẩn)' : 'Đã xuất bản'}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-900">
                        {catObj?.shortLabel || item.category}
                      </span>
                      <span className="text-slate-500">
                        {item.docNumber} · {item.issuedDate}
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-slate-900">{item.title}</h4>
                    <div className="text-[11px] text-slate-500">
                      {item.unit} {item.attachmentUrl ? `· 📎 Có tệp đính kèm` : ''}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditEditor(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Sửa</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleTogglePin(item)}
                      title="Ghim / Bỏ ghim"
                      className={`p-1.5 rounded-xl cursor-pointer ${
                        item.pinned ? 'bg-amber-200 text-amber-950' : 'bg-slate-100 text-slate-600 hover:bg-amber-50'
                      }`}
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggleStatus(item)}
                      title={isDraft ? 'Xuất bản' : 'Chuyển bản nháp'}
                      className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                    >
                      {isDraft ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteArticle(item.id)}
                      title="Xóa bài"
                      className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODE 2: QUẢN LÝ THANH MENU & CHUYÊN MỤC ĐỘNG                         */}
      {/* =================================================================== */}
      {mode === 'MENU_CATEGORIES' && (
        <div className="space-y-6">
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-amber-300">
            <div>
              <h3 className="font-serif text-lg font-black text-slate-900 flex items-center gap-2">
                <MenuIcon className="w-5 h-5 text-rose-800" />
                <span>Điều Chỉnh Thanh Menu Chính &amp; Chuyên Mục Website</span>
              </h3>
              <p className="text-xs text-slate-600">
                Đổi tên, sắp xếp thứ tự ↑/↓, ẩn/hiện hoặc thêm nhóm menu, liên kết mới. Bấm “Lưu cấu hình” sẽ áp dụng ngay lên toàn bộ website.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleResetNavigation()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Khôi phục mặc định</span>
              </button>
              <button
                type="button"
                disabled={savingNav}
                onClick={() => void handleSaveNavigation()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs shadow-sm cursor-pointer hover:brightness-110"
              >
                <Save className="w-4 h-4" />
                <span>{savingNav ? 'Đang lưu...' : 'Lưu & Áp dụng lên Website'}</span>
              </button>
            </div>
          </div>

          {/* Menu Groups Editor */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={newGroupLabel}
                onChange={(e) => setNewGroupLabel(e.target.value)}
                placeholder="Tên nhóm menu mới (VD: Tuyên truyền số)..."
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs min-w-[260px]"
              />
              <button
                type="button"
                onClick={addMenuGroup}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs cursor-pointer"
              >
                <FolderPlus className="w-4 h-4" />
                <span>Thêm nhóm Menu</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {menuGroups.map((grp, gIdx) => (
                <div
                  key={grp.id}
                  className={`rounded-2xl border p-4 space-y-3 ${
                    grp.visible ? 'bg-white border-rose-200' : 'bg-slate-50 border-slate-200 opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                    <input
                      type="text"
                      value={grp.label}
                      onChange={(e) => {
                        const copy = [...menuGroups];
                        copy[gIdx] = { ...copy[gIdx], label: e.target.value };
                        setMenuGroups(copy);
                      }}
                      className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 font-black text-xs text-rose-950"
                    />
                    <button
                      type="button"
                      onClick={() => moveGroup(gIdx, -1)}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 cursor-pointer"
                      title="Đưa lên"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveGroup(gIdx, 1)}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 cursor-pointer"
                      title="Đưa xuống"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const copy = [...menuGroups];
                        copy[gIdx] = { ...copy[gIdx], visible: !copy[gIdx].visible };
                        setMenuGroups(copy);
                      }}
                      className={`p-1.5 rounded-lg cursor-pointer ${
                        grp.visible ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                      }`}
                      title={grp.visible ? 'Đang hiện (bấm để ẩn)' : 'Đang ẩn (bấm để hiện)'}
                    >
                      {grp.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMenuGroups((prev) => prev.filter((_, idx) => idx !== gIdx))}
                      className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                      title="Xóa nhóm"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Sub-items */}
                  <div className="space-y-2">
                    {grp.items.map((it, iIdx) => (
                      <div key={it.id} className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 space-y-1.5 text-[11px]">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={it.label}
                            onChange={(e) => {
                              const copy = [...menuGroups];
                              const items = [...copy[gIdx].items];
                              items[iIdx] = { ...items[iIdx], label: e.target.value };
                              copy[gIdx] = { ...copy[gIdx], items };
                              setMenuGroups(copy);
                            }}
                            className="flex-1 px-2 py-1 rounded-lg border border-slate-300 bg-white font-semibold"
                          />
                          <button
                            type="button"
                            onClick={() => moveSubItem(gIdx, iIdx, -1)}
                            className="p-1 rounded bg-white border border-slate-200 cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveSubItem(gIdx, iIdx, 1)}
                            className="p-1 rounded bg-white border border-slate-200 cursor-pointer"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const copy = [...menuGroups];
                              const items = [...copy[gIdx].items];
                              items[iIdx] = { ...items[iIdx], visible: !items[iIdx].visible };
                              copy[gIdx] = { ...copy[gIdx], items };
                              setMenuGroups(copy);
                            }}
                            className={`p-1 rounded cursor-pointer ${
                              it.visible ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {it.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const copy = [...menuGroups];
                              copy[gIdx] = {
                                ...copy[gIdx],
                                items: copy[gIdx].items.filter((_, k) => k !== iIdx),
                              };
                              setMenuGroups(copy);
                            }}
                            className="p-1 rounded bg-rose-50 text-rose-700 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          <select
                            value={it.externalUrl ? '__EXTERNAL__' : it.tab || 'LOCAL_REPORTS'}
                            onChange={(e) => {
                              const val = e.target.value;
                              const copy = [...menuGroups];
                              const items = [...copy[gIdx].items];
                              if (val === '__EXTERNAL__') {
                                items[iIdx] = { ...items[iIdx], tab: undefined, externalUrl: it.externalUrl || 'https://' };
                              } else {
                                items[iIdx] = { ...items[iIdx], tab: val, externalUrl: undefined };
                              }
                              copy[gIdx] = { ...copy[gIdx], items };
                              setMenuGroups(copy);
                            }}
                            className="px-2 py-1 rounded-lg border border-slate-300 bg-white"
                          >
                            {INTERNAL_TAB_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                            <option value="__EXTERNAL__">🔗 Liên kết ngoài (URL)</option>
                          </select>
                          {it.externalUrl !== undefined && (
                            <input
                              type="url"
                              value={it.externalUrl}
                              onChange={(e) => {
                                const copy = [...menuGroups];
                                const items = [...copy[gIdx].items];
                                items[iIdx] = { ...items[iIdx], externalUrl: e.target.value };
                                copy[gIdx] = { ...copy[gIdx], items };
                                setMenuGroups(copy);
                              }}
                              placeholder="https://..."
                              className="px-2 py-1 rounded-lg border border-slate-300 bg-white font-mono"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => addSubItem(gIdx)}
                    className="w-full py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-900 font-bold text-xs inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Thêm mục con vào “{grp.label}”</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Report Categories Manager */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 space-y-4">
            <div>
              <h4 className="font-serif text-base font-black text-slate-900">
                Quản Lý Chuyên Mục Bài Viết &amp; Báo Cáo Địa Phương ({categories.length})
              </h4>
              <p className="text-xs text-slate-500">
                Các chuyên mục này hiển thị trực tiếp ở bộ lọc trang “Bài viết &amp; Báo cáo địa phương”.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={newCatLabel}
                onChange={(e) => setNewCatLabel(e.target.value)}
                placeholder="Tên chuyên mục mới (VD: Chuyên đề Chuyển đổi số)..."
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs min-w-[260px]"
              />
              <button
                type="button"
                onClick={addCategory}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-bold text-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Thêm chuyên mục</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {categories.map((cat, cIdx) => (
                <div key={cat.id} className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2">
                  <input
                    type="text"
                    value={cat.label}
                    onChange={(e) => {
                      const copy = [...categories];
                      copy[cIdx] = { ...copy[cIdx], label: e.target.value, shortLabel: e.target.value };
                      setCategories(copy);
                    }}
                    className="flex-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const copy = [...categories];
                      copy[cIdx] = { ...copy[cIdx], visible: !copy[cIdx].visible };
                      setCategories(copy);
                    }}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      cat.visible ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {cat.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategories((prev) => prev.filter((_, idx) => idx !== cIdx))}
                    className="p-1.5 rounded-lg bg-rose-50 text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

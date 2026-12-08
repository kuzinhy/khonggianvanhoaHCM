import React, { useState } from 'react';
import { FileText, Printer, BookMarked, Sparkles } from 'lucide-react';
import { LucianDownloadCheckIcon } from './LucianAnimatedIcons';
import { emitLucianToast } from './LucianToastAndProgress';

interface ChiBoDocumentKit {
  id: string;
  quarter: string;
  docType: string;
  title: string;
  reference: string;
  summary: string;
  outline: string[];
  discussionPrompts: string[];
  fileName: string;
}

const CHI_BO_DOCUMENT_KITS: ChiBoDocumentKit[] = [
  {
    id: 'chuyen-de-q1-ct07-qd144',
    quarter: 'Quý I / 2026',
    docType: 'Đề cương & Slide chuyên đề',
    title: 'Sinh hoạt chuyên đề: Thực hành Chỉ thị 07-CT/TW gắn với 5 chuẩn mực Quy định 144-QĐ/TW',
    reference: 'Chỉ thị 07-CT/TW & Quy định 144-QĐ/TW của Bộ Chính trị',
    summary:
      'Tài liệu gợi ý sinh hoạt chi bộ định kỳ (60–90 phút): quán triệt 5 chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới gắn với nhiệm vụ phục vụ nhân dân tại phường Thủ Dầu Một.',
    outline: [
      'Phần I (15 phút): Đọc 1 câu chuyện ngắn về phong cách nêu gương, gần dân của Chủ tịch Hồ Chí Minh.',
      'Phần II (20 phút): Phân tích 5 chuẩn mực Quy định 144-QĐ/TW (Yêu nước – Bản lĩnh – Cần kiệm liêm chính – Đoàn kết kỷ cương – Gương mẫu khiêm tốn).',
      'Phần III (25 phút): Thảo luận tự soi – tự sửa từng đảng viên, chỉ rõ 1 việc làm cụ thể khắc phục hạn chế tại khu phố/đơn vị.',
      'Phần IV (15 phút): Biểu quyết thông qua nội dung cam kết và phân công theo dõi kết quả thực hiện trong quý.',
    ],
    discussionPrompts: [
      'Trong công việc hằng ngày tại chi bộ/khu phố, biểu hiện cụ thể nhất của “trọng dân, gần dân, lắng nghe dân” là gì?',
      'Mỗi đảng viên đăng ký 1 việc làm thiết thực để phòng chống lãng phí và nâng cao kỷ luật, kỷ cương trong quý này.',
    ],
    fileName: 'de-cuong-sinh-hoat-chuyen-de-chi-bo-quy-1-ct07-qd144',
  },
  {
    id: 'chuyen-de-q2-kh157-kgvh',
    quarter: 'Quý II / 2026',
    docType: 'Đề cương & Bộ tiêu chí',
    title: 'Xây dựng Không gian Văn hóa Hồ Chí Minh tại Khu phố, Trường học & Cơ sở tôn giáo theo Kế hoạch 157/KH-UBND',
    reference: 'Kế hoạch 157/KH-UBND & Bộ 52 tiêu chí TP. Hồ Chí Minh',
    summary:
      'Hướng dẫn chi bộ khu phố tổ chức góc Không gian Văn hóa vật thể (tủ sách, bảng tin, mã QR) kết hợp không gian số trực tuyến, duy trì sinh hoạt thường xuyên và lưu trữ minh chứng thẩm định.',
    outline: [
      'Phần I (15 phút): Rà soát hiện trạng thiết chế văn hóa, tủ sách Bác Hồ và bảng tin khu phố.',
      'Phần II (20 phút): Đối chiếu nhóm tiêu chí trọng tâm trong Bộ 52 tiêu chí đánh giá Không gian Văn hóa Hồ Chí Minh.',
      'Phần III (25 phút): Triển khai mã QR điểm chạm kết nối Cổng Không gian Văn hóa số phường Thủ Dầu Một tại nhà văn hóa, trường học, khu trọ.',
      'Phần IV (15 phút): Phân công đảng viên phụ trách cập nhật gương người tốt – việc tốt và mô hình dân vận khéo hằng tháng.',
    ],
    discussionPrompts: [
      'Làm sao để góc Không gian Văn hóa Hồ Chí Minh tại khu phố thực sự thu hút thanh thiếu nhi và người dân đến đọc, tra cứu mỗi tuần?',
      'Mô hình an sinh xã hội / chuyển đổi số nào của khu phố có thể nhân rộng thành điểm sáng trong năm 2026?',
    ],
    fileName: 'de-cuong-khong-gian-van-hoa-hcm-kh157-quy-2',
  },
  {
    id: 'mau-ban-cam-ket-tu-duong',
    quarter: 'Biểu mẫu năm 2026',
    docType: 'Biểu mẫu Đảng viên',
    title: 'Mẫu Bản cam kết tu dưỡng, rèn luyện, phấn đấu của cán bộ, đảng viên năm 2026',
    reference: 'Đảng ủy Phường Thủ Dầu Một — Học tập và làm theo Bác',
    summary:
      'Biểu mẫu chuẩn in khổ A4 hoặc mở trực tiếp bằng Microsoft Word (.doc) để đảng viên điền nội dung tự cam kết theo 5 chuẩn mực Quy định 144-QĐ/TW, có phần nhận xét định kỳ của Chi ủy.',
    outline: [
      '1. Thông tin đảng viên: Họ và tên, ngày vào Đảng, chức vụ, chi bộ sinh hoạt.',
      '2. Cam kết về tư tưởng chính trị, phẩm chất đạo đức, lối sống (Cần – Kiệm – Liêm – Chính – Chí công vô tư).',
      '3. Cam kết về thực hiện chức trách, nhiệm vụ được giao và tinh thần phục vụ Nhân dân.',
      '4. Cam kết 1–2 việc làm cụ thể học tập và làm theo Bác tại khu phố/đơn vị (có thời hạn hoàn thành).',
      '5. Phần đánh giá, xác nhận cuối năm của Chi ủy chi bộ.',
    ],
    discussionPrompts: [
      'Mục tiêu cam kết cần đo đếm được kết quả cụ thể, tránh ghi chung chung hình thức.',
    ],
    fileName: 'mau-ban-cam-ket-tu-duong-ren-luyen-2026',
  },
  {
    id: 'mau-bien-ban-sinh-hoat-chuyen-de',
    quarter: 'Biểu mẫu định kỳ',
    docType: 'Biểu mẫu Chi bộ',
    title: 'Mẫu Biên bản sinh hoạt chuyên đề Chi bộ về học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh',
    reference: 'Hướng dẫn nghiệp vụ công tác Đảng cơ sở',
    summary:
      'Mẫu biên bản đầy đủ các mục: thành phần tham dự, nội dung báo cáo chuyên đề, ý kiến phát biểu thảo luận của đảng viên, kết luận của Bí thư Chi bộ và phân công thực hiện.',
    outline: [
      'I. Thời gian, địa điểm, thành phần tham dự (tổng số đảng viên, có mặt, vắng có lý do/không lý do).',
      'II. Nội dung sinh hoạt chuyên đề & Báo cáo đề dẫn của cấp ủy.',
      'III. Tổng hợp ý kiến thảo luận, liên hệ thực tiễn khu phố/đơn vị của các đảng viên.',
      'IV. Kết luận của đồng chí chủ trì, biểu quyết thông qua và chữ ký Chủ tọa – Thư ký.',
    ],
    discussionPrompts: [
      'Đính kèm danh sách đảng viên đăng ký việc làm theo Bác và hình ảnh minh chứng (nếu có) để phục vụ kiểm tra cuối năm.',
    ],
    fileName: 'mau-bien-ban-sinh-hoat-chuyen-de-chi-bo',
  },
  {
    id: 'chuyen-de-q3-dan-van-chuyen-doi-so',
    quarter: 'Quý III / 2026',
    docType: 'Đề cương & Slide chuyên đề',
    title: 'Sinh hoạt chuyên đề: Tư tưởng “Dân vận khéo” gắn với phong trào “Bình dân học vụ số” tại Khu phố',
    reference: 'Tác phẩm Dân vận (15/10/1949) · Sắc lệnh Bình dân học vụ (1945)',
    summary:
      'Định hướng chi bộ vận dụng phương châm “Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm” vào hỗ trợ người cao tuổi, người dân tiếp cận dịch vụ công trực tuyến và không gian văn hóa số.',
    outline: [
      'Phần I (15 phút): Ôn lại tư tưởng Dân vận (1949) và tinh thần chiến dịch Bình dân học vụ (1945).',
      'Phần II (20 phút): Đánh giá kết quả hoạt động Tổ Công nghệ số cộng đồng tại khu phố.',
      'Phần III (25 phút): Thảo luận giải pháp hỗ trợ trực tiếp người dân làm thủ tục trực tuyến, quét mã QR di sản.',
      'Phần IV (15 phút): Phân công đảng viên kèm cặp hộ gia đình, tổ nhân dân tự quản.',
    ],
    discussionPrompts: [
      'Những khó khăn thực tế nhất của người cao tuổi tại khu phố khi dùng điện thoại thông minh và dịch vụ công là gì?',
    ],
    fileName: 'de-cuong-sinh-hoat-chi-bo-quy-3-dan-van-binh-dan-hoc-vu-so',
  },
  {
    id: 'chuyen-de-q4-di-chuc-tong-ket-nam',
    quarter: 'Quý IV / 2026',
    docType: 'Đề cương & Tổng kết năm',
    title: 'Sinh hoạt chuyên đề: Soi chiếu Di chúc Chủ tịch Hồ Chí Minh & Kiểm điểm tự soi – tự sửa cuối năm',
    reference: 'Bản Di chúc (1965–1969) · Kiểm điểm đánh giá chất lượng Đảng viên cuối năm',
    summary:
      'Gợi ý tổ chức buổi sinh hoạt cuối năm trang trọng, thực chất: đối chiếu kết quả thực hiện Bản cam kết tu dưỡng cả năm với lời căn dặn về đoàn kết, cần kiệm liêm chính trong Di chúc của Bác.',
    outline: [
      'Phần I (15 phút): Đọc trích đoạn Di chúc của Chủ tịch Hồ Chí Minh về giữ gìn sự đoàn kết nhất trí trong Đảng.',
      'Phần II (25 phút): Báo cáo kết quả thực hiện mô hình Không gian Văn hóa Hồ Chí Minh & gương sáng năm 2026.',
      'Phần III (30 phút): Đảng viên tự đánh giá kết quả việc làm cụ thể đã đăng ký đầu năm.',
      'Phần IV (15 phút): Biểu dương cá nhân tiêu biểu và đề ra phương hướng năm 2027.',
    ],
    discussionPrompts: [
      'Nhìn lại năm 2026, việc làm nào theo gương Bác tại Chi bộ mang lại hiệu quả thiết thực nhất cho người dân?',
    ],
    fileName: 'de-cuong-sinh-hoat-chi-bo-quy-4-di-chuc-tong-ket-nam',
  },
];

function buildPrintableHtml(kit: ChiBoDocumentKit): string {
  const outlineHtml = kit.outline.map((item) => `<li style="margin-bottom:8px;">${item}</li>`).join('');
  const promptsHtml = kit.discussionPrompts.map((p) => `<li style="margin-bottom:6px;">${p}</li>`).join('');
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>${kit.title}</title>
<style>
  body { font-family: "Times New Roman", serif; line-height: 1.6; color: #111; max-width: 780px; margin: 28px auto; padding: 0 24px; }
  .header { display: flex; justify-content: space-between; text-align: center; font-size: 13px; margin-bottom: 20px; border-bottom: 1px solid #ccc; padding-bottom: 12px; }
  h1 { font-size: 19px; text-align: center; text-transform: uppercase; margin: 16px 0 6px; }
  .sub { text-align: center; font-style: italic; font-size: 14px; color: #444; margin-bottom: 20px; }
  h2 { font-size: 15px; margin-top: 18px; border-bottom: 1px dotted #999; padding-bottom: 4px; }
  .box { border: 1px solid #999; padding: 12px 16px; margin-top: 14px; background: #fafafa; }
  .sign { display: flex; justify-content: space-between; margin-top: 36px; text-align: center; font-size: 14px; }
  @media print { body { margin: 0; } }
</style>
</head>
<body>
  <div class="header">
    <div><strong>ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT</strong><br/>CHI BỘ: ......................................</div>
    <div><strong>ĐẢNG CỘNG SẢN VIỆT NAM</strong><br/><em>Thủ Dầu Một, ngày ..... tháng ..... năm 2026</em></div>
  </div>
  <h1>${kit.title}</h1>
  <div class="sub">Căn cứ: ${kit.reference} · ${kit.quarter}</div>
  <p><strong>Tóm tắt mục tiêu:</strong> ${kit.summary}</p>
  <h2>I. Nội dung / Kết cấu chính</h2>
  <ol>${outlineHtml}</ol>
  <h2>II. Gợi ý thảo luận & Liên hệ thực tiễn</h2>
  <ul>${promptsHtml}</ul>
  <div class="box">
    <strong>Ghi chép thực hiện tại Chi bộ / Cá nhân:</strong><br/>
    - Họ và tên / Đơn vị: ....................................................................................<br/>
    - Việc làm cụ thể đăng ký thực hiện: ...........................................................<br/>
    - Thời hạn hoàn thành & kết quả kiểm chứng: .................................................
  </div>
  <div class="sign">
    <div><strong>THƯ KÝ / NGƯỜI CAM KẾT</strong><br/><em>(Ký, ghi rõ họ tên)</em></div>
    <div><strong>TM. CHI ỦY CHI BỘ</strong><br/><em>(Ký, ghi rõ họ tên)</em></div>
  </div>
</body>
</html>`;
}

export const HcmChiBoStudyKitSection: React.FC = () => {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [aiUnitName, setAiUnitName] = useState('Chi bộ Khu phố 1');
  const [aiTopic, setAiTopic] = useState('');
  const [aiDrafting, setAiDrafting] = useState(false);
  const [aiDraftKit, setAiDraftKit] = useState<ChiBoDocumentKit | null>(null);

  const handleGenerateAiChiBo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopic.trim()) {
      emitLucianToast('Vui lòng nhập chủ đề sinh hoạt Chi bộ muốn AI soạn đề cương.', 'warning');
      return;
    }
    setAiDrafting(true);
    try {
      const resp = await fetch('/api/ai-hub/draft-chibo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ unitName: aiUnitName, topic: aiTopic.trim(), durationMinutes: 60 }),
      });
      const json = await resp.json();
      if (resp.ok && json?.success && json?.data) {
        const d = json.data;
        setAiDraftKit({
          id: `ai-chibo-${Date.now()}`,
          quarter: json.engine === 'GEMINI_AI' ? 'AI Gemini soạn riêng' : 'Đề cương gợi ý',
          docType: aiUnitName,
          title: d.title,
          reference: `${d.reference || 'Chỉ thị 07-CT/TW & Quy định 144-QĐ/TW'}${d.quoteCitation ? ` · ${d.quoteCitation}` : ''}`,
          summary: `${d.summary}${d.quote ? ` — Lời Bác dạy: “${d.quote}”` : ''}`,
          outline: Array.isArray(d.outline) ? d.outline : [],
          discussionPrompts: Array.isArray(d.discussionPrompts) ? d.discussionPrompts : [],
          fileName: `de-cuong-ai-${Date.now()}`,
        });
        emitLucianToast('AI Gemini đã soạn xong Đề cương Chi bộ — bạn có thể tải Word (.doc) hoặc in A4 ngay!', 'success');
      } else {
        emitLucianToast(json?.error || 'Không thể soạn đề cương lúc này.', 'warning');
      }
    } catch {
      emitLucianToast('Lỗi kết nối máy chủ AI.', 'warning');
    } finally {
      setAiDrafting(false);
    }
  };

  const handleDownloadWord = (kit: ChiBoDocumentKit) => {
    const html = buildPrintableHtml(kit);
    const blob = new Blob(['\uFEFF', html], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${kit.fileName}.doc`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloadedId(kit.id);
    emitLucianToast(`Đã tải tài liệu “${kit.docType}” (.doc) về máy!`, 'success');
    setTimeout(() => setDownloadedId(null), 3500);
  };

  const handlePrintA4 = (kit: ChiBoDocumentKit) => {
    const win = window.open('', '_blank', 'width=860,height=720');
    if (!win) return;
    win.document.write(buildPrintableHtml(kit));
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 300);
  };

  return (
    <section id="dc-chibo-kit" className="dc-section" aria-labelledby="dc-chibo-kit-title">
      <div className="dc-heading">
        <span>KHO TÀI LIỆU &amp; BIỂU MẪU SINH HOẠT CHI BỘ</span>
        <h2 id="dc-chibo-kit-title">Tải về đề cương chuyên đề &amp; biểu mẫu chuẩn in A4.</h2>
        <p>
          Phục vụ Bí thư Chi bộ, đảng viên và đoàn thể phường Thủ Dầu Một mở lên chiếu họp hoặc tải file Word (`.doc`)
          để điền và in ấn trực tiếp.
        </p>
      </div>

      {/* AI Gemini Soạn Đề cương Sinh hoạt Chi bộ theo yêu cầu */}
      <form
        onSubmit={(e) => void handleGenerateAiChiBo(e)}
        className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-[#FFFDF7] to-amber-50/60 p-4 sm:p-5 mb-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-black text-[#751D2C]">
            <Sparkles size={15} className="text-amber-600" />
            <span>TRỢ LÝ AI GEMINI SOẠN ĐỀ CƯƠNG SINH HOẠT CHI BỘ THEO CHỦ ĐỀ RIÊNG</span>
          </div>
          <span className="text-[11px] font-semibold text-amber-900">Tự trích dẫn Toàn tập &amp; xuất Word (.doc)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <input
            type="text"
            value={aiUnitName}
            onChange={(e) => setAiUnitName(e.target.value)}
            placeholder="Tên Chi bộ (VD: Chi bộ Khu phố 3)"
            className="md:col-span-3 px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs font-semibold text-slate-900"
          />
          <input
            type="text"
            value={aiTopic}
            onChange={(e) => setAiTopic(e.target.value)}
            placeholder="Nhập chủ đề sinh hoạt (VD: Thực hành tiết kiệm chống lãng phí, Chuyển đổi số phục vụ dân...)"
            className="md:col-span-6 px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs text-slate-900"
          />
          <button
            type="submit"
            disabled={aiDrafting}
            className="hcm-btn-sheen md:col-span-3 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#751D2C] hover:bg-[#5E1623] text-white text-xs font-extrabold cursor-pointer disabled:opacity-60"
          >
            <Sparkles size={14} className="text-amber-300" />
            {aiDrafting ? 'AI đang soạn...' : 'AI Soạn Đề cương ngay'}
          </button>
        </div>

        {aiDraftKit && (
          <div className="rounded-2xl border border-emerald-200 bg-white p-4 space-y-2.5 mt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
                {aiDraftKit.quarter} · {aiDraftKit.docType}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadWord(aiDraftKit)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#751D2C] text-white text-xs font-bold cursor-pointer"
                >
                  <LucianDownloadCheckIcon downloaded={downloadedId === aiDraftKit.id} size={13} /> Tải Word (.doc)
                </button>
                <button
                  type="button"
                  onClick={() => handlePrintA4(aiDraftKit)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-950 border border-amber-300 text-xs font-bold cursor-pointer"
                >
                  <Printer size={13} /> In A4
                </button>
              </div>
            </div>
            <h4 className="text-sm font-extrabold text-slate-900">{aiDraftKit.title}</h4>
            <p className="text-xs text-slate-700 leading-relaxed">{aiDraftKit.summary}</p>
            <ol className="list-decimal pl-5 text-xs text-slate-700 space-y-1">
              {aiDraftKit.outline.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ol>
          </div>
        )}
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CHI_BO_DOCUMENT_KITS.map((kit) => (
          <article
            key={kit.id}
            className="bg-white border border-amber-200/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-[#751D2C] border border-red-200">
                  <BookMarked size={12} />
                  {kit.quarter}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">
                  <FileText size={12} />
                  {kit.docType}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 leading-snug mb-1.5">{kit.title}</h3>
              <p className="text-xs font-semibold text-amber-800 mb-2">{kit.reference}</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">{kit.summary}</p>
              <details className="text-xs text-slate-700 bg-slate-50 rounded-xl p-3 border border-slate-200">
                <summary className="cursor-pointer font-bold text-[#751D2C]">
                  Xem khung nội dung chi tiết ({kit.outline.length} phần)
                </summary>
                <ol className="list-decimal pl-4 mt-2 space-y-1.5">
                  {kit.outline.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </details>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleDownloadWord(kit)}
                className="hcm-btn-sheen inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#751D2C] text-white hover:bg-[#5E1623] transition-colors cursor-pointer"
              >
                <LucianDownloadCheckIcon downloaded={downloadedId === kit.id} size={14} />
                {downloadedId === kit.id ? 'Đã tải file Word' : 'Tải file Word (.doc)'}
              </button>
              <button
                type="button"
                onClick={() => handlePrintA4(kit)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-50 text-amber-950 border border-amber-300 hover:bg-amber-100 transition-colors"
              >
                <Printer size={14} />
                Xem &amp; In khổ A4
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

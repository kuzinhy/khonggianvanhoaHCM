import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Download,
  Image as ImageIcon,
  Layers,
  RefreshCw,
  Share2,
  Sparkles,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface FramePreset {
  id: string;
  name: string;
  badge: string;
  topBanner: string;
  bottomLine1: string;
  bottomLine2: string;
  primaryColor: string;
  accentColor: string;
  ribbonColor: string;
}

const AVATAR_FRAME_PRESETS: FramePreset[] = [
  {
    id: '19-5',
    name: 'Kỷ niệm 19/5 — Ngày sinh Chủ tịch Hồ Chí Minh',
    badge: '19/05 · Sinh nhật Bác',
    topBanner: 'KỶ NIỆM NGÀY SINH CHỦ TỊCH HỒ CHÍ MINH (19/5/1890)',
    bottomLine1: 'SỐNG, CHIẾN ĐẤU, LAO ĐỘNG VÀ HỌC TẬP',
    bottomLine2: 'THEO GƯƠNG BÁC HỒ VĨ ĐẠI · PHƯỜNG THỦ DẦU MỘT',
    primaryColor: '#881337',
    accentColor: '#F59E0B',
    ribbonColor: '#B91C1C',
  },
  {
    id: '05-6',
    name: 'Kỷ niệm 05/6 — Ngày Bác ra đi tìm đường cứu nước',
    badge: '05/06 · Bến Nhà Rồng',
    topBanner: 'HÀNH TRÌNH THEO DẤU CHÂN BÁC (05/6/1911)',
    bottomLine1: 'TỰ HÀO THÀNH PHỐ MANG TÊN BÁC',
    bottomLine2: 'KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH · PHƯỜNG THỦ DẦU MỘT',
    primaryColor: '#7F1D1D',
    accentColor: '#FBBF24',
    ribbonColor: '#991B1B',
  },
  {
    id: '02-9',
    name: 'Quốc khánh 02/9 — Độc lập · Tự do · Hạnh phúc',
    badge: '02/09 · Quốc khánh',
    topBanner: 'CHÀO MỪNG QUỐC KHÁNH NƯỚC CHXHCN VIỆT NAM (02/9)',
    bottomLine1: 'KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP, TỰ DO',
    bottomLine2: 'PHƯỜNG THỦ DẦU MỘT · THÀNH PHỐ HỒ CHÍ MINH',
    primaryColor: '#991B1B',
    accentColor: '#FACC15',
    ribbonColor: '#B91C1C',
  },
  {
    id: 'qd-144',
    name: 'Chiến dịch "Tôi học tập & làm theo Bác" (QĐ 144)',
    badge: 'QĐ 144-QĐ/TW',
    topBanner: 'KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH — PHƯỜNG THỦ DẦU MỘT',
    bottomLine1: 'CẦN · KIỆM · LIÊM · CHÍNH · CHÍ CÔNG VÔ TƯ',
    bottomLine2: 'HỌC BÁC MỖI NGÀY · PHỤC VỤ NHÂN DÂN',
    primaryColor: '#1E3A8A',
    accentColor: '#F59E0B',
    ribbonColor: '#7C2D12',
  },
];

interface InfographicSpec {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  palette: { bgTop: string; bgBottom: string; cardBg: string; accent: string };
  points: Array<{ label: string; detail: string }>;
  footerQuote: string;
  source: string;
}

const INFOGRAPHIC_LIBRARY: InfographicSpec[] = [
  {
    id: 'info-144',
    tag: 'QUY ĐỊNH 144-QĐ/TW (09/5/2024)',
    title: '05 CHUẨN MỰC ĐẠO ĐỨC CÁCH MẠNG GIAI ĐOẠN MỚI',
    subtitle: 'Dành cho Cán bộ, Đảng viên Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    palette: { bgTop: '#7F1D1D', bgBottom: '#450A0A', cardBg: '#FFFBEB', accent: '#D97706' },
    points: [
      { label: 'Điều 1 · Yêu nước, tôn trọng Nhân dân', detail: 'Tuyệt đối trung thành với Đảng, Tổ quốc; đặt lợi ích quốc gia, dân tộc và Nhân dân lên trên hết.' },
      { label: 'Điều 2 · Bản lĩnh, đổi mới, sáng tạo', detail: 'Dám nghĩ, dám nói, dám làm, dám chịu trách nhiệm, dám đổi mới vì lợi ích chung.' },
      { label: 'Điều 3 · Cần, kiệm, liêm, chính, chí công vô tư', detail: 'Không tham nhũng, tiêu cực; sống trung thực, thẳng thắn, trong sạch, không cơ hội.' },
      { label: 'Điều 4 · Đoàn kết, kỷ cương, tình thương, trách nhiệm', detail: 'Giữ gìn đoàn kết nội bộ; sống nhân ái, nghĩa tình; làm tròn bổn phận được giao.' },
      { label: 'Điều 5 · Gương mẫu, khiêm tốn, tu dưỡng suốt đời', detail: 'Nói đi đôi với làm; thường xuyên tự soi, tự sửa, học tập suốt đời theo gương Bác Hồ.' },
    ],
    footerQuote: '“Đảng ta là một Đảng cầm quyền. Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng.”',
    source: 'Bộ Chính trị (QĐ 144-QĐ/TW) · Di chúc Chủ tịch Hồ Chí Minh (1969)',
  },
  {
    id: 'info-treasures',
    tag: 'QUYẾT ĐỊNH 1426/QĐ-TTg (2012)',
    title: '05 BẢO VẬT QUỐC GIA CỦA CHỦ TỊCH HỒ CHÍ MINH',
    subtitle: 'Di sản văn bản gốc độc bản gắn liền các bước ngoặt lịch sử dân tộc',
    palette: { bgTop: '#881337', bgBottom: '#4C0519', cardBg: '#FFFDF7', accent: '#E11D48' },
    points: [
      { label: '1. Đường Kách mệnh (1927)', detail: 'Cẩm nang lý luận chuẩn bị thành lập Đảng, mở đầu bằng 23 điều Tư cách một người cách mệnh.' },
      { label: '2. Ngục trung nhật ký (1942–1943)', detail: '133 bài thơ chữ Hán viết trong lao tù Quảng Tây — kết tinh chất thép và tinh thần nhân văn.' },
      { label: '3. Lời kêu gọi Toàn quốc kháng chiến (19/12/1946)', detail: '“Thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.”' },
      { label: '4. Lời kêu gọi chống Mỹ cứu nước (17/07/1966)', detail: 'Khẳng định chân lý bất hủ mọi thời đại: “Không có gì quý hơn độc lập, tự do.”' },
      { label: '5. Bản Di chúc (1965–1969)', detail: 'Tài liệu “Tuyệt đối bí mật” kết tinh tư tưởng xây dựng Đảng, bồi dưỡng thế hệ trẻ và kiến thiết đất nước.' },
    ],
    footerQuote: '“Dân ta phải biết sử ta, cho tường gốc tích nước nhà Việt Nam.”',
    source: 'Hồ Chí Minh Toàn tập (15 tập) · Bảo tàng Lịch sử Quốc gia',
  },
  {
    id: 'info-danvan',
    tag: 'BÀI BÁO KINH ĐIỂN (15/10/1949)',
    title: 'PHƯƠNG CHÂM “DÂN VẬN KHÉO” CỦA BÁC HỒ',
    subtitle: 'Cẩm nang thực hành phục vụ Nhân dân tại Khu phố & Bộ phận Một cửa',
    palette: { bgTop: '#1E3A8A', bgBottom: '#172554', cardBg: '#F8FAFC', accent: '#2563EB' },
    points: [
      { label: 'Óc nghĩ', detail: 'Nghiên cứu thấu đáo chủ trương, chính sách và lắng nghe tâm tư thực tế của người dân.' },
      { label: 'Mắt trông', detail: 'Quan sát trực tiếp đời sống cơ sở, phát hiện kịp thời khó khăn của hộ nghèo, người yếu thế.' },
      { label: 'Tai nghe', detail: 'Lắng nghe ý kiến phản ánh, góp ý chân thành của Nhân dân với thái độ cầu thị, tôn trọng.' },
      { label: 'Chân đi', detail: 'Sâu sát khu phố, cơ sở, không quan liêu bàn giấy; đến tận nơi giải quyết vướng mắc.' },
      { label: 'Miệng nói · Tay làm', detail: 'Giải thích dễ hiểu, thấu tình đạt lý và gương mẫu bắt tay làm trước để dân tin, dân theo.' },
    ],
    footerQuote: '“Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.”',
    source: 'Hồ Chí Minh Toàn tập, tập 6 (Báo Sự thật số 120, 15/10/1949)',
  },
  {
    id: 'info-5dieu',
    tag: 'THƯ GỬI THIẾU NIÊN, NHI ĐỒNG (15/05/1961)',
    title: '05 ĐIỀU BÁC HỒ DẠY THIẾU NIÊN, NHI ĐỒNG',
    subtitle: 'Chuẩn mực rèn luyện của học sinh & đội viên Phường Thủ Dầu Một',
    palette: { bgTop: '#065F46', bgBottom: '#064E3B', cardBg: '#F0FDF4', accent: '#10B981' },
    points: [
      { label: 'Điều 1', detail: 'Yêu Tổ quốc, yêu đồng bào — tự hào truyền thống lịch sử và sống nhân ái, sẻ chia.' },
      { label: 'Điều 2', detail: 'Học tập tốt, lao động tốt — chuyên cần tri thức, yêu lao động và biết giúp đỡ gia đình.' },
      { label: 'Điều 3', detail: 'Đoàn kết tốt, kỷ luật tốt — hòa đồng cùng bạn bè, chấp hành nội quy trường lớp và pháp luật.' },
      { label: 'Điều 4', detail: 'Giữ gìn vệ sinh thật tốt — bảo vệ sức khỏe bản thân, trường học và môi trường xanh – sạch – đẹp.' },
      { label: 'Điều 5', detail: 'Khiêm tốn, thật thà, dũng cảm — trung thực trong học tập, dám nhận lỗi và bảo vệ điều đúng.' },
    ],
    footerQuote: '“Non sông Việt Nam có trở nên tươi đẹp hay không... chính là nhờ một phần lớn ở công học tập của các em.”',
    source: 'Hồ Chí Minh Toàn tập, tập 4 & tập 13, NXB CTQG Sự thật',
  },
];

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

export const HcmAvatarFrameAndInfographicView: React.FC = () => {
  const [subTab, setSubTab] = useState<'AVATAR' | 'INFOGRAPHIC'>('AVATAR');
  const [selectedPreset, setSelectedPreset] = useState<FramePreset>(AVATAR_FRAME_PRESETS[0]);
  const [userImg, setUserImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState<number>(1.05);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [customTag, setCustomTag] = useState<string>('');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [activeInfo, setActiveInfo] = useState<InfographicSpec>(INFOGRAPHIC_LIBRARY[0]);

  const avatarCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const infoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Load default portrait photo so preview looks meaningful immediately
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setUserImg(img);
    img.src = '/assets/hcm-space/hoasen.png';
  }, []);

  // Render 1080x1080 Avatar Frame on canvas
  useEffect(() => {
    if (subTab !== 'AVATAR') return;
    const canvas = avatarCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const S = 1080;
    canvas.width = S;
    canvas.height = S;

    // Background base
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, S, S);

    // Draw user photo centered with zoom + pan
    if (userImg) {
      const scaleBase = Math.max(S / userImg.width, S / userImg.height);
      const drawW = userImg.width * scaleBase * zoom;
      const drawH = userImg.height * scaleBase * zoom;
      const dx = (S - drawW) / 2 + offsetX * 4;
      const dy = (S - drawH) / 2 + offsetY * 4;
      ctx.drawImage(userImg, dx, dy, drawW, drawH);
    }

    // Subtle radial vignette for crisp typography contrast
    const grad = ctx.createLinearGradient(0, S * 0.62, 0, S);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.55, 'rgba(20, 4, 10, 0.58)');
    grad.addColorStop(1, selectedPreset.primaryColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, S * 0.55, S, S * 0.45);

    // Outer ceremonial golden + crimson double frame
    ctx.strokeStyle = selectedPreset.primaryColor;
    ctx.lineWidth = 34;
    ctx.strokeRect(17, 17, S - 34, S - 34);

    ctx.strokeStyle = selectedPreset.accentColor;
    ctx.lineWidth = 6;
    ctx.strokeRect(40, 40, S - 80, S - 80);

    // Top curved badge ribbon
    ctx.fillStyle = selectedPreset.primaryColor;
    ctx.beginPath();
    ctx.roundRect(90, 48, S - 180, 70, 35);
    ctx.fill();
    ctx.strokeStyle = selectedPreset.accentColor;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#FEF3C7';
    ctx.font = 'bold 26px "Be Vietnam Pro", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(selectedPreset.topBanner, S / 2, 84);

    // Gold Star emblem on top-right corner
    ctx.save();
    ctx.translate(S - 110, 175);
    ctx.fillStyle = selectedPreset.ribbonColor;
    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = selectedPreset.accentColor;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.font = 'bold 46px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', 0, 3);
    ctx.restore();

    // Bottom ceremonial banner box
    ctx.fillStyle = selectedPreset.primaryColor;
    ctx.beginPath();
    ctx.roundRect(56, S - 235, S - 112, 178, 28);
    ctx.fill();
    ctx.strokeStyle = selectedPreset.accentColor;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#FDE68A';
    ctx.font = '800 33px "Be Vietnam Pro", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(selectedPreset.bottomLine1, S / 2, S - 178);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 25px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(selectedPreset.bottomLine2, S / 2, S - 130);

    const footerLine = customTag.trim()
      ? `${customTag.trim()} · khonggianvanhoa-hcm.vercel.app`
      : 'Hưởng ứng Không gian Văn hóa Hồ Chí Minh · TP. Hồ Chí Minh';
    ctx.fillStyle = '#FCD34D';
    ctx.font = '600 22px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(footerLine, S / 2, S - 86);
  }, [subTab, selectedPreset, userImg, zoom, offsetX, offsetY, customTag]);

  // Render 1080x1920 Vertical 9:16 Infographic on canvas
  useEffect(() => {
    if (subTab !== 'INFOGRAPHIC') return;
    const canvas = infoCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, activeInfo.palette.bgTop);
    bg.addColorStop(1, activeInfo.palette.bgBottom);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Decorative gold border
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.lineWidth = 5;
    ctx.strokeRect(28, 28, W - 56, H - 56);

    // Top Institutional Header
    ctx.fillStyle = '#FDE68A';
    ctx.font = '700 24px "Be Vietnam Pro", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH · PHƯỜNG THỦ DẦU MỘT, TP. HỒ CHÍ MINH', W / 2, 90);

    // Tag pill
    ctx.fillStyle = activeInfo.palette.accent;
    ctx.beginPath();
    ctx.roundRect(W / 2 - 280, 125, 560, 52, 26);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 24px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(activeInfo.tag, W / 2, 158);

    // Main title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 46px "Be Vietnam Pro", Arial, sans-serif';
    let curY = wrapCanvasText(ctx, activeInfo.title, W / 2, 245, W - 140, 60);

    ctx.fillStyle = '#FEF3C7';
    ctx.font = '600 26px "Be Vietnam Pro", Arial, sans-serif';
    curY = wrapCanvasText(ctx, activeInfo.subtitle, W / 2, curY + 12, W - 160, 38);

    // 5 structured cards
    let cardY = Math.max(curY + 32, 410);
    const cardH = 212;
    const gap = 24;
    activeInfo.points.forEach((pt, idx) => {
      ctx.fillStyle = activeInfo.palette.cardBg;
      ctx.beginPath();
      ctx.roundRect(68, cardY, W - 136, cardH, 24);
      ctx.fill();

      // Number circle
      ctx.fillStyle = activeInfo.palette.bgTop;
      ctx.beginPath();
      ctx.arc(128, cardY + cardH / 2, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FDE68A';
      ctx.font = '900 32px "Be Vietnam Pro", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(idx + 1), 128, cardY + cardH / 2 + 11);

      ctx.textAlign = 'left';
      ctx.fillStyle = activeInfo.palette.bgTop;
      ctx.font = '800 29px "Be Vietnam Pro", Arial, sans-serif';
      ctx.fillText(pt.label, 185, cardY + 56);

      ctx.fillStyle = '#1E293B';
      ctx.font = '500 25px "Be Vietnam Pro", Arial, sans-serif';
      wrapCanvasText(ctx, pt.detail, 185, cardY + 102, W - 285, 36);

      cardY += cardH + gap;
    });

    // Footer Quote box
    const qY = Math.min(cardY + 16, H - 270);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.roundRect(68, qY, W - 136, 155, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'italic 700 26px "Be Vietnam Pro", Arial, sans-serif';
    wrapCanvasText(ctx, activeInfo.footerQuote, W / 2, qY + 52, W - 200, 38);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 22px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText(`Nguồn: ${activeInfo.source}`, W / 2, H - 68);
  }, [subTab, activeInfo]);

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setUserImg(img);
        setZoom(1.05);
        setOffsetX(0);
        setOffsetY(0);
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadCanvas = (canvas: HTMLCanvasElement | null, filename: string, id: string) => {
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
    setDownloadedId(id);
    window.setTimeout(() => setDownloadedId(null), 2400);
  };

  return (
    <div className="space-y-5">
      {/* Header giới thiệu */}
      <div className="rounded-3xl border border-amber-200 bg-gradient-to-r from-[#FFFBF2] via-white to-[#FFF1F3] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> Công cụ Lan tỏa Cộng đồng trên Mạng xã hội &amp; Nhóm Zalo Khu phố
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Studio Khung Avatar Chiến dịch &amp; Kho Infographic Chuẩn Dọc (9:16)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Tạo ảnh đại diện hưởng ứng kỷ niệm 19/5, 05/6, 02/9 độ phân giải cao 1080×1080px và tải bộ Infographic tuyên truyền chuẩn Zalo/Facebook hoàn toàn miễn phí ngay trên trình duyệt.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSubTab('AVATAR')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold cursor-pointer transition-all ${
              subTab === 'AVATAR'
                ? 'bg-rose-700 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-rose-50'
            }`}
          >
            <Camera className="h-4 w-4" /> Tạo Khung Avatar
          </button>
          <button
            type="button"
            onClick={() => setSubTab('INFOGRAPHIC')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold cursor-pointer transition-all ${
              subTab === 'INFOGRAPHIC'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-blue-50'
            }`}
          >
            <Layers className="h-4 w-4" /> Kho Infographic 9:16 ({INFOGRAPHIC_LIBRARY.length})
          </button>
        </div>
      </div>

      {subTab === 'AVATAR' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Cột trái: Bản xem trước Canvas HD */}
          <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                <ImageIcon className="h-4 w-4 text-rose-700" /> Xem trước ảnh đại diện (1080 × 1080 px)
              </span>
              <span className="rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[11px] font-bold text-rose-800">
                {selectedPreset.badge}
              </span>
            </div>

            <div className="relative mx-auto w-full max-w-[420px] aspect-square rounded-2xl overflow-hidden border border-amber-200 shadow-md bg-slate-50">
              <canvas ref={avatarCanvasRef} className="w-full h-full block" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadImage}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-[#EFF6FF] hover:bg-blue-100 px-4 py-2 text-xs font-extrabold text-blue-800 cursor-pointer"
              >
                <Upload className="h-4 w-4" /> Tải ảnh chân dung của bạn
              </button>
              <button
                type="button"
                onClick={() =>
                  handleDownloadCanvas(
                    avatarCanvasRef.current,
                    `avatar-kgvh-hcm-${selectedPreset.id}.png`,
                    'avatar'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-700 hover:bg-rose-800 px-5 py-2 text-xs font-extrabold text-white shadow-sm cursor-pointer"
              >
                {downloadedId === 'avatar' ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
                {downloadedId === 'avatar' ? 'Đã tải PNG 1080×1080!' : 'Tải ảnh đại diện PNG'}
              </button>
            </div>
          </div>

          {/* Cột phải: Tùy chỉnh khung & ảnh */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
                Bước 1 · Chọn mẫu Khung chiến dịch
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {AVATAR_FRAME_PRESETS.map((preset) => {
                  const active = preset.id === selectedPreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPreset(preset)}
                      className={`rounded-2xl border p-3 text-left transition-all cursor-pointer space-y-1 ${
                        active
                          ? 'border-rose-600 bg-rose-50/70 ring-1 ring-rose-200'
                          : 'border-slate-200 bg-[#FBFDFF] hover:border-blue-300'
                      }`}
                    >
                      <span
                        className="inline-block rounded-md px-2 py-0.5 text-[10.5px] font-extrabold text-white"
                        style={{ backgroundColor: preset.primaryColor }}
                      >
                        {preset.badge}
                      </span>
                      <p className="text-xs font-extrabold text-slate-900">{preset.name}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
                  Bước 2 · Căn chỉnh ảnh &amp; Chữ ký đơn vị
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1.05);
                    setOffsetX(0);
                    setOffsetY(0);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:underline cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" /> Đặt lại vị trí
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <label className="block space-y-1">
                  <span className="flex items-center justify-between font-bold text-slate-700">
                    <span className="inline-flex items-center gap-1">
                      <ZoomIn className="h-3.5 w-3.5 text-blue-700" /> Thu phóng ảnh
                    </span>
                    <span>{Math.round(zoom * 100)}%</span>
                  </span>
                  <input
                    type="range"
                    min={0.7}
                    max={2.2}
                    step={0.05}
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="w-full accent-rose-700"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="font-bold text-slate-700">Dịch trái / phải ({offsetX})</span>
                    <input
                      type="range"
                      min={-60}
                      max={60}
                      step={2}
                      value={offsetX}
                      onChange={(e) => setOffsetX(Number(e.target.value))}
                      className="w-full accent-blue-700"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-bold text-slate-700">Dịch lên / xuống ({offsetY})</span>
                    <input
                      type="range"
                      min={-60}
                      max={60}
                      step={2}
                      value={offsetY}
                      onChange={(e) => setOffsetY(Number(e.target.value))}
                      className="w-full accent-blue-700"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="font-bold text-slate-700">Tên đơn vị / Chi bộ / Khu phố hiển thị ở chân khung (tùy chọn)</span>
                  <input
                    type="text"
                    value={customTag}
                    onChange={(e) => setCustomTag(e.target.value)}
                    placeholder="VD: Chi bộ Khu phố 3 · Trường TH Phú Cường · Đoàn Phường Thủ Dầu Một..."
                    maxLength={65}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3 py-2 text-xs"
                  />
                </label>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3 text-[11.5px] text-emerald-950 flex items-start gap-2">
                <Share2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Bảo mật quyền riêng tư 100%:</strong> Ảnh chân dung của bạn được xử lý hoàn toàn trực tiếp trên thiết bị của bạn (HTML5 Canvas), không tải lên máy chủ ngoài.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* KHO INFOGRAPHIC CHUẨN DỌC 9:16 */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
              Chọn ấn phẩm Infographic chuẩn dọc (1080 × 1920 px — Tối ưu Zalo / Facebook Story)
            </p>
            <div className="space-y-2.5">
              {INFOGRAPHIC_LIBRARY.map((item) => {
                const active = item.id === activeInfo.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveInfo(item)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer space-y-1 ${
                      active
                        ? 'border-rose-600 bg-rose-50/75 shadow-sm ring-1 ring-rose-200'
                        : 'border-slate-200 bg-white hover:border-blue-300'
                    }`}
                  >
                    <span
                      className="inline-block rounded-md px-2 py-0.5 text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: item.palette.bgTop }}
                    >
                      {item.tag}
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">{item.title}</p>
                    <p className="text-[11px] text-slate-600">{item.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                handleDownloadCanvas(
                  infoCanvasRef.current,
                  `infographic-${activeInfo.id}-thudaumot.png`,
                  activeInfo.id
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-rose-700 hover:bg-rose-800 px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-sm cursor-pointer"
            >
              {downloadedId === activeInfo.id ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
              {downloadedId === activeInfo.id
                ? 'Đã tải Infographic HD (1080×1920)!'
                : 'Tải Infographic PNG HD chia sẻ Zalo / Nhóm Chi bộ'}
            </button>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-5 flex flex-col items-center space-y-3 shadow-2xs">
            <div className="w-full flex items-center justify-between text-xs">
              <span className="font-extrabold text-slate-800">Xem trước ấn phẩm Infographic 9:16</span>
              <span className="text-[11px] font-semibold text-slate-500">1080 × 1920 px · Chuẩn nguồn Toàn tập</span>
            </div>
            <div className="w-full max-w-[380px] aspect-[9/16] rounded-2xl overflow-hidden border border-amber-200 shadow-lg bg-slate-900">
              <canvas ref={infoCanvasRef} className="w-full h-full block" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

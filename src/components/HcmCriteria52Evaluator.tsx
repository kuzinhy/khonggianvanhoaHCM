import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Image as ImageIcon,
  Printer,
  RotateCcw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { DEFAULT_UNITS } from '../data/hcmContestData';
import {
  fetchHcm52Evaluations,
  saveHcm52Evaluation,
  uploadAdminFile,
  type Hcm52EvaluationDto,
} from '../services/communitySyncService';

export interface Hcm52SubContent {
  id: string;
  code: string;
  title: string;
  indicators: string[]; // Tổng 52 tiêu chí thành phần
  mustBeFive?: boolean; // Bắt buộc đạt tuyệt đối 5,0/5,0
}

export interface Hcm52Group {
  id: string;
  order: number;
  title: string;
  weightPercent: number;
  contents: Hcm52SubContent[];
}

// Khung 5 Nhóm – 20 Nội dung – 52 Tiêu chí thành phần (theo Dự thảo Bộ tiêu chí Sở VH&TT TP.HCM 11/2026 & KH 157/KH-UBND)
export const HCM_52_CRITERIA_GROUPS: Hcm52Group[] = [
  {
    id: 'grp1',
    order: 1,
    title: 'Nhóm 1: Hiệu quả hoạt động & Chất lượng trải nghiệm',
    weightPercent: 30,
    contents: [
      {
        id: 'n1_1',
        code: '1.1',
        title: 'Tần suất hoạt động thường xuyên, gắn với sinh hoạt cơ sở',
        indicators: [
          'Tổ chức sinh hoạt chuyên đề, kể chuyện về Bác định kỳ hằng tháng',
          'Gắn hoạt động KGVH với các ngày lễ lớn, kỷ niệm sinh nhật Bác (19/5)',
          'Duy trì nhật ký/sổ theo dõi lượt người tham quan, học tập thực tế',
        ],
      },
      {
        id: 'n1_2',
        code: '1.2',
        title: 'Tính tương tác, thân thiện và hấp dẫn người tham gia',
        indicators: [
          'Đa dạng hình thức trải nghiệm (trưng bày trực quan, nghe audio, xem phim, hỏi đáp)',
          'Phù hợp với từng nhóm đối tượng (người cao tuổi, cán bộ, học sinh, thanh niên)',
          'Không gian mở, dễ tiếp cận, tạo cảm giác gần gũi thay vì trưng bày tĩnh',
        ],
      },
      {
        id: 'n1_3',
        code: '1.3',
        title: 'Ứng dụng chuyển đổi số, mã QR và trải nghiệm đa phương tiện',
        indicators: [
          'Niêm yết mã QR truy cập tủ sách số, tư liệu hình ảnh, bảo tàng 3D',
          'Có bài thuyết minh âm thanh/podcast hoặc flashcard học nhanh trên điện thoại',
          'Kết nối liên thông với Cổng Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một',
        ],
      },
      {
        id: 'n1_4',
        code: '1.4',
        title: 'Mức độ hài lòng và phản hồi thực tế của người tham gia',
        indicators: [
          'Có kênh tiếp nhận góp ý, cảm nhận (Sổ vàng truyền thống / QR khảo sát)',
          'Tỷ lệ phản hồi hài lòng của người dân, học sinh, cán bộ đạt trên 90%',
          'Kịp thời cải tiến hoạt động dựa trên ý kiến đóng góp của cơ sở',
        ],
      },
    ],
  },
  {
    id: 'grp2',
    order: 2,
    title: 'Nhóm 2: Chất lượng nội dung & Chủ đề trưng bày',
    weightPercent: 25,
    contents: [
      {
        id: 'n2_1',
        code: '2.1',
        title: 'Tính chính xác, độ tin cậy của tư liệu, hình ảnh, hiện vật (ĐIỀU KIỆN CỨNG 5,0/5,0)',
        mustBeFive: true,
        indicators: [
          '100% hình ảnh, câu trích dẫn, mốc lịch sử đúng nguồn chính thống (Bảo tàng HCM, Hồ Chí Minh Toàn tập)',
          'Không sử dụng ảnh sai bối cảnh, câu nói giả mạo hoặc tài liệu chưa qua kiểm chứng',
          'Có ghi chú rõ xuất xứ, thời gian, địa điểm dưới từng ảnh/tư liệu trưng bày',
        ],
      },
      {
        id: 'n2_2',
        code: '2.2',
        title: 'Tính hệ thống, toàn diện về cuộc đời, tư tưởng, đạo đức, phong cách Bác',
        indicators: [
          'Thể hiện mạch lạc các giai đoạn cuộc đời, hành trình cứu nước và Bản Di chúc',
          'Cập nhật đầy đủ Chỉ thị 07-CT/TW (2026), Quy định 144-QĐ/TW và Kế hoạch 157/KH-UBND',
          'Cân đối giữa tư liệu văn bản, sách báo, hình ảnh và hiện vật/mô hình',
        ],
      },
      {
        id: 'n2_3',
        code: '2.3',
        title: 'Gắn kết bản sắc địa phương, ngành nghề và đặc thù đơn vị',
        indicators: [
          'Lồng ghép dấu ấn Cụ Phó bảng Nguyễn Sinh Sắc tại Chùa Hội Khánh và truyền thống Đất Thủ',
          'Gắn chủ đề với đặc thù đơn vị (y tế: Lương y như từ mẫu; một cửa: 4 Xin – 4 Luôn; trường học: 5 Điều Bác dạy)',
          'Giới thiệu kịp thời gương Người tốt – Việc tốt ngay tại khu phố/đơn vị',
        ],
      },
      {
        id: 'n2_4',
        code: '2.4',
        title: 'Thường xuyên cập nhật, làm mới chuyên đề theo thời sự',
        indicators: [
          'Định kỳ bổ sung đầu sách mới, bài viết chuyên đề, tin hoạt động mới hằng quý',
          'Đổi mới góc trưng bày chuyên đề theo chủ đề học tập hằng năm của Thành phố',
        ],
      },
    ],
  },
  {
    id: 'grp3',
    order: 3,
    title: 'Nhóm 3: Tác động & Sức lan tỏa xã hội',
    weightPercent: 25,
    contents: [
      {
        id: 'n3_1',
        code: '3.1',
        title: 'Chuyển biến thực chất trong nhận thức, đạo đức công vụ và ứng xử văn hóa',
        indicators: [
          'Cán bộ, công chức thực hiện tốt văn hóa giao tiếp, tận tụy phục vụ nhân dân',
          'Học sinh, đoàn viên, người dân thể hiện nếp sống văn minh, nghĩa tình, tuân thủ pháp luật',
          '100% cán bộ, đảng viên xây dựng bản cam kết tu dưỡng và tự soi – tự sửa định kỳ',
        ],
      },
      {
        id: 'n3_2',
        code: '3.2',
        title: 'Gắn kết công trình, phần việc "Dân vận khéo" và an sinh cộng đồng',
        indicators: [
          'Duy trì ít nhất 01 mô hình/phần việc cụ thể học theo Bác (Bếp cơm 0 đồng, 60 phút vì cộng đồng, hỗ trợ VNeID...)',
          'Giải quyết thiết thực các vấn đề dân sinh, chỉnh trang hẻm xanh – sạch – đẹp',
          'Có kết quả đo lường cụ thể về số hộ/người dân được thụ hưởng',
        ],
      },
      {
        id: 'n3_3',
        code: '3.3',
        title: 'Phát hiện, tôn vinh và nhân rộng gương điển hình tiên tiến',
        indicators: [
          'Thường xuyên biểu dương gương sáng tiêu biểu trong sinh hoạt chi bộ, tổ dân phố',
          'Lan tỏa câu chuyện người tốt việc tốt trên website, Fanpage và bảng tin khu phố',
        ],
      },
      {
        id: 'n3_4',
        code: '3.4',
        title: 'Huy động sự tham gia tự giác của cộng đồng, doanh nghiệp, cơ sở tôn giáo',
        indicators: [
          'Người dân, chức sắc tôn giáo, doanh nghiệp cùng chung tay đóng góp sách, tư liệu, kinh phí xã hội hóa',
          'Tạo sức lan tỏa liên kết giữa không gian vật thể – phi vật thể – không gian mạng',
        ],
      },
    ],
  },
  {
    id: 'grp4',
    order: 4,
    title: 'Nhóm 4: Cơ sở vật chất & Thiết chế không gian',
    weightPercent: 10,
    contents: [
      {
        id: 'n4_1',
        code: '4.1',
        title: 'Vị trí trang trọng, thuận tiện tiếp cận và bảo đảm mỹ quan',
        indicators: [
          'Bố trí tại khu vực trung tâm, sảnh chờ, nhà văn hóa hoặc không gian xanh dễ nhìn thấy',
          'Bày trí trang nghiêm, đúng nghi thức về chân dung, Quốc kỳ, Đảng kỳ và khẩu hiệu',
        ],
      },
      {
        id: 'n4_2',
        code: '4.2',
        title: 'Trang thiết bị trưng bày, tủ sách và ánh sáng bảo đảm chất lượng',
        indicators: [
          'Có tủ sách/kệ trưng bày gọn gàng, sạch sẽ, đủ ánh sáng đọc và tham quan',
          'Có bảng tên, biển chỉ dẫn, hệ thống khung ảnh hoặc màn hình trình chiếu rõ nét',
        ],
      },
      {
        id: 'n4_3',
        code: '4.3',
        title: 'Hạ tầng kết nối số phục vụ tra cứu tại chỗ',
        indicators: [
          'Có Wifi/mã QR in sắc nét, bền đẹp, quét ổn định trên điện thoại',
          'Bảo đảm an toàn điện, phòng cháy chữa cháy và vệ sinh môi trường không gian',
        ],
      },
      {
        id: 'n4_4',
        code: '4.4',
        title: 'Tính thích ứng, linh hoạt và tiết kiệm, chống phô trương hình thức',
        indicators: [
          'Quy mô thiết kế hài hòa với điều kiện thực tế của cơ sở, không lãng phí',
          'Kết hợp mảng xanh, thân thiện môi trường, tạo điểm đến văn hóa thư thái',
        ],
      },
    ],
  },
  {
    id: 'grp5',
    order: 5,
    title: 'Nhóm 5: Năng lực quản lý & Vận hành bền vững',
    weightPercent: 10,
    contents: [
      {
        id: 'n5_1',
        code: '5.1',
        title: 'Kế hoạch triển khai, phân công phụ trách và quy chế vận hành rõ ràng',
        indicators: [
          'Có kế hoạch hằng năm cụ thể hóa KH 157/KH-UBND và phân công tổ/cá nhân phụ trách rõ 6 Rõ',
          'Có nội quy tham quan, mượn sách và lịch trực/mở cửa phục vụ cộng đồng',
        ],
      },
      {
        id: 'n5_2',
        code: '5.2',
        title: 'Đội ngũ thuyết minh viên, cộng tác viên tuyên truyền tại cơ sở',
        indicators: [
          'Có cán bộ, đoàn viên hoặc tình nguyện viên am hiểu tư liệu hướng dẫn khách tham quan',
          'Được tập huấn kỹ năng truyền thông số, sử dụng công cụ KGVH trực tuyến',
        ],
      },
      {
        id: 'n5_3',
        code: '5.3',
        title: 'Công tác bảo quản hiện vật, sách báo và an toàn thông tin số',
        indicators: [
          'Kiểm kê, bảo dưỡng định kỳ sách, ảnh, thiết bị trưng bày tránh hư hỏng, phai màu',
          'Kiểm duyệt chặt chẽ nội dung trước khi đăng tải lên không gian mạng của đơn vị',
        ],
      },
      {
        id: 'n5_4',
        code: '5.4',
        title: 'Chế độ sơ kết, tự đánh giá định kỳ và lưu trữ hồ sơ minh chứng',
        indicators: [
          'Thực hiện tự chấm điểm định kỳ 6 tháng/năm và báo cáo Đảng ủy phường',
          'Lưu giữ đầy đủ hồ sơ ảnh minh chứng, biên bản sinh hoạt và số liệu tương tác',
        ],
      },
    ],
  },
];

const TOTAL_INDICATORS = HCM_52_CRITERIA_GROUPS.reduce(
  (sum, g) => sum + g.contents.reduce((s, c) => s + c.indicators.length, 0),
  0
);

const SCORE_LABELS: Record<number, { short: string; color: string }> = {
  1: { short: '1 · Chưa làm', color: 'bg-rose-600 text-white' },
  2: { short: '2 · Hạn chế', color: 'bg-orange-500 text-white' },
  3: { short: '3 · Đạt cơ bản', color: 'bg-amber-500 text-white' },
  4: { short: '4 · Tốt', color: 'bg-sky-600 text-white' },
  5: { short: '5 · Tiêu biểu', color: 'bg-emerald-600 text-white' },
};

function createDefaultScores(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const g of HCM_52_CRITERIA_GROUPS) {
    for (const c of g.contents) {
      map[c.id] = c.mustBeFive ? 5 : 4;
    }
  }
  return map;
}

export const HcmCriteria52Evaluator: React.FC = () => {
  const [unit, setUnit] = useState(DEFAULT_UNITS[0]?.name || 'Chi bộ Khu phố 1');
  const [evaluatorName, setEvaluatorName] = useState('Ban Điều hành Không gian Văn hóa Hồ Chí Minh');
  const [evaluatorRole, setEvaluatorRole] = useState('Đại diện Chi bộ / Đơn vị cơ sở');
  const [scores, setScores] = useState<Record<string, number>>(createDefaultScores);
  const [evidenceNotes, setEvidenceNotes] = useState<Record<string, string>>({});
  const [evidenceImages, setEvidenceImages] = useState<string[]>([]);
  const [savedList, setSavedList] = useState<Hcm52EvaluationDto[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [showPrintView, setShowPrintView] = useState(false);

  useEffect(() => {
    void fetchHcm52Evaluations().then((items) => {
      setSavedList(items);
    });
  }, []);

  // Khi đổi đơn vị, nếu đã có dữ liệu đã lưu thì tự nạp lên
  useEffect(() => {
    const existing = savedList.find((item) => item.unit === unit);
    if (existing) {
      setEvaluatorName(existing.evaluatorName || 'Ban Điều hành Không gian Văn hóa Hồ Chí Minh');
      setEvaluatorRole(existing.evaluatorRole || 'Đại diện Chi bộ / Đơn vị cơ sở');
      setScores({ ...createDefaultScores(), ...existing.scores });
      setEvidenceNotes(existing.evidenceNotes || {});
      setEvidenceImages(existing.evidenceImages || []);
    }
  }, [unit, savedList]);

  const metrics = useMemo(() => {
    let weightedSum = 0;
    let minScore = 5;
    const belowThreeCodes: string[] = [];
    const groupAverages: Record<string, number> = {};

    for (const g of HCM_52_CRITERIA_GROUPS) {
      let gSum = 0;
      for (const c of g.contents) {
        const val = Number(scores[c.id] || 0);
        gSum += val;
        if (val < minScore) minScore = val;
        if (val < 3) belowThreeCodes.push(`${c.code} (${val}/5)`);
      }
      const gAvg = gSum / g.contents.length;
      groupAverages[g.id] = Number(gAvg.toFixed(2));
      weightedSum += gAvg * (g.weightPercent / 100);
    }

    const weightedScore = Number(weightedSum.toFixed(2));
    const accuracyScore = Number(scores['n2_1'] || 0);
    const accuracyPassed = accuracyScore === 5;
    const noBelowThree = belowThreeCodes.length === 0;
    const passedExemplary = weightedScore >= 4.0 && noBelowThree && accuracyPassed;

    let rankLabel = 'Chưa đạt chuẩn — Cần khắc phục';
    if (passedExemplary) {
      rankLabel = 'ĐẠT CHUẨN TIÊU BIỂU TP.HCM';
    } else if (weightedScore >= 3.5 && accuracyPassed) {
      rankLabel = 'Đạt chuẩn Cơ bản (Cần nâng điểm các mục yếu)';
    }

    return {
      weightedScore,
      minScore,
      accuracyScore,
      accuracyPassed,
      noBelowThree,
      belowThreeCodes,
      passedExemplary,
      rankLabel,
      groupAverages,
    };
  }, [scores]);

  const handleUploadEvidence = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadAdminFile(file, false);
      if (uploaded?.url) {
        setEvidenceImages((prev) => [uploaded.url, ...prev].slice(0, 6));
        setNotice('Đã đính kèm ảnh minh chứng thành công.');
      } else {
        // Fallback data URL cục bộ (giới hạn nhẹ) để xem trước & in
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setEvidenceImages((prev) => [reader.result as string, ...prev].slice(0, 6));
          }
        };
        reader.readAsDataURL(file);
      }
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const saved = await saveHcm52Evaluation({
        unit,
        evaluatorName,
        evaluatorRole,
        scores,
        evidenceNotes,
        evidenceImages,
        weightedScore: metrics.weightedScore,
        minScore: metrics.minScore,
        accuracyScore: metrics.accuracyScore,
        passedExemplary: metrics.passedExemplary,
        rankLabel: metrics.rankLabel,
      });
      if (saved) {
        setSavedList((prev) => [saved, ...prev.filter((x) => x.unit !== saved.unit)]);
        setNotice(`Đã lưu Biên bản tự chấm 52 tiêu chí của ${unit} (${metrics.weightedScore}/5,0).`);
        setTimeout(() => setNotice(null), 4500);
      } else {
        setNotice('Không kết nối được máy chủ; kết quả đang giữ tạm trên trình duyệt, bạn vẫn có thể In PDF A4.');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* BẢNG ĐIỀU KHIỂN & KẾT QUẢ TỔNG HỢP */}
      <section className="rounded-3xl border-2 border-[#E5D3B2] bg-gradient-to-br from-[#FFFDF9] via-white to-amber-50/40 p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#751D2C] px-3 py-0.5 text-[10.5px] font-black text-amber-200">
                PHIẾU CHẤM CHUẨN SỞ VH&amp;TT TP.HCM (11/2026)
              </span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10.5px] font-bold text-amber-950">
                5 Nhóm · 20 Nội dung · {TOTAL_INDICATORS} Tiêu chí · Thang 5,0
              </span>
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-black text-[#5B1522]">
              Tự Đánh Giá &amp; Thẩm Định Chất Lượng Không Gian Văn Hóa Hồ Chí Minh Tiêu Biểu
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setScores(createDefaultScores())}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Đặt lại
            </button>
            <button
              type="button"
              onClick={() => setShowPrintView((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400 bg-amber-50 hover:bg-amber-100 px-3.5 py-2 text-xs font-bold text-amber-950 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{showPrintView ? 'Về chế độ chấm điểm' : 'Xem & In Biên bản A4'}</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-4 py-2 text-xs font-bold text-amber-200 shadow-xs cursor-pointer disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? 'Đang lưu...' : 'Lưu kết quả thẩm định'}</span>
            </button>
          </div>
        </div>

        {/* Thông tin đơn vị */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-[#E5D3B2]/70">
          <div>
            <label className="block text-[10.5px] font-bold uppercase text-slate-500 mb-1">
              Đơn vị / Chi bộ / Thiết chế đánh giá
            </label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900"
            >
              {DEFAULT_UNITS.map((u) => (
                <option key={u.id} value={u.name}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10.5px] font-bold uppercase text-slate-500 mb-1">
              Người phụ trách / Tổ thẩm định
            </label>
            <input
              type="text"
              value={evaluatorName}
              onChange={(e) => setEvaluatorName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
            />
          </div>
          <div>
            <label className="block text-[10.5px] font-bold uppercase text-slate-500 mb-1">
              Chức vụ / Thành phần
            </label>
            <input
              type="text"
              value={evaluatorRole}
              onChange={(e) => setEvaluatorRole(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
            />
          </div>
        </div>

        {/* Thẻ Tổng điểm + Cảnh báo điều kiện cứng */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-1">
          <div
            className={`lg:col-span-5 rounded-2xl border-2 p-4 flex items-center justify-between gap-3 ${
              metrics.passedExemplary
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-rose-300 bg-rose-50/70'
            }`}
          >
            <div>
              <p className="text-[11px] font-black uppercase text-slate-600">Tổng điểm trọng số (Thang 5,0)</p>
              <p
                className={`font-serif text-3xl font-black mt-0.5 ${
                  metrics.passedExemplary ? 'text-emerald-800' : 'text-rose-900'
                }`}
              >
                {metrics.weightedScore.toFixed(2)} <span className="text-base font-bold">/ 5,00</span>
              </p>
              <p className="text-xs font-extrabold mt-1 text-slate-800">{metrics.rankLabel}</p>
            </div>
            <div
              className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 ${
                metrics.passedExemplary ? 'bg-emerald-600 text-white' : 'bg-rose-700 text-amber-200'
              }`}
            >
              {metrics.passedExemplary ? <Award className="h-7 w-7" /> : <ShieldAlert className="h-7 w-7" />}
            </div>
          </div>

          {/* 3 Cổng kiểm soát điều kiện bắt buộc */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div
              className={`rounded-2xl border p-3 ${
                metrics.weightedScore >= 4.0
                  ? 'border-emerald-200 bg-white text-emerald-900'
                  : 'border-rose-300 bg-rose-50 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                {metrics.weightedScore >= 4.0 ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                )}
                <span>Điểm ≥ 4,00/5,00</span>
              </div>
              <p className="mt-1 text-[11px] opacity-85">
                Hiện đạt: <strong>{metrics.weightedScore.toFixed(2)}</strong>
              </p>
            </div>

            <div
              className={`rounded-2xl border p-3 ${
                metrics.noBelowThree
                  ? 'border-emerald-200 bg-white text-emerald-900'
                  : 'border-rose-300 bg-rose-50 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                {metrics.noBelowThree ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                )}
                <span>Không mục nào &lt; 3,0</span>
              </div>
              <p className="mt-1 text-[11px] opacity-85">
                {metrics.noBelowThree
                  ? `Điểm thấp nhất: ${metrics.minScore}/5`
                  : `Đang dưới 3: ${metrics.belowThreeCodes.join(', ')}`}
              </p>
            </div>

            <div
              className={`rounded-2xl border p-3 ${
                metrics.accuracyPassed
                  ? 'border-emerald-200 bg-white text-emerald-900'
                  : 'border-rose-400 bg-rose-100 text-rose-950 ring-2 ring-rose-300'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                {metrics.accuracyPassed ? (
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-rose-700" />
                )}
                <span>Tư liệu chuẩn 5,0/5,0</span>
              </div>
              <p className="mt-1 text-[11px] opacity-90">
                {metrics.accuracyPassed
                  ? 'Đạt tuyệt đối 5,0/5,0 (Mục 2.1)'
                  : `CẢNH BÁO ĐỎ: Mục 2.1 mới ${metrics.accuracyScore}/5 — chưa đủ điều kiện Tiêu biểu!`}
              </p>
            </div>
          </div>
        </div>

        {notice && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900">
            ✓ {notice}
          </div>
        )}
      </section>

      {/* CHẾ ĐỘ XEM & IN BIÊN BẢN A4 */}
      {showPrintView ? (
        <section className="max-w-4xl mx-auto rounded-3xl border-2 border-slate-300 bg-white p-6 sm:p-10 shadow-xl space-y-5 font-serif text-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 pb-4 print:hidden">
            <p className="text-xs font-sans font-bold text-slate-600">
              Bản xem trước Biên bản tự đánh giá chuẩn A4 (nhấn nút bên phải để In hoặc Lưu PDF)
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#751D2C] px-4 py-2 text-xs font-sans font-bold text-amber-200 cursor-pointer"
            >
              <Printer className="h-4 w-4" /> In / Xuất PDF A4
            </button>
          </div>

          <div className="flex flex-col sm:flex-row justify-between text-xs font-bold uppercase gap-3 border-b border-slate-200 pb-4">
            <div>
              <p>ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT — TP. HỒ CHÍ MINH</p>
              <p className="text-rose-900 underline">{unit.toUpperCase()}</p>
            </div>
            <div className="sm:text-right">
              <p>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
              <p className="font-normal italic normal-case">
                TP. Hồ Chí Minh, ngày {new Date().getDate()} tháng {new Date().getMonth() + 1} năm {new Date().getFullYear()}
              </p>
            </div>
          </div>

          <div className="text-center space-y-1">
            <h2 className="text-lg sm:text-xl font-black uppercase text-rose-950">
              BIÊN BẢN TỰ ĐÁNH GIÁ CHẤT LƯỢNG KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH
            </h2>
            <p className="text-xs italic text-slate-600">
              (Áp dụng Kế hoạch 157/KH-UBND ngày 24/4/2026 &amp; Dự thảo Bộ tiêu chí 5 nhóm – 20 nội dung – 52 tiêu chí Sở VH&amp;TT TP.HCM)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans rounded-2xl border border-slate-200 bg-[#FAF8F3] p-4">
            <div>Đơn vị đánh giá: <strong>{unit}</strong></div>
            <div>Người phụ trách: <strong>{evaluatorName}</strong></div>
            <div>Chức vụ: <strong>{evaluatorRole}</strong></div>
            <div>
              Kết quả xếp loại:{' '}
              <strong className={metrics.passedExemplary ? 'text-emerald-700' : 'text-rose-800'}>
                {metrics.weightedScore.toFixed(2)}/5,00 — {metrics.rankLabel}
              </strong>
            </div>
          </div>

          <table className="w-full text-xs font-sans border-collapse border border-slate-300">
            <thead>
              <tr className="bg-rose-50 text-rose-950">
                <th className="border border-slate-300 px-3 py-2 text-left">Nhóm tiêu chí</th>
                <th className="border border-slate-300 px-2 py-2 text-center w-20">Trọng số</th>
                <th className="border border-slate-300 px-2 py-2 text-center w-24">Điểm TB</th>
                <th className="border border-slate-300 px-2 py-2 text-center w-28">Điểm quy đổi</th>
              </tr>
            </thead>
            <tbody>
              {HCM_52_CRITERIA_GROUPS.map((g) => {
                const avg = metrics.groupAverages[g.id] || 0;
                return (
                  <tr key={g.id}>
                    <td className="border border-slate-300 px-3 py-2 font-semibold">{g.title}</td>
                    <td className="border border-slate-300 px-2 py-2 text-center">{g.weightPercent}%</td>
                    <td className="border border-slate-300 px-2 py-2 text-center font-bold">{avg.toFixed(2)} / 5</td>
                    <td className="border border-slate-300 px-2 py-2 text-center font-black text-rose-900">
                      {(avg * (g.weightPercent / 100)).toFixed(2)}
                    </td>
                  </tr>
                );
              })}
              <tr className="bg-amber-50 font-black">
                <td className="border border-slate-300 px-3 py-2" colSpan={3}>
                  TỔNG ĐIỂM TRỌNG SỐ (Kiểm soát Mục 2.1 Tư liệu chính xác: {metrics.accuracyScore}/5,0)
                </td>
                <td className="border border-slate-300 px-2 py-2 text-center text-base text-[#751D2C]">
                  {metrics.weightedScore.toFixed(2)} / 5,00
                </td>
              </tr>
            </tbody>
          </table>

          {evidenceImages.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-sans font-bold uppercase text-slate-700">Hình ảnh minh chứng kèm theo:</p>
              <div className="grid grid-cols-3 gap-2">
                {evidenceImages.map((src, i) => (
                  <img key={i} src={src} alt={`Minh chứng ${i + 1}`} className="h-32 w-full object-cover rounded-xl border border-slate-200" />
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 text-center text-xs pt-6">
            <div className="space-y-14">
              <p className="font-bold uppercase">XÁC NHẬN CỦA ĐẢNG ỦY / ĐOÀN THẨM ĐỊNH</p>
              <p className="italic text-slate-400">(Ký, đóng dấu và ghi rõ họ tên)</p>
            </div>
            <div className="space-y-14">
              <p className="font-bold uppercase">ĐẠI DIỆN ĐƠN VỊ TỰ ĐÁNH GIÁ</p>
              <p className="font-bold">{evaluatorName}</p>
            </div>
          </div>
        </section>
      ) : (
        /* CHẾ ĐỘ CHẤM ĐIỂM 5 NHÓM – 20 NỘI DUNG */
        <div className="space-y-4">
          {HCM_52_CRITERIA_GROUPS.map((group) => (
            <section
              key={group.id}
              className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-[#751D2C] px-2.5 py-1 text-xs font-black text-amber-200">
                    Trọng số {group.weightPercent}%
                  </span>
                  <h4 className="font-serif text-base font-extrabold text-slate-900">{group.title}</h4>
                </div>
                <span className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-black text-amber-950">
                  Trung bình nhóm: {(metrics.groupAverages[group.id] || 0).toFixed(2)} / 5,0
                </span>
              </div>

              <div className="space-y-3">
                {group.contents.map((content) => {
                  const val = scores[content.id] || 0;
                  const isHardFail = (content.mustBeFive && val < 5) || val < 3;
                  return (
                    <div
                      key={content.id}
                      className={`rounded-2xl border p-3.5 sm:p-4 space-y-2.5 transition-all ${
                        isHardFail
                          ? 'border-rose-300 bg-rose-50/60'
                          : content.mustBeFive
                            ? 'border-emerald-300 bg-emerald-50/30'
                            : 'border-slate-200 bg-[#FAF9F6]'
                      }`}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10.5px] font-black text-white">
                              Nội dung {content.code}
                            </span>
                            {content.mustBeFive && (
                              <span className="rounded-md bg-rose-700 px-2 py-0.5 text-[10px] font-black text-amber-200">
                                BẮT BUỘC 5,0/5,0
                              </span>
                            )}
                            <h5 className="text-xs sm:text-sm font-bold text-slate-900">{content.title}</h5>
                          </div>
                          <ul className="space-y-1 pl-1">
                            {content.indicators.map((ind, idx) => (
                              <li key={idx} className="text-[11.5px] text-slate-600 flex items-start gap-1.5">
                                <span className="text-[#751D2C] font-bold">•</span>
                                <span>{ind}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Bộ chọn điểm 1..5 */}
                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setScores((prev) => ({ ...prev, [content.id]: n }))}
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black border transition-all cursor-pointer ${
                                val === n
                                  ? `${SCORE_LABELS[n].color} border-transparent shadow-xs scale-105`
                                  : 'bg-white border-slate-300 text-slate-700 hover:border-amber-400'
                              }`}
                            >
                              {n}đ
                            </button>
                          ))}
                        </div>
                      </div>

                      <input
                        type="text"
                        value={evidenceNotes[content.id] || ''}
                        onChange={(e) =>
                          setEvidenceNotes((prev) => ({ ...prev, [content.id]: e.target.value }))
                        }
                        placeholder="Ghi chú minh chứng thực tế của đơn vị (VD: Số lượt quét QR, tên mô hình, ngày sinh hoạt chi bộ...)"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* ĐÍNH KÈM ẢNH MINH CHỨNG & BẢNG TỔNG HỢP ĐƠN VỊ ĐÃ CHẤM */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <section className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <ImageIcon className="h-4 w-4 text-[#751D2C]" />
                  Ảnh minh chứng không gian tại đơn vị ({evidenceImages.length}/6)
                </h4>
                <label className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 px-3 py-1.5 text-xs font-bold text-[#751D2C] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploading ? 'Đang tải...' : 'Tải ảnh minh chứng'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleUploadEvidence} />
                </label>
              </div>
              {evidenceImages.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Đính kèm tối đa 6 ảnh chụp thực tế góc trưng bày, tủ sách, mã QR hoặc buổi sinh hoạt chuyên đề để in kèm Biên bản A4.
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {evidenceImages.map((img, i) => (
                    <div key={i} className="relative group rounded-xl overflow-hidden border border-slate-200 h-24">
                      <img src={img} alt={`Minh chứng ${i + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setEvidenceImages((prev) => prev.filter((_, idx) => idx !== i))}
                        className="absolute top-1 right-1 rounded-full bg-black/70 text-white px-1.5 py-0.5 text-[10px] font-bold cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-5 space-y-3">
              <h4 className="font-serif text-sm font-black text-slate-900 flex items-center gap-1.5">
                <ClipboardCheck className="h-4 w-4 text-[#751D2C]" />
                Các đơn vị đã gửi tự chấm ({savedList.length})
              </h4>
              {savedList.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Chưa có đơn vị nào lưu biên bản trên hệ thống. Hãy chọn đơn vị phía trên và bấm <strong>“Lưu kết quả thẩm định”</strong>.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {savedList.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setUnit(item.unit)}
                      className="w-full text-left rounded-xl border border-slate-200 hover:border-amber-400 bg-[#FAF9F6] px-3 py-2 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{item.unit}</p>
                        <p className="text-[10.5px] text-slate-500 truncate">{item.rankLabel}</p>
                      </div>
                      <span
                        className={`rounded-lg px-2 py-0.5 text-xs font-black shrink-0 ${
                          item.passedExemplary ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {item.weightedScore.toFixed(2)}/5
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
};

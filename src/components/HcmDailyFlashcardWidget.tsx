import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  RotateCw,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { hcmVoiceService } from '../services/hcmVoiceService';

interface DailyFlashcardItem {
  id: string;
  tag: string;
  title: string;
  imageUrl: string;
  year: string;
  quote: string;
  source: string;
  takeaway: string;
  quizQuestion: string;
  quizOptions: string[];
  correctIndex: number;
  quizExplanation: string;
}

const DAILY_FLASHCARDS_6: DailyFlashcardItem[] = [
  {
    id: 'fc-1',
    tag: 'Phong cách gần dân',
    title: 'Đêm Giao thừa Tết Nhâm Dần 1962 thăm gia đình nghèo',
    imageUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
    year: '1962 · Hà Nội',
    quote: '“Nếu không đến thăm những gia đình khó khăn nhất thì Bác còn thăm ai?”',
    source: 'Tư liệu Khu Di tích Phủ Chủ tịch',
    takeaway: 'Cán bộ cơ sở phải ưu tiên chăm lo những hộ khó khăn, yếu thế nhất trước tiên.',
    quizQuestion: 'Bài học hành động cốt lõi từ câu chuyện Bác thăm nhà chị Nguyễn Thị Tín đêm Giao thừa 1962 là gì?',
    quizOptions: [
      'Chỉ đi thăm chúc Tết vào dịp lễ lớn tại hội trường',
      'Sâu sát cơ sở, trực tiếp lắng nghe và chăm lo thiết thực cho người yếu thế',
      'Giao toàn bộ công tác an sinh cho báo cáo giấy cuối năm',
    ],
    correctIndex: 1,
    quizExplanation: 'Chính xác! Phong cách Hồ Chí Minh là gần dân, trọng dân, chăm lo từ những việc cụ thể cho người khó khăn nhất.',
  },
  {
    id: 'fc-2',
    tag: 'Cần · Kiệm · Liêm · Chính',
    title: 'Ngôi Nhà sàn gỗ mộc mạc trong vườn Phủ Chủ tịch',
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
    year: '1958 – 1969 · Hà Nội',
    quote: '“Muốn cho dân tin, dân phục, dân yêu thì cán bộ phải làm kiểu mẫu trong việc cần, kiệm, liêm, chính.”',
    source: 'Hồ Chí Minh Toàn tập',
    takeaway: 'Thực hành tiết kiệm điện, nước, thời gian, văn phòng phẩm và sống giản dị mỗi ngày.',
    quizQuestion: 'Theo Quy định 144-QĐ/TW, chuẩn mực “Cần, kiệm, liêm, chính, chí công vô tư” thuộc Điều mấy?',
    quizOptions: ['Điều 1', 'Điều 3', 'Điều 5'],
    correctIndex: 1,
    quizExplanation: 'Chuẩn xác! Điều 3 Quy định 144-QĐ/TW quy định về Cần, kiệm, liêm, chính, chí công vô tư.',
  },
  {
    id: 'fc-3',
    tag: 'Trồng người & Thiếu nhi',
    title: 'Bác Hồ với thiếu nhi quàng khăn đỏ',
    imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
    year: '1961 · Phủ Chủ tịch',
    quote: '“Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.”',
    source: 'Thư gửi thiếu niên, nhi đồng (15/5/1961)',
    takeaway: 'Mỗi gia đình, trường học, khu phố cùng bồi dưỡng thế hệ trẻ theo 5 Điều Bác Hồ dạy.',
    quizQuestion: 'Nhân dịp nào Bác Hồ gửi thư căn dặn 5 Điều Bác Hồ dạy thiếu niên, nhi đồng?',
    quizOptions: [
      'Kỷ niệm 20 năm thành lập Đội Thiếu niên Tiền phong (15/5/1961)',
      'Ngày Quốc tế Thiếu nhi năm 1945',
      'Ngày Khai giảng năm học 1969',
    ],
    correctIndex: 0,
    quizExplanation: 'Chính xác! Ngày 15/5/1961, nhân kỷ niệm 20 năm thành lập Đội, Bác đã gửi 5 điều dạy bất hủ.',
  },
  {
    id: 'fc-4',
    tag: 'Chiến khu Việt Bắc',
    title: 'Phương pháp làm việc khoa học, nói đi đôi với làm',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    year: '1947 – 1954 · ATK Việt Bắc',
    quote: '“Nói ít, nhưng làm nhiều. Chủ yếu là hành động.”',
    source: 'Tư tưởng & Phương pháp Hồ Chí Minh (Chỉ thị 07-CT/TW)',
    takeaway: 'Mỗi phần việc ở khu phố và công sở phải bảo đảm 6 Rõ: rõ người, rõ việc, rõ hạn, rõ kết quả.',
    quizQuestion: 'Điểm mới nổi bật của Chỉ thị 07-CT/TW (13/7/2026) nhấn mạnh bổ sung yếu tố nào bên cạnh tư tưởng, đạo đức, phong cách?',
    quizOptions: ['Phương pháp Hồ Chí Minh', 'Nghi lễ khánh tiết', 'Hồ sơ giấy truyền thống'],
    correctIndex: 0,
    quizExplanation: 'Đúng rồi! Chỉ thị 07-CT/TW nhấn mạnh học tập và làm theo tư tưởng, đạo đức, PHƯƠNG PHÁP và phong cách Hồ Chí Minh.',
  },
  {
    id: 'fc-5',
    tag: 'Bảo vật Quốc gia',
    title: 'Bản Di chúc thiêng liêng (1965 – 1969)',
    imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
    year: '1965 – 1969 · Nhà sàn Phủ Chủ tịch',
    quote: '“Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình.”',
    source: 'Di chúc Chủ tịch Hồ Chí Minh',
    takeaway: 'Giữ gìn đoàn kết nội bộ chi bộ và tình làng nghĩa xóm là sức mạnh lớn nhất.',
    quizQuestion: 'Điều đầu tiên Bác Hồ căn dặn trước hết trong Bản Di chúc là về vấn đề gì?',
    quizOptions: ['Về việc riêng', 'Về Đảng (đoàn kết, tự phê bình và phê bình, đạo đức cách mạng)', 'Về ngoại giao'],
    correctIndex: 1,
    quizExplanation: 'Chính xác! Mở đầu Bản Di chúc, Bác nói "Trước hết nói về Đảng".',
  },
  {
    id: 'fc-6',
    tag: 'Khởi đầu hành trình cứu nước',
    title: 'Bến cảng Nhà Rồng — Ngày 05/6/1911',
    imageUrl: '/assets/hcm-space/nha-rong.jpg',
    year: '05/6/1911 · Sài Gòn',
    quote: '“Tự do cho đồng bào tôi, độc lập cho Tổ quốc tôi, đấy là tất cả những điều tôi muốn.”',
    source: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP.HCM',
    takeaway: 'Nuôi dưỡng khát vọng cống hiến, tinh thần tự học và bản lĩnh hội nhập cho tuổi trẻ.',
    quizQuestion: 'Người thanh niên Nguyễn Tất Thành đã lên con tàu nào rời Bến Nhà Rồng ngày 05/6/1911?',
    quizOptions: ['Amiral Latouche-Tréville', 'Sài Gòn Express', 'Indochine'],
    correctIndex: 0,
    quizExplanation: 'Chính xác! Ngày 05/6/1911, Người lên tàu Amiral Latouche-Tréville với tên gọi Văn Ba.',
  },
];

export const HcmDailyFlashcardWidget: React.FC<{
  onOpenPhotoArchive?: () => void;
  onOpenContest?: () => void;
}> = ({ onOpenPhotoArchive, onOpenContest }) => {
  const [index, setIndex] = useState(() => new Date().getDate() % DAILY_FLASHCARDS_6.length);
  const [flipped, setFlipped] = useState(false);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [speaking, setSpeaking] = useState(false);

  const card = DAILY_FLASHCARDS_6[index];

  useEffect(() => {
    return () => {
      hcmVoiceService.stop();
    };
  }, []);

  const switchCard = (nextIdx: number) => {
    hcmVoiceService.stop();
    setSpeaking(false);
    setFlipped(false);
    setSelectedAns(null);
    setIndex((nextIdx + DAILY_FLASHCARDS_6.length) % DAILY_FLASHCARDS_6.length);
  };

  const toggleAudio = () => {
    if (speaking) {
      hcmVoiceService.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    const text = `${card.title}. ${card.quote}. ${card.source}. Bài học vận dụng hôm nay: ${card.takeaway}`;
    hcmVoiceService.speak(
      text,
      () => setSpeaking(false),
      () => setSpeaking(false)
    );
  };

  return (
    <section
      aria-labelledby="daily-flashcard-title"
      className="hcm-home-shell my-8"
    >
      <div className="rounded-3xl border-2 border-[#E5D3B2] bg-gradient-to-br from-[#FFFDF9] via-white to-amber-50/50 p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#751D2C] px-3 py-0.5 text-[10.5px] font-black text-amber-200">
                <Clock className="h-3.5 w-3.5" /> HỌC BÁC 3 PHÚT MỖI NGÀY · FLASHCARD SỐ
              </span>
              <span className="text-xs font-bold text-amber-900">
                Thẻ {index + 1} / {DAILY_FLASHCARDS_6.length} · {card.tag}
              </span>
            </div>
            <h2 id="daily-flashcard-title" className="font-serif text-xl sm:text-2xl font-black text-[#5B1522]">
              1 Bức Ảnh · 1 Lời Bác Dạy · 1 Câu Hỏi Nhanh 30 Giây
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => switchCard(index - 1)}
              aria-label="Thẻ trước"
              className="rounded-xl border border-[#E5D3B2] bg-white hover:bg-amber-50 p-2 text-[#751D2C] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => switchCard(index + 1)}
              aria-label="Thẻ tiếp theo"
              className="rounded-xl border border-[#E5D3B2] bg-white hover:bg-amber-50 p-2 text-[#751D2C] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Cột trái: Thẻ Ảnh + Lời dạy (Có lật mặt) */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E5D3B2] bg-white overflow-hidden shadow-2xs flex flex-col justify-between">
            <div className="relative h-52 sm:h-56 bg-slate-100 overflow-hidden">
              <img
                src={card.imageUrl}
                alt={card.title}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute top-3 left-3 rounded-lg bg-[#751D2C]/90 px-2.5 py-1 text-[10.5px] font-black text-amber-200">
                {card.year}
              </span>
              <button
                type="button"
                onClick={toggleAudio}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-black/75 hover:bg-black px-3 py-1.5 text-xs font-bold text-amber-200 cursor-pointer backdrop-blur-xs"
              >
                {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{speaking ? 'Dừng nghe' : 'Nghe nhanh 30s'}</span>
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
              {!flipped ? (
                <div className="space-y-2.5">
                  <h3 className="font-serif text-base sm:text-lg font-black text-slate-900 leading-snug">
                    {card.title}
                  </h3>
                  <blockquote className="rounded-xl border-l-4 border-[#751D2C] bg-[#FAF7F0] px-3.5 py-2.5 text-xs sm:text-sm italic font-serif text-[#5B1522] leading-relaxed">
                    {card.quote}
                  </blockquote>
                  <p className="text-[11px] font-semibold text-slate-500">Nguồn: {card.source}</p>
                </div>
              ) : (
                <div className="space-y-2.5 rounded-2xl bg-amber-50/70 border border-amber-200 p-4">
                  <p className="text-[11px] font-black uppercase text-amber-900 flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" /> Gợi ý thực hành hôm nay
                  </p>
                  <p className="text-sm font-semibold text-slate-800 leading-relaxed">{card.takeaway}</p>
                  <p className="text-xs text-slate-600">
                    Bấm “Lật lại mặt trước” để xem lại trích dẫn gốc hoặc trả lời câu hỏi nhanh ở bên cạnh.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 px-3 py-1.5 text-xs font-bold text-[#751D2C] cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>{flipped ? 'Lật lại mặt trước' : 'Lật xem bài học vận dụng'}</span>
                </button>
                {onOpenPhotoArchive && (
                  <button
                    type="button"
                    onClick={onOpenPhotoArchive}
                    className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
                  >
                    Xem kho 145 ảnh →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Cột phải: Câu hỏi tương tác nhanh 30 giây */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E5D3B2] bg-[#FFFDF9] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-black text-amber-950">
                <HelpCircle className="h-3.5 w-3.5" /> Thử thách nhanh 30 giây
              </div>
              <h4 className="font-serif text-base font-bold text-slate-900 leading-snug">
                {card.quizQuestion}
              </h4>

              <div className="space-y-2">
                {card.quizOptions.map((opt, idx) => {
                  const chosen = selectedAns === idx;
                  const isCorrect = idx === card.correctIndex;
                  let cls = 'border-slate-200 bg-white hover:border-amber-400 text-slate-800';
                  if (selectedAns !== null) {
                    if (isCorrect) cls = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-bold';
                    else if (chosen) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedAns(idx)}
                      className={`w-full text-left rounded-xl border p-3 text-xs leading-relaxed flex items-start gap-2.5 transition-all cursor-pointer ${cls}`}
                    >
                      <span className="h-5 w-5 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-[10.5px] font-black shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {selectedAns !== null && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {selectedAns !== null && chosen && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedAns !== null && (
                <div
                  className={`rounded-xl border p-3 text-xs leading-relaxed ${
                    selectedAns === card.correctIndex
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-amber-200 bg-amber-50 text-amber-950'
                  }`}
                >
                  {card.quizExplanation}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E5D3B2]/60">
              <button
                type="button"
                onClick={() => switchCard(index + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-4 py-2 text-xs font-bold text-amber-200 cursor-pointer shadow-xs"
              >
                <span>Thẻ học tiếp theo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              {onOpenContest && (
                <button
                  type="button"
                  onClick={onOpenContest}
                  className="text-xs font-bold text-[#751D2C] hover:underline cursor-pointer"
                >
                  Vào Hội thi trực tuyến (50 câu) →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

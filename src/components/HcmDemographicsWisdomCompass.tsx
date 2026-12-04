import React, { useState } from 'react';
import {
  Users,
  Award,
  Sparkles,
  Volume2,
  VolumeX,
  Share2,
  BookOpen,
  ChevronRight,
  Heart,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Flame,
  Stethoscope,
} from 'lucide-react';
import { hcmVoiceService } from '../services/hcmVoiceService';

export interface DemographicWisdomItem {
  id: string;
  groupName: string;
  iconName: string;
  themeTitle: string;
  icon: string;
  primaryQuote: string;
  citation: string;
  actionGuideForTdm: string;
  recommendedValue: string;
}

export const DEMOGRAPHICS_WISDOM: DemographicWisdomItem[] = [
  {
    id: 'cadre',
    groupName: 'Cán bộ & Đảng viên',
    iconName: 'ShieldCheck',
    themeTitle: 'Người đầy tớ trung thành của Nhân dân',
    icon: '🏛️',
    primaryQuote: 'Cán bộ là người đầy tớ của nhân dân, chứ không phải là "quan cách mạng" để đè đầu cưỡi cổ nhân dân. Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.',
    citation: 'Bài nói chuyện tại Đại hội Thanh niên tích cực (1956) & Thư gửi UBND các kỳ (1945)',
    actionGuideForTdm: 'Thực hiện nghiêm túc 5 chuẩn mực Quy định 144-QĐ/TW: Gương mẫu, tận tụy, nói đi đôi với làm; đẩy mạnh ứng dụng chuyển đổi số giải quyết thủ tục hành chính nhanh chóng cho nhân dân.',
    recommendedValue: 'Cần, Kiệm, Liêm, Chính, Chí công vô tư',
  },
  {
    id: 'youth',
    groupName: 'Thanh niên & Tuổi trẻ',
    iconName: 'Flame',
    themeTitle: 'Lực lượng rường cột của nước nhà',
    icon: '🔥',
    primaryQuote: 'Thanh niên là người chủ tương lai của nước nhà... Đâu cần thanh niên có, việc gì khó có thanh niên làm. Một năm khởi đầu từ mùa xuân, một đời khởi đầu từ tuổi trẻ.',
    citation: 'Thư gửi thanh niên và nhi đồng toàn quốc (1946) & Bài nói tại Đại hội thanh niên (1961)',
    actionGuideForTdm: 'Tuổi trẻ Thủ Dầu Một xung kích đi đầu trong phong trào số hóa di tích lịch sử, bảo vệ môi trường, văn minh đô thị và hỗ trợ người cao tuổi sử dụng dịch vụ công trực tuyến.',
    recommendedValue: 'Tiên phong, Bản lĩnh, Sáng tạo, Cống hiến',
  },
  {
    id: 'children',
    groupName: 'Thiếu niên & Nhi đồng',
    iconName: 'Heart',
    themeTitle: 'Mầm non tương lai của Tổ quốc',
    icon: '🌱',
    primaryQuote: 'Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.',
    citation: 'Thư gửi học sinh nhân ngày khai trường đầu tiên của nước Việt Nam Dân chủ Cộng hòa (9/1945)',
    actionGuideForTdm: 'Thực hiện xuất sắc 5 điều Bác Hồ dạy: Chăm ngoan, hiếu thảo với cha mẹ, giữ gìn vệ sinh trường lớp, yêu lao động và tích cực tham gia phong trào "Kế hoạch nhỏ".',
    recommendedValue: 'Yêu Tổ quốc, Yêu đồng bào, Khiêm tốn, Thật thà, Dũng cảm',
  },
  {
    id: 'teachers',
    groupName: 'Thầy cô & Giáo dục',
    iconName: 'GraduationCap',
    themeTitle: 'Sứ mệnh trồng người cao quý',
    icon: '📚',
    primaryQuote: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người... Thầy giáo, cô giáo là người kiến thiết tâm hồn cho thế hệ tương lai.',
    citation: 'Bài nói chuyện tại lớp học chính trị giáo viên cấp II, cấp III toàn miền Bắc (13/9/1958)',
    actionGuideForTdm: 'Đổi mới phương pháp dạy học, lồng ghép hiệu quả việc giáo dục lịch sử địa phương, truyền thống Đất Thủ và tấm gương đạo đức Bác Hồ vào từng tiết học sinh động.',
    recommendedValue: 'Mẫu mực, Tâm huyết, Sáng tạo, Khai phóng',
  },
  {
    id: 'armed_forces',
    groupName: 'Lực lượng vũ trang',
    iconName: 'ShieldCheck',
    themeTitle: 'Bộ đội Cụ Hồ & Công an vì nước quên thân',
    icon: '⭐',
    primaryQuote: 'Quân đội ta trung với Đảng, hiếu với dân, sẵn sàng chiến đấu hy sinh vì độc lập tự do của Tổ quốc, vì chủ nghĩa xã hội. Nhiệm vụ nào cũng hoàn thành, khó khăn nào cũng vượt qua, kẻ thù nào cũng đánh thắng.',
    citation: 'Diễn văn kỷ niệm 20 năm ngày thành lập Quân đội nhân dân Việt Nam (22/12/1964)',
    actionGuideForTdm: 'Lực lượng Quân sự và Công an Phường giữ vững an ninh trật tự, kỷ cương địa bàn; gắn bó máu thịt với nhân dân, là điểm tựa tin cậy trong phòng chống thiên tai và cứu hộ cứu nạn.',
    recommendedValue: 'Tuyệt đối trung thành, Kỷ luật thép, Sẵn sàng hy sinh',
  },
  {
    id: 'women',
    groupName: 'Phụ nữ & Gia đình',
    iconName: 'Heart',
    themeTitle: 'Anh hùng, Bất khuất, Trung hậu, Đảm đang',
    icon: '🌺',
    primaryQuote: 'Non sông gấm vóc Việt Nam do phụ nữ ta, trẻ cũng như già, ra sức dệt thêu mà thêm tốt đẹp, rực rỡ... Phụ nữ phải nâng cao tinh thần làm chủ, cố gắng học tập và phấn đấu.',
    citation: 'Bài phát biểu nhân dịp kỷ niệm ngày thành lập Hội Liên hiệp Phụ nữ Việt Nam (1960)',
    actionGuideForTdm: 'Hội Phụ nữ Phường đẩy mạnh phong trào "Xây dựng gia đình 5 không 3 sạch", phụ nữ khởi nghiệp đổi mới sáng tạo, chăm lo gia đình chính sách và phụ nữ, trẻ em có hoàn cảnh khó khăn.',
    recommendedValue: 'Tự tin, Tự trọng, Trung hậu, Đảm đang',
  },
  {
    id: 'workers',
    groupName: 'Công nhân & Người lao động',
    iconName: 'Briefcase',
    themeTitle: 'Giai cấp tiên phong của cách mạng',
    icon: '⚙️',
    primaryQuote: 'Thi đua là yêu nước, yêu nước thì phải thi đua. Và những người thi đua là những người yêu nước nhất... Công nhân phải lao động với tinh thần làm chủ tập thể.',
    citation: 'Lời kêu gọi thi đua ái quốc (11/6/1948) & Đại hội Chiến sĩ thi đua toàn quốc (1952)',
    actionGuideForTdm: 'Công nhân các cơ sở sản xuất, làng nghề truyền thống gốm sứ, sơn mài Tương Bình Hiệp nâng cao tay nghề, phát huy sáng kiến cải tiến kỹ thuật, tăng năng suất và giữ gìn thương hiệu quê hương.',
    recommendedValue: 'Kỷ luật, Sáng tạo, Chuyên nghiệp, Tự cường',
  },
  {
    id: 'doctors',
    groupName: 'Thầy thuốc & Y bác sĩ',
    iconName: 'Stethoscope',
    themeTitle: 'Lương y phải như từ mẫu',
    icon: '🩺',
    primaryQuote: 'Lương y phải như từ mẫu... Người bệnh phó thác tính mệnh của họ nơi các cô, các chú. Chính phủ phó thác cho các cô các chú việc chữa bệnh tật và giữ sức khỏe cho đồng bào.',
    citation: 'Thư gửi Hội nghị cán bộ y tế toàn quốc (27/02/1955)',
    actionGuideForTdm: 'Trạm Y tế Phường và các y bác sĩ địa phương nâng cao y đức, tận tình chăm sóc sức khỏe ban đầu cho người dân, đẩy mạnh y tế cơ sở và phòng ngừa dịch bệnh chủ động.',
    recommendedValue: 'Y đức trong sáng, Chuyên môn vững vàng, Tận tụy vì người bệnh',
  },
];

export const HcmDemographicsWisdomCompass: React.FC<{
  onOpenQuoteCard?: (text: string, source: string) => void;
}> = ({ onOpenQuoteCard }) => {
  const [selectedId, setSelectedId] = useState<string>('cadre');
  const [isPlaying, setIsPlaying] = useState(false);

  const activeItem = DEMOGRAPHICS_WISDOM.find((d) => d.id === selectedId) || DEMOGRAPHICS_WISDOM[0];

  const handleToggleVoice = () => {
    if (isPlaying) {
      hcmVoiceService.stop();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    const speechText = `Bác Hồ dạy ${activeItem.groupName}: ${activeItem.primaryQuote}. Nguồn: ${activeItem.citation}.`;
    hcmVoiceService.speak(
      speechText,
      () => setIsPlaying(false),
      () => setIsPlaying(false)
    );
  };

  return (
    <section
      className="rounded-3xl border border-amber-200 bg-gradient-to-br from-white via-[#FAF5EA]/40 to-[#FDFBF7] p-5 sm:p-7 shadow-sm space-y-5"
      aria-labelledby="demographics-compass-title"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-amber-200/80">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#751D2C] p-2 flex items-center justify-center text-amber-300 shadow-md shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-amber-100 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                CHỈ DẪN THỰC HÀNH CƠ SỞ
              </span>
              <span className="text-xs font-semibold text-slate-500">8 Giới đồng bào &amp; lực lượng xã hội</span>
            </div>
            <h3 id="demographics-compass-title" className="text-lg sm:text-xl font-black font-serif text-[#751D2C] tracking-tight mt-0.5">
              Lời Bác Dạy Từng Giới Đồng Bào &amp; Hành Động Hôm Nay
            </h3>
          </div>
        </div>

        <span className="text-xs text-slate-500 font-medium hidden md:inline">
          Chọn đối tượng để xem lời dạy và phương hướng rèn luyện
        </span>
      </div>

      {/* Grid of 8 Demographic Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {DEMOGRAPHICS_WISDOM.map((item) => {
          const isSelected = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (isPlaying) {
                  hcmVoiceService.stop();
                  setIsPlaying(false);
                }
                setSelectedId(item.id);
              }}
              className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                isSelected
                  ? 'border-amber-600 bg-[#751D2C] text-white shadow-md ring-2 ring-amber-400/50'
                  : 'border-slate-200 bg-white hover:border-amber-300 text-slate-700 hover:bg-amber-50/50'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className={`text-[11px] font-bold leading-tight ${isSelected ? 'text-amber-200' : 'text-slate-800'}`}>
                {item.groupName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail Card */}
      <div className="rounded-3xl border border-amber-300 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{activeItem.icon}</span>
              <h4 className="text-base sm:text-lg font-black font-serif text-[#751D2C]">
                Lời Bác dạy {activeItem.groupName}
              </h4>
            </div>
            <p className="text-xs font-semibold text-amber-800">
              Chủ đề: {activeItem.themeTitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleVoice}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer ${
                isPlaying
                  ? 'bg-rose-700 text-white'
                  : 'bg-amber-100/80 hover:bg-amber-200 text-amber-950 border border-amber-300'
              }`}
            >
              {isPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Dừng đọc' : 'Nghe lời dạy'}</span>
            </button>

            {onOpenQuoteCard && (
              <button
                type="button"
                onClick={() => onOpenQuoteCard(activeItem.primaryQuote, `${activeItem.citation} — Lời Bác dạy ${activeItem.groupName}`)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition shadow-2xs flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Tạo thiệp</span>
              </button>
            )}
          </div>
        </div>

        {/* Primary Quote Box */}
        <div className="p-4 rounded-2xl bg-[#FAF5EA]/80 border border-amber-200 space-y-2">
          <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#751D2C] block">
            ✦ LỜI DẠY CỐT LÕI
          </span>
          <blockquote className="font-serif italic text-sm sm:text-base text-slate-900 font-semibold leading-relaxed">
            "{activeItem.primaryQuote}"
          </blockquote>
          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
            <span className="italic">Xuất xứ: {activeItem.citation}</span>
            <span className="font-bold text-amber-800">Hồ Chí Minh Toàn tập</span>
          </div>
        </div>

        {/* Action Guideline for Local Application */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200/80 space-y-1">
            <span className="text-[11px] uppercase tracking-wider font-bold text-blue-900 block flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-700" />
              Vận dụng thực tiễn tại Phường Thủ Dầu Một
            </span>
            <p className="text-xs text-slate-700 leading-relaxed text-justify">
              {activeItem.actionGuideForTdm}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-1">
            <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-900 block flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-emerald-700" />
              Chuẩn mực giá trị cốt lõi hướng đến
            </span>
            <p className="text-xs font-bold text-emerald-950 font-serif leading-relaxed">
              {activeItem.recommendedValue}
            </p>
            <p className="text-[10.5px] text-slate-500 leading-snug">
              Gắn chặt với 5 chuẩn mực đạo đức cách mạng theo Quy định 144-QĐ/TW của Bộ Chính trị.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

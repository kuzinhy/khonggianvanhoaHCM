import React, { useMemo, useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  ClipboardList,
  CalendarDays,
  Clock,
  Users,
  MapPin,
  ChevronRight,
  ChevronDown,
  Search,
  Volume2,
  VolumeX,
  Award,
  Phone,
  Mail,
  Building2,
  Sparkles,
  CheckCircle2,
  FileText,
  Layers,
  ArrowLeft,
} from 'lucide-react';
import {
  LEARNING_COURSES_2026,
  SELF_STUDY_TRACKS,
  EXAM_PREP_PACKS_2026,
  LEARNING_SCHEDULE_2026,
  LEARNING_CONTACT,
  LEARNING_LEVEL_INFO,
  LEARNING_FORMAT_INFO,
  AUDIENCE_INFO,
  COURSE_STATUS_INFO,
  type LearningCourse,
  type LearningLevel,
  type AudienceType,
  type CourseStatus,
} from '../data/hcmLifelongLearningData';
import { hcmSfx } from '../services/hcmSoundEffects';

type LearningTab = 'COURSES' | 'SELF_STUDY' | 'EXAM' | 'SCHEDULE';

interface HcmLifelongLearningViewProps {
  onBackToFoyer?: () => void;
}

export const HcmLifelongLearningView: React.FC<HcmLifelongLearningViewProps> = ({ onBackToFoyer }) => {
  const [activeTab, setActiveTab] = useState<LearningTab>('COURSES');
  const [levelFilter, setLevelFilter] = useState<'ALL' | LearningLevel>('ALL');
  const [audienceFilter, setAudienceFilter] = useState<'ALL' | AudienceType>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | CourseStatus>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<LearningCourse | null>(null);
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);
  const [isReading, setIsReading] = useState(false);
  const [expandedTrackId, setExpandedTrackId] = useState<string | null>(null);
  const [expandedExamId, setExpandedExamId] = useState<string | null>(null);

  const filteredCourses = useMemo(() => {
    return LEARNING_COURSES_2026.filter((c) => {
      if (levelFilter !== 'ALL' && c.level !== levelFilter) return false;
      if (audienceFilter !== 'ALL' && !c.audiences.includes(audienceFilter)) return false;
      if (statusFilter !== 'ALL' && c.status !== statusFilter) return false;
      if (searchTerm.trim()) {
        const t = searchTerm.toLowerCase();
        return (
          c.title.toLowerCase().includes(t) ||
          c.subtitle.toLowerCase().includes(t) ||
          c.themes2026.some((th) => th.toLowerCase().includes(t))
        );
      }
      return true;
    });
  }, [levelFilter, audienceFilter, statusFilter, searchTerm]);

  const handleReadCourse = (course: LearningCourse) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      alert('Trình duyệt không hỗ trợ giọng đọc.');
      return;
    }
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }
    const text = `${course.title}. ${course.subtitle}. ${course.description}. Chương trình gồm ${course.weeks} tuần, ${course.totalHours} giờ học. Đối tượng: ${course.audiences.map((a) => AUDIENCE_INFO[a]).join(', ')}. Hình thức: ${LEARNING_FORMAT_INFO[course.format]}. ${course.syllabus.map((m) => m.title).join('. ')}`;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'vi-VN';
    u.rate = 0.92;
    const vi = window.speechSynthesis.getVoices().find((v) => v.lang.includes('vi'));
    if (vi) u.voice = vi;
    u.onend = () => setIsReading(false);
    u.onerror = () => setIsReading(false);
    hcmSfx.playClick(750);
    window.speechSynthesis.speak(u);
    setIsReading(true);
  };

  const TABS: { id: LearningTab; label: string; icon: React.ComponentType<{ className?: string }>; desc: string }[] = [
    { id: 'COURSES', label: 'Khóa học chuyên đề', icon: GraduationCap, desc: `${LEARNING_COURSES_2026.length} khóa học` },
    { id: 'SELF_STUDY', label: 'Lộ trình tự học', icon: BookOpen, desc: `${SELF_STUDY_TRACKS.length} lộ trình` },
    { id: 'EXAM', label: 'Ôn thi & tự kiểm tra', icon: ClipboardList, desc: `${EXAM_PREP_PACKS_2026.length} bộ đề` },
    { id: 'SCHEDULE', label: 'Lịch khai giảng 2026', icon: CalendarDays, desc: `${LEARNING_SCHEDULE_2026.length} sự kiện` },
  ];

  return (
    <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackToFoyer}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 hover:text-rose-900 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Về trang chủ
          </button>
          <div className="flex items-center gap-3">
            <span className="p-3 rounded-2xl bg-gradient-to-br from-rose-700 to-[#881337] text-amber-300 shadow-lg">
              <GraduationCap className="w-7 h-7" />
            </span>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                Học Tập Suốt Đời
              </h1>
              <p className="text-sm text-slate-600 max-w-2xl">
                Khóa học chuyên đề, lộ trình tự học và bộ ôn thi kiến thức Hồ Chí Minh —
                trang bị cho cán bộ, đảng viên, thanh niên và nhân dân Phường Thủ Dầu Một.
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-800 font-bold">
            {LEARNING_COURSES_2026.length} khóa học
          </span>
          <span className="px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-bold">
            Cập nhật 11/2026
          </span>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {TABS.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => { hcmSfx.playClick(600); setActiveTab(t.id); }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border font-bold text-sm whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#881337] to-[#BE123C] text-white border-transparent shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300 hover:bg-rose-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                {t.desc}
              </span>
            </button>
          );
        })}
      </div>

      {/* ============ COURSES ============ */}
      {activeTab === 'COURSES' && (
        <div className="space-y-5">
          {/* Filters */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm khóa học theo tên, chủ đề 2026..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                />
              </div>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as any)}
                className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
              >
                <option value="ALL">Tất cả cấp độ</option>
                <option value="CO_BAN">Cơ bản</option>
                <option value="NANG_CAO">Nâng cao</option>
                <option value="CHUYEN_SAU">Chuyên sâu</option>
              </select>
              <select
                value={audienceFilter}
                onChange={(e) => setAudienceFilter(e.target.value as any)}
                className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
              >
                <option value="ALL">Tất cả đối tượng</option>
                {Object.entries(AUDIENCE_INFO).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
              >
                <option value="ALL">Tất cả trạng thái</option>
                {Object.entries(COURSE_STATUS_INFO).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>
            <p className="text-xs text-slate-500">
              Hiển thị {filteredCourses.length}/{LEARNING_COURSES_2026.length} khóa học
            </p>
          </div>

          {/* Course cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredCourses.map((course) => {
              const isExpanded = expandedCourseId === course.id;
              const levelInfo = LEARNING_LEVEL_INFO[course.level];
              const statusInfo = COURSE_STATUS_INFO[course.status];
              return (
                <article
                  key={course.id}
                  className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${
                    isExpanded ? 'border-rose-400 ring-1 ring-rose-300 lg:col-span-2' : 'border-slate-200 hover:border-rose-200'
                  }`}
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{course.code}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${levelInfo.cls}`}>{levelInfo.label}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusInfo.cls}`}>{statusInfo.label}</span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">{course.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{course.subtitle}</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.weeks} tuần · {course.totalHours} giờ</span>
                          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{course.audiences.map((a) => AUDIENCE_INFO[a]).join(', ')}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{LEARNING_FORMAT_INFO[course.format]}</span>
                          {course.khaiGiang && <span className="flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" />Khai giảng {course.khaiGiang}</span>}
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {course.themes2026.map((t) => (
                            <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => { hcmSfx.playClick(600); setExpandedCourseId(isExpanded ? null : course.id); }}
                        className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold cursor-pointer flex items-center gap-1.5"
                      >
                        {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        {isExpanded ? 'Thu gọn' : 'Xem chương trình học'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReadCourse(course)}
                        className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold cursor-pointer flex items-center gap-1.5"
                      >
                        {isReading ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        {isReading ? 'Dừng đọc' : 'Nghe giới thiệu'}
                      </button>
                      <button
                        type="button"
                        onClick={() => { hcmSfx.playClick(600); setSelectedCourse(course); }}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#881337] to-[#BE123C] text-white text-xs font-bold cursor-pointer shadow-sm"
                      >
                        Đăng ký học
                      </button>
                    </div>
                  </div>

                  {/* Expanded syllabus */}
                  {isExpanded && (
                    <div className="border-t border-slate-200 bg-slate-50/60 p-5 space-y-4 animate-in fade-in">
                      <p className="text-sm text-slate-700 leading-relaxed">{course.description}</p>

                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-rose-800 mb-2 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5" /> Chương trình học ({course.syllabus.length} phần)
                        </h4>
                        <div className="space-y-2">
                          {course.syllabus.map((m, i) => (
                            <div key={i} className="bg-white rounded-xl border border-slate-200 p-3.5">
                              <div className="flex items-start justify-between gap-2">
                                <h5 className="text-sm font-bold text-slate-900">{i + 1}. {m.title}</h5>
                                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full whitespace-nowrap">{m.hours} giờ</span>
                              </div>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{m.summary}</p>
                              {m.keyReadings && m.keyReadings.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {m.keyReadings.map((r) => (
                                    <span key={r} className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">{r}</span>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800 mb-2 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Mục tiêu đạt được
                          </h4>
                          <ul className="space-y-1.5">
                            {course.outcomes.map((o, i) => (
                              <li key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                                <span>{o}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-wider text-blue-800 mb-2 flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5" /> Tài liệu học tập
                          </h4>
                          <ul className="space-y-1.5">
                            {course.materials.map((m, i) => (
                              <li key={i} className="text-xs text-slate-700">
                                <span className="font-bold text-slate-900">{m.label}</span>
                                <span className="text-slate-500"> — {m.note}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                            <span className="font-bold">Chứng nhận: </span>{course.certificate}
                          </div>
                          <div className="mt-2 text-[11px] text-slate-500">
                            Đơn vị tổ chức: {course.unit}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ============ SELF STUDY ============ */}
      {activeTab === 'SELF_STUDY' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-rose-50 to-amber-50 border border-rose-200 rounded-2xl p-5">
            <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-rose-700" />
              Lộ trình tự học suốt đời
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Tự chọn lộ trình phù hợp với trình độ và mục tiêu của bạn. Mỗi lộ trình có lộ trình các giai đoạn, tài liệu gợi ý và sản phẩm đầu ra cụ thể.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {SELF_STUDY_TRACKS.map((track) => {
              const isOpen = expandedTrackId === track.id;
              const levelInfo = LEARNING_LEVEL_INFO[track.level];
              return (
                <article key={track.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${isOpen ? 'border-rose-300 lg:col-span-2' : 'border-slate-200'}`}>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${levelInfo.cls}`}>{levelInfo.label}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{track.audience}</span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-slate-900">{track.title}</h3>
                        <p className="text-sm text-slate-600">{track.goal}</p>
                        <div className="flex gap-4 text-xs text-slate-500 pt-1">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{track.durationWeeks} tuần</span>
                          <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" />{track.totalHours} giờ tự học</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => { hcmSfx.playClick(600); setExpandedTrackId(isOpen ? null : track.id); }}
                        className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        {isOpen ? 'Thu gọn' : 'Xem lộ trình'}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="border-t border-slate-200 bg-slate-50/60 p-5 space-y-3 animate-in fade-in">
                      {track.phases.map((p, i) => (
                        <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-sm font-bold text-slate-900">Giai đoạn {i + 1}: {p.phase}</h4>
                            <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full">{p.weeks}</span>
                          </div>
                          <p className="text-xs text-slate-600 mb-2"><span className="font-bold text-slate-800">Trọng tâm:</span> {p.focus}</p>
                          <div className="flex flex-wrap gap-1 mb-2">
                            {p.readings.map((r) => (
                              <span key={r} className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">{r}</span>
                            ))}
                          </div>
                          <p className="text-xs text-emerald-800 bg-emerald-50 rounded-lg px-3 py-1.5 border border-emerald-200">
                            <span className="font-bold">Sản phẩm:</span> {p.output}
                          </p>
                        </div>
                      ))}
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                        <span className="font-bold">Mẹo học: </span>{track.tip}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ============ EXAM ============ */}
      {activeTab === 'EXAM' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5">
            <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-blue-700" />
              Bộ ôn thi & tự kiểm tra
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Các bộ đề ôn thi, tự kiểm tra kiến thức Hồ Chí Minh và đạo đức cách mạng theo QĐ 144 — cập nhật năm 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {EXAM_PREP_PACKS_2026.map((pack) => {
              const isOpen = expandedExamId === pack.id;
              return (
                <article key={pack.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${isOpen ? 'border-blue-300 lg:col-span-2' : 'border-slate-200'}`}>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 flex-1">
                        <h3 className="font-serif text-lg font-bold text-slate-900">{pack.title}</h3>
                        <p className="text-xs text-slate-500">{pack.audience}</p>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">{pack.format}</span>
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">{pack.duration}</span>
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">{pack.questionCount} câu</span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">{pack.passScore}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => { hcmSfx.playClick(600); setExpandedExamId(isOpen ? null : pack.id); }}
                        className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        {isOpen ? 'Thu gọn' : 'Xem chi tiết'}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="border-t border-slate-200 bg-slate-50/60 p-5 space-y-4 animate-in fade-in">
                      {/* Topics */}
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-blue-800 mb-2">Phân bổ đề thi</h4>
                        <div className="space-y-2">
                          {pack.topics.map((t, i) => (
                            <div key={i} className="bg-white rounded-xl border border-slate-200 p-3">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-bold text-slate-900">{t.name}</span>
                                <span className="text-[10px] font-black text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">{t.weight}%</span>
                              </div>
                              <p className="text-xs text-slate-600">{t.description}</p>
                              <div className="mt-1.5 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${t.weight}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sample questions */}
                      {pack.sampleQuestions.length > 0 && (
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-wider text-amber-800 mb-2">Câu hỏi mẫu ({pack.sampleQuestions.length})</h4>
                          <div className="space-y-2">
                            {pack.sampleQuestions.map((q, i) => (
                              <details key={i} className="bg-white rounded-xl border border-slate-200 p-3 group">
                                <summary className="text-sm font-bold text-slate-900 cursor-pointer list-none flex items-start gap-2">
                                  <span className="text-rose-600 font-black">{i + 1}.</span>
                                  <span className="flex-1">{q.question}</span>
                                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0" />
                                </summary>
                                <div className="mt-3 pl-6 space-y-2">
                                  {q.options.map((opt, oi) => (
                                    <div key={oi} className={`text-xs px-3 py-1.5 rounded-lg ${oi === q.answer ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200' : 'bg-slate-50 text-slate-600'}`}>
                                      {String.fromCharCode(65 + oi)}. {opt}
                                      {oi === q.answer && <CheckCircle2 className="w-3.5 h-3.5 inline ml-1.5" />}
                                    </div>
                                  ))}
                                  <p className="text-xs text-slate-600 bg-amber-50 rounded-lg p-2.5 border border-amber-200">
                                    <span className="font-bold">Giải thích: </span>{q.explanation}
                                  </p>
                                </div>
                              </details>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tips */}
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800 mb-2">Mẹo ôn thi</h4>
                        <ul className="space-y-1">
                          {pack.studyTips.map((tip, i) => (
                            <li key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-700">
                        <span className="font-bold">Lưu ý: </span>{pack.note}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ============ SCHEDULE ============ */}
      {activeTab === 'SCHEDULE' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-rose-700" />
              Lịch khai giảng & diễn học năm 2026–2027
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Toàn bộ khóa học, hội thảo, đợt ôn thi được tổ chức tại phường trong năm học 2026–2027.
            </p>
          </div>

          <div className="space-y-3">
            {LEARNING_SCHEDULE_2026.map((ev) => (
              <div key={ev.id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 sm:w-36 shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-700 to-[#881337] text-white flex flex-col items-center justify-center shadow-md">
                    <span className="text-[9px] font-bold uppercase">{ev.date.split('/')[1]}</span>
                    <span className="text-lg font-black leading-none">{ev.date.split('/')[0]}</span>
                  </div>
                  <div className="text-xs">
                    <div className="font-bold text-slate-900">{ev.date}</div>
                    <div className="text-slate-500">{LEARNING_FORMAT_INFO[ev.format]}</div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900">{ev.title}</h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{ev.venue}</span>
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" />{ev.registered}/{ev.capacity} đăng ký</span>
                    {ev.courseCode && <span className="font-mono">{ev.courseCode}</span>}
                  </div>
                  {ev.note && <p className="text-[11px] text-amber-700 mt-1">{ev.note}</p>}
                </div>
                <div className="shrink-0">
                  {ev.status === 'DA_KHAI_GIANG' && (
                    <span className="px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold">Đã khai giảng</span>
                  )}
                  {ev.status === 'SAP_KHAI_GIANG' && (
                    <span className="px-3 py-1.5 rounded-full bg-amber-500 text-slate-950 text-xs font-bold">Sắp khai giảng</span>
                  )}
                  {ev.status === 'DANG_DIEU_CHINH' && (
                    <span className="px-3 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold">Đang điều chỉnh</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-r from-[#881337] to-[#BE123C] rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-serif text-lg font-bold mb-3 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-amber-300" />
              Liên hệ đăng ký học
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <Building2 className="w-4 h-4 text-amber-300 mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold">{LEARNING_CONTACT.unit}</div>
                  <div className="text-rose-100 text-xs">{LEARNING_CONTACT.address}</div>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-amber-300" /><span>{LEARNING_CONTACT.phone}</span></div>
                <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-amber-300" /><span className="text-xs">{LEARNING_CONTACT.email}</span></div>
                <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-amber-300" /><span className="text-xs">{LEARNING_CONTACT.hours}</span></div>
              </div>
            </div>
            <p className="mt-3 text-xs text-rose-100">{LEARNING_CONTACT.note}</p>
          </div>
        </div>
      )}

      {/* Registration modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedCourse(null)}>
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-serif text-xl font-bold text-slate-900">Đăng ký khóa học</h3>
            <p className="text-sm text-slate-600 mt-1">{selectedCourse.title}</p>
            <div className="mt-4 space-y-3">
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                <span className="font-bold">Đơn vị tổ chức:</span> {selectedCourse.unit}
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-700">Thời lượng</div>
                  <div className="text-slate-900 font-semibold">{selectedCourse.weeks} tuần · {selectedCourse.totalHours} giờ</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-700">Hình thức</div>
                  <div className="text-slate-900 font-semibold">{LEARNING_FORMAT_INFO[selectedCourse.format]}</div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Họ và tên học viên *</label>
                <input type="text" className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm" placeholder="Nguyễn Văn A" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Số điện thoại liên hệ *</label>
                <input type="tel" className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm" placeholder="09xx xxx xxx" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Đối tượng tham gia</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
                  {selectedCourse.audiences.map((a) => (
                    <option key={a} value={a}>{AUDIENCE_INFO[a]}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Ghi chú (tùy chọn)</label>
                <textarea rows={2} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm" placeholder="Yêu cầu đặc biệt, câu hỏi cho ban tổ chức..." />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-5">
              <button type="button" onClick={() => setSelectedCourse(null)} className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-700 cursor-pointer">Hủy</button>
              <button
                type="button"
                onClick={() => {
                  hcmSfx.playSuccess();
                  alert('Đã ghi nhận đăng ký! Ban Tuyên giáo phường sẽ liên hệ xác nhận trong vòng 2 ngày làm việc.');
                  setSelectedCourse(null);
                }}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#881337] to-[#BE123C] text-white text-sm font-bold cursor-pointer shadow-md"
              >
                Gửi đăng ký
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

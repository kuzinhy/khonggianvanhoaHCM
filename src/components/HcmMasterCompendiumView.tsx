import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Archive,
  BookMarked,
  BookOpen,
  Check,
  Copy,
  Landmark,
  MessageSquareText,
  Printer,
  Quote,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  HCM_MASTER_COMPENDIUM_CHAPTERS,
  type CompendiumChapter,
  type CompendiumItem,
} from '../data/hcmMasterEncyclopediaData';
import { HcmEncyclopediaKnowledgeGraph } from './HcmEncyclopediaKnowledgeGraph';
import { HcmFiguresAndPenNamesPanel } from './HcmFiguresAndPenNamesPanel';
import { HcmGisStoryMapPanel } from './HcmGisStoryMapPanel';

export const HcmMasterCompendiumView: React.FC<{
  onBackToFoyer?: () => void;
}> = ({ onBackToFoyer }) => {
  const [selectedChapterId, setSelectedChapterId] = useState<string>(HCM_MASTER_COMPENDIUM_CHAPTERS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const totalDossiers = useMemo(
    () => HCM_MASTER_COMPENDIUM_CHAPTERS.reduce((acc, ch) => acc + ch.items.length, 0),
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const matches: Array<{ chapter: CompendiumChapter; item: CompendiumItem }> = [];
    for (const ch of HCM_MASTER_COMPENDIUM_CHAPTERS) {
      for (const item of ch.items) {
        const hay = `${item.title} ${item.summary} ${item.historicalContext} ${item.originalExcerpt} ${item.thuDauMotLesson} ${item.coreValues.join(' ')}`.toLowerCase();
        if (hay.includes(q)) {
          matches.push({ chapter: ch, item });
        }
      }
    }
    return matches;
  }, [searchQuery]);

  const activeChapter = useMemo(
    () => HCM_MASTER_COMPENDIUM_CHAPTERS.find((c) => c.id === selectedChapterId) || HCM_MASTER_COMPENDIUM_CHAPTERS[0],
    [selectedChapterId]
  );

  const handleToggleSpeech = (item: CompendiumItem) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === item.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const speech = `${item.title}. ${item.summary} Hoàn cảnh lịch sử: ${item.historicalContext}. Phân tích chuyên sâu: ${item.fullAnalysis.join(' ')} Trích dẫn nguyên văn: ${item.originalExcerpt}. Liên hệ vận dụng tại Phường Thủ Dầu Một: ${item.thuDauMotLesson}.`;
    const utter = new SpeechSynthesisUtterance(speech);
    utter.lang = 'vi-VN';
    utter.rate = 0.98;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(item.id);
    window.speechSynthesis.speak(utter);
  };

  const handleCopyExcerpt = async (item: CompendiumItem, format: 'VN' | 'BIBTEX' = 'VN') => {
    const text =
      format === 'BIBTEX'
        ? `@misc{hcm_${item.id.replace(/[^a-z0-9]/gi, '_')},\n  title = {${item.title}},\n  author = {{Chủ tịch Hồ Chí Minh / Ban Biên tập KGVH Hồ Chí Minh Phường Thủ Dầu Một}},\n  note = {${item.citation}},\n  howpublished = {\\url{https://khonggianvanhoa-hcm.vercel.app}}\n}`
        : `${item.title}\n${item.originalExcerpt}\n— Nguồn đối chiếu: ${item.citation}\n(Bách khoa toàn thư số Không gian Văn hóa Hồ Chí Minh — Phường Thủ Dầu Một, TP. Hồ Chí Minh)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(format === 'BIBTEX' ? `${item.id}_bib` : item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id || prev === `${item.id}_bib` ? null : prev)), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const renderItemCard = (item: CompendiumItem, chapterLabel?: string) => {
    const isSpeaking = speakingId === item.id;
    const isCopied = copiedId === item.id;
    return (
      <article
        key={item.id}
        className="rounded-3xl border border-amber-300/80 bg-white overflow-hidden shadow-xs break-inside-avoid"
      >
        {/* Top Photo + Header Band */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-slate-100">
          <div className="md:col-span-4 h-48 md:h-auto bg-slate-900 relative overflow-hidden">
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-rose-950/90 text-amber-200 border border-amber-300/60 text-[10.5px] font-black uppercase shadow">
              {item.code}
            </span>
          </div>

          <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[10.5px] font-bold">
                  {item.badge}
                </span>
                {chapterLabel && (
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10.5px] font-bold">
                    {chapterLabel}
                  </span>
                )}
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-black text-slate-900 leading-snug">{item.title}</h3>
              <p className="text-xs font-semibold text-rose-800">{item.timeAndPlace}</p>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-[11.5px] text-slate-700 flex items-start gap-1.5">
                <Archive className="w-3.5 h-3.5 text-rose-800 shrink-0 mt-0.5" />
                <span>
                  <strong>Thông số tư liệu gốc:</strong> {item.archivalSpecs}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 print:hidden">
              <button
                type="button"
                onClick={() => handleToggleSpeech(item)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                  isSpeaking
                    ? 'bg-rose-900 text-amber-200'
                    : 'bg-amber-50 text-amber-950 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isSpeaking ? 'Dừng đọc' : 'Nghe đọc chuyên sâu'}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopyExcerpt(item, 'VN')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer transition"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{isCopied ? 'Đã chép' : 'Trích dẫn chuẩn VN'}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopyExcerpt(item, 'BIBTEX')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200 text-xs font-bold cursor-pointer transition"
                title="Sao chép định dạng BibTeX phục vụ nghiên cứu khoa học"
              >
                {copiedId === `${item.id}_bib` ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === `${item.id}_bib` ? 'Đã chép BibTeX' : 'BibTeX'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-4">
          <p className="text-sm text-slate-900 font-semibold leading-relaxed">{item.summary}</p>

          {/* Deep Academic Analysis */}
          <div className="space-y-2.5 text-xs sm:text-[13.5px] text-slate-700 leading-relaxed">
            {item.fullAnalysis.map((para, pIdx) => (
              <p key={pIdx}>{para}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 text-xs sm:text-[13px]">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
              <div className="font-black text-slate-700 uppercase text-[11px] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-rose-800" />
                <span>Hoàn cảnh lịch sử ra đời</span>
              </div>
              <p className="text-slate-700 leading-relaxed">{item.historicalContext}</p>
            </div>

            <div className="rounded-2xl bg-rose-50/40 border border-rose-200/80 p-4 space-y-1.5">
              <div className="font-black text-rose-900 uppercase text-[11px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Giá trị tư tưởng &amp; Nội dung cốt lõi</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                {item.coreValues.map((v, i) => (
                  <li key={i}>{v}</li>
                ))}
              </ul>
            </div>
          </div>

          <blockquote className="rounded-2xl bg-amber-50/90 border-l-4 border-rose-900 p-4 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-black uppercase text-rose-900">
              <span className="inline-flex items-center gap-1.5">
                <Quote className="w-3.5 h-3.5" />
                <span>Tư liệu gốc lưu trữ — Trích dẫn nguyên văn</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold normal-case">
                Phân biệt rõ: Văn bản gốc vs. Phân tích biên soạn
              </span>
            </div>
            <p className="font-serif italic text-sm sm:text-base text-rose-950 leading-relaxed whitespace-pre-line">
              {item.originalExcerpt}
            </p>
            <footer className="text-[11px] font-semibold text-amber-900">— Nguồn: {item.citation}</footer>
          </blockquote>

          {/* Discussion Questions for Chi Bo */}
          {item.discussionQuestions.length > 0 && (
            <div className="rounded-2xl bg-indigo-50/70 border border-indigo-200 p-4 space-y-1.5 text-xs sm:text-[13px] text-indigo-950">
              <div className="font-black uppercase text-[11px] text-indigo-900 flex items-center gap-1.5">
                <MessageSquareText className="w-3.5 h-3.5" />
                <span>Gợi ý câu hỏi thảo luận Sinh hoạt Chi bộ &amp; Học tập chuyên đề</span>
              </div>
              <ul className="list-decimal pl-5 space-y-1 leading-relaxed">
                {item.discussionQuestions.map((dq, qIdx) => (
                  <li key={qIdx}>{dq}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-3.5 text-xs sm:text-[13px] text-emerald-950 flex items-start gap-2">
            <Landmark className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <strong>Liên hệ vận dụng tại Phường Thủ Dầu Một, TP. Hồ Chí Minh:</strong> {item.thuDauMotLesson}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-12">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#751D2C] via-[#8B2332] to-[#4A0F1A] text-white p-6 sm:p-8 shadow-xl border border-amber-400/40">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {onBackToFoyer && (
                <button
                  type="button"
                  onClick={onBackToFoyer}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold text-amber-100 cursor-pointer transition print:hidden"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Trang chủ</span>
                </button>
              )}
              <span className="px-3 py-1 rounded-full bg-amber-400/25 border border-amber-300/50 text-amber-200 text-xs font-black uppercase tracking-wider">
                Bách khoa Chuyên đề Toàn khóa A–Z
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/40 text-emerald-100 text-xs font-bold">
                {HCM_MASTER_COMPENDIUM_CHAPTERS.length} Đại Chuyên Đề · {totalDossiers} Hồ Sơ Chuyên Sâu
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight">
              Bộ Chuyên Đề Nghiên Cứu Toàn Diện Về Chủ Tịch Hồ Chí Minh
            </h1>
            <p className="text-sm text-rose-100/95 leading-relaxed">
              Hệ thống hóa trọn bộ, đầy đủ nhất trong một không gian duy nhất: <strong>06 Bảo vật Quốc gia &amp; Sắc lệnh khai quốc</strong>,{' '}
              <strong>Bác Hồ với Miền Nam &amp; Đất Thủ</strong>, <strong>Những bức thư kinh điển</strong>,{' '}
              <strong>4 trụ cột Chỉ thị 07-CT/TW</strong>, <strong>Nghị quyết UNESCO 1987</strong> và{' '}
              <strong>Bản sắc KGVH Phường Thủ Dầu Một, TP. Hồ Chí Minh</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-2.5 shrink-0 print:hidden">
            <div className="relative">
              <Search className="w-4 h-4 text-rose-200 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Tra cứu nhanh trong ${HCM_MASTER_COMPENDIUM_CHAPTERS.length} chuyên đề...`}
                className="w-full sm:w-64 pl-9 pr-3 py-2 rounded-xl bg-white/15 border border-white/25 text-xs text-white placeholder:text-rose-200 focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-rose-950 font-black text-xs shadow-sm cursor-pointer transition"
            >
              <Printer className="w-4 h-4" />
              <span>In / Lưu PDF phục vụ Sinh hoạt Chi bộ</span>
            </button>
          </div>
        </div>
      </section>

      {/* Trợ lý Tra cứu RAG có Trích dẫn gốc & Đồ thị Tri thức Tương tác */}
      <div className="print:hidden space-y-5">
        <HcmEncyclopediaKnowledgeGraph
          onJumpToChapter={(chapterId) => {
            setSelectedChapterId(chapterId);
            setSearchQuery('');
          }}
        />
        <HcmFiguresAndPenNamesPanel
          onJumpToChapter={(chapterId) => {
            setSelectedChapterId(chapterId);
            setSearchQuery('');
          }}
        />
        <HcmGisStoryMapPanel />
      </div>

      {/* Main Layout: Sticky TOC Sidebar + Deep Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar TOC */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-2.5 bg-white p-4 rounded-3xl border border-rose-200/80 shadow-xs print:hidden">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-900 px-2 pb-2 border-b border-slate-100">
            <BookMarked className="w-4 h-4" />
            <span>Mục lục {HCM_MASTER_COMPENDIUM_CHAPTERS.length} Đại Chuyên Đề</span>
          </div>
          {HCM_MASTER_COMPENDIUM_CHAPTERS.map((ch) => {
            const active = !searchResults && selectedChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedChapterId(ch.id);
                }}
                className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                  active
                    ? 'bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-white border-rose-900 shadow-sm'
                    : 'bg-slate-50/70 hover:bg-rose-50 text-slate-800 border-slate-200'
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-xl text-xs font-black shrink-0 ${
                    active ? 'bg-amber-400 text-rose-950' : 'bg-rose-100 text-rose-900'
                  }`}
                >
                  {ch.number}
                </span>
                <div className="min-w-0">
                  <div className={`text-xs font-black leading-snug ${active ? 'text-amber-200' : 'text-slate-900'}`}>
                    {ch.shortTitle}
                  </div>
                  <div className={`text-[11px] mt-0.5 line-clamp-2 ${active ? 'text-rose-100' : 'text-slate-500'}`}>
                    {ch.items.length} hồ sơ chuyên sâu
                  </div>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Content Reader */}
        <div className="lg:col-span-8 space-y-5">
          {searchResults ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 text-xs font-bold text-amber-950 flex items-center justify-between">
                <span>
                  Tìm thấy <strong>{searchResults.length}</strong> hồ sơ khớp với từ khóa “{searchQuery}”
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-rose-800 hover:underline cursor-pointer"
                >
                  Xóa tìm kiếm
                </button>
              </div>
              {searchResults.length === 0 ? (
                <div className="p-10 text-center text-xs text-slate-500 bg-white rounded-3xl border border-slate-200">
                  Không tìm thấy nội dung phù hợp. Hãy thử từ khóa khác (VD: Bảo vật, Miền Nam, Di chúc, UNESCO, Chùa Hội Khánh, 6 Rõ...).
                </div>
              ) : (
                searchResults.map(({ chapter, item }) => renderItemCard(item, `Chuyên đề ${chapter.number}`))
              )}
            </div>
          ) : (
            <>
              <div className="rounded-3xl bg-amber-50/80 border border-amber-300 p-5 sm:p-6 space-y-2">
                <div className="text-[11px] font-black uppercase tracking-wider text-rose-900">
                  Đại Chuyên Đề {activeChapter.number} / 06
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-black text-rose-950 leading-snug">
                  {activeChapter.fullTitle}
                </h2>
                <p className="text-xs font-bold text-amber-900">{activeChapter.subtitle}</p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">{activeChapter.overview}</p>
              </div>

              <div className="space-y-5">
                {activeChapter.items.map((item) => renderItemCard(item))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

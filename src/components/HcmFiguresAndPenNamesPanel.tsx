import React, { useMemo, useState } from 'react';
import { ArrowRight, Feather, Newspaper, Scale, Search, Users } from 'lucide-react';
import {
  HCM_HISTORICAL_FIGURES_25,
  HCM_PEN_NAMES_DIRECTORY,
  type HistoricalFigureEntry,
  type PenNameEntry,
} from '../data/hcmEncyclopediaCycle2Data';
import {
  HCM_FOUNDATIONAL_DECREES_12,
  HCM_REVOLUTIONARY_PRESS_6,
} from '../data/hcmDecreesAndPressData';

export const HcmFiguresAndPenNamesPanel: React.FC<{
  onJumpToChapter: (chapterId: string) => void;
}> = ({ onJumpToChapter }) => {
  const [tab, setTab] = useState<'FIGURES' | 'PENNAMES' | 'DECREES' | 'PRESS'>('FIGURES');
  const [query, setQuery] = useState('');
  const [figureGroup, setFigureGroup] = useState<'ALL' | HistoricalFigureEntry['group']>('ALL');
  const [penEra, setPenEra] = useState<'ALL' | PenNameEntry['era']>('ALL');

  const filteredFigures = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HCM_HISTORICAL_FIGURES_25.filter((f) => {
      if (figureGroup !== 'ALL' && f.group !== figureGroup) return false;
      if (!q) return true;
      return `${f.name} ${f.role} ${f.connectionToHcm} ${f.historicalFact}`.toLowerCase().includes(q);
    });
  }, [query, figureGroup]);

  const filteredPenNames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HCM_PEN_NAMES_DIRECTORY.filter((p) => {
      if (penEra !== 'ALL' && p.era !== penEra) return false;
      if (!q) return true;
      return `${p.name} ${p.period} ${p.location} ${p.usage} ${p.notableWork}`.toLowerCase().includes(q);
    });
  }, [query, penEra]);

  const filteredDecrees = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HCM_FOUNDATIONAL_DECREES_12.filter((d) => {
      if (!q) return true;
      return `${d.decreeNumber} ${d.signedDate} ${d.title} ${d.coreContent} ${d.historicalSignificance}`.toLowerCase().includes(q);
    });
  }, [query]);

  const filteredPress = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HCM_REVOLUTIONARY_PRESS_6.filter((p) => {
      if (!q) return true;
      return `${p.paperName} ${p.foundedYear} ${p.penNamesUsed} ${p.keyHighlights} ${p.famousLesson}`.toLowerCase().includes(q);
    });
  }, [query]);

  return (
    <section className="rounded-3xl border border-amber-300/90 bg-white p-4 sm:p-6 shadow-xs space-y-4 print:hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-50 text-amber-900 border border-amber-200">
            KHO TRA CỨU CHUYÊN KHẢO BÁCH KHOA · 4 TỪ ĐIỂN GỐC
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
            Nhân vật Lịch sử ({HCM_HISTORICAL_FIGURES_25.length}) · Bút danh ({HCM_PEN_NAMES_DIRECTORY.length}) · Sắc lệnh 1945–1946 ({HCM_FOUNDATIONAL_DECREES_12.length}) · Báo chí ({HCM_REVOLUTIONARY_PRESS_6.length})
          </h2>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-amber-300 bg-amber-50/70 p-1 gap-1 self-start">
          <button
            type="button"
            onClick={() => { setTab('FIGURES'); setQuery(''); }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
              tab === 'FIGURES' ? 'bg-[#751D2C] text-white shadow-xs' : 'text-amber-950 hover:bg-amber-100'
            }`}
          >
            <Users className="h-3.5 w-3.5" /> Nhân vật ({HCM_HISTORICAL_FIGURES_25.length})
          </button>
          <button
            type="button"
            onClick={() => { setTab('PENNAMES'); setQuery(''); }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
              tab === 'PENNAMES' ? 'bg-[#751D2C] text-white shadow-xs' : 'text-amber-950 hover:bg-amber-100'
            }`}
          >
            <Feather className="h-3.5 w-3.5" /> Bút danh ({HCM_PEN_NAMES_DIRECTORY.length})
          </button>
          <button
            type="button"
            onClick={() => { setTab('DECREES'); setQuery(''); }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
              tab === 'DECREES' ? 'bg-[#751D2C] text-white shadow-xs' : 'text-amber-950 hover:bg-amber-100'
            }`}
          >
            <Scale className="h-3.5 w-3.5" /> 12 Sắc lệnh
          </button>
          <button
            type="button"
            onClick={() => { setTab('PRESS'); setQuery(''); }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
              tab === 'PRESS' ? 'bg-[#751D2C] text-white shadow-xs' : 'text-amber-950 hover:bg-amber-100'
            }`}
          >
            <Newspaper className="h-3.5 w-3.5" /> Báo chí CM
          </button>
        </div>
      </div>

      {/* Search & Filter Row */}
      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              tab === 'FIGURES'
                ? 'Tìm nhân vật (VD: Nguyễn Sinh Sắc, Từ Văn, Võ Nguyên Giáp, Loseby...)'
                : 'Tìm tên gọi/bút danh (VD: Văn Ba, Lý Thụy, Thầu Chín, C.B., X.Y.Z...)'
            }
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#751D2C]/25"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tab === 'FIGURES'
            ? (
                [
                  { id: 'ALL', label: 'Tất cả' },
                  { id: 'GIA_DINH', label: 'Gia đình' },
                  { id: 'DAT_THU_NAM_BO', label: 'Đất Thủ · Nam Bộ' },
                  { id: 'LANH_DAO_TIEN_BOI', label: 'Lãnh đạo tiền bối' },
                  { id: 'TRI_THUC', label: 'Trí thức' },
                  { id: 'BAN_BE_QUOC_TE', label: 'Bạn bè quốc tế' },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setFigureGroup(g.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer border ${
                    figureGroup === g.id
                      ? 'bg-[#751D2C] text-white border-[#751D2C]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
                  }`}
                >
                  {g.label}
                </button>
              ))
            : (
                [
                  { id: 'ALL', label: 'Tất cả thời kỳ' },
                  { id: 'NIEN_THIEU', label: 'Niên thiếu (1890–1915)' },
                  { id: 'BON_BA_QUOC_TE', label: 'Quốc tế (1919–1940)' },
                  { id: 'KHANG_CHIEN_BAO_CHI', label: 'Kháng chiến & Báo chí (1941–1969)' },
                ] as const
              ).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setPenEra(e.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer border ${
                    penEra === e.id
                      ? 'bg-[#751D2C] text-white border-[#751D2C]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
                  }`}
                >
                  {e.label}
                </button>
              ))}
        </div>
      </div>

      {/* Results Grid / Table */}
      {tab === 'FIGURES' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[460px] overflow-y-auto pr-1">
          {filteredFigures.map((fig) => (
            <article
              key={fig.id}
              className="rounded-2xl border border-amber-200/80 bg-[#FFFDF9] p-3.5 flex flex-col justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-50 text-[#751D2C] border border-rose-200">
                    {fig.groupLabel}
                  </span>
                  <span className="text-[10.5px] font-bold text-slate-500">{fig.lifespan}</span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">{fig.name}</h3>
                <p className="text-[11px] font-bold text-amber-900">{fig.role}</p>
                <p className="text-xs text-slate-700 leading-relaxed">{fig.connectionToHcm}</p>
                <p className="text-[11px] text-slate-600 italic leading-snug">{fig.historicalFact}</p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-amber-100">
                <span className="text-[10px] font-semibold text-slate-500 truncate">{fig.citation}</span>
                <button
                  type="button"
                  onClick={() => onJumpToChapter(fig.relatedChapterId)}
                  className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#751D2C] hover:underline shrink-0 cursor-pointer"
                >
                  Chuyên đề <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : tab === 'PENNAMES' ? (
        <div className="overflow-x-auto max-h-[440px] overflow-y-auto rounded-2xl border border-amber-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF6EE] text-rose-950 font-extrabold uppercase text-[10.5px] sticky top-0 border-b border-amber-200">
              <tr>
                <th className="py-2.5 px-3">Tên gọi / Bút danh</th>
                <th className="py-2.5 px-3">Thời kỳ</th>
                <th className="py-2.5 px-3">Địa bàn</th>
                <th className="py-2.5 px-3">Mục đích sử dụng &amp; Tác phẩm tiêu biểu</th>
                <th className="py-2.5 px-3">Nguồn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100 bg-white">
              {filteredPenNames.map((pn) => (
                <tr key={pn.id} className="hover:bg-amber-50/50">
                  <td className="py-2.5 px-3 font-extrabold text-[#751D2C] whitespace-nowrap">{pn.name}</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-700 whitespace-nowrap">{pn.period}</td>
                  <td className="py-2.5 px-3 text-slate-600">{pn.location}</td>
                  <td className="py-2.5 px-3 text-slate-700">
                    <span className="font-semibold">{pn.usage}</span>
                    <span className="block text-[11px] text-amber-900 mt-0.5">★ {pn.notableWork}</span>
                  </td>
                  <td className="py-2.5 px-3 text-[11px] text-slate-500 whitespace-nowrap">{pn.citation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : tab === 'DECREES' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
          {filteredDecrees.map((dec) => (
            <article key={dec.id} className="rounded-2xl border border-amber-200 bg-[#FFFDF9] p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-black bg-[#751D2C] text-white">
                  {dec.decreeNumber}
                </span>
                <span className="text-[11px] font-bold text-amber-900">Ban hành: {dec.signedDate}</span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 leading-snug">{dec.title}</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{dec.coreContent}</p>
              <p className="text-[11px] text-emerald-900 bg-emerald-50/80 border border-emerald-200 rounded-xl px-2.5 py-1.5">
                <strong>Vận dụng hiện nay:</strong> {dec.modernApplication}
              </p>
              <p className="text-[10.5px] font-semibold text-slate-500 pt-1">Nguồn: {dec.citation}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
          {filteredPress.map((pr) => (
            <article key={pr.id} className="rounded-2xl border border-amber-200 bg-[#FFFDF9] p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-black bg-amber-100 text-amber-950 border border-amber-300">
                  Ra số đầu: {pr.foundedYear}
                </span>
                <span className="text-[11px] font-bold text-slate-600">{pr.location}</span>
              </div>
              <h3 className="text-sm font-extrabold text-[#751D2C]">{pr.paperName}</h3>
              <p className="text-[11px] font-bold text-slate-700">Vai trò của Bác: {pr.roleOfHcm}</p>
              <p className="text-[11px] text-amber-900 font-semibold">Bút danh tiêu biểu: {pr.penNamesUsed}</p>
              <p className="text-xs text-slate-700 leading-relaxed">{pr.keyHighlights}</p>
              <p className="text-[11px] italic text-rose-900 bg-rose-50/70 border border-rose-200 rounded-xl px-2.5 py-1.5">
                ★ Bài học tuyên truyền: {pr.famousLesson}
              </p>
              <p className="text-[10.5px] font-semibold text-slate-500">Nguồn: {pr.citation}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

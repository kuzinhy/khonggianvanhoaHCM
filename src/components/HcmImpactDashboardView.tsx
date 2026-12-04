import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Download,
  Heart,
  Printer,
  QrCode,
  RefreshCw,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import {
  fetchCommunitySummary,
  fetchHcm52Evaluations,
  fetchQrStationScans,
  getCommunityExportCsvUrl,
  type CommunitySummaryResponse,
  type Hcm52EvaluationDto,
  type QrStationScanDto,
} from '../services/communitySyncService';
import { SMART_QR_STATIONS_6 } from './HcmSmartQrStationsView';

export const HcmImpactDashboardView: React.FC = () => {
  const [summary, setSummary] = useState<CommunitySummaryResponse | null>(null);
  const [evals, setEvals] = useState<Hcm52EvaluationDto[]>([]);
  const [qrScans, setQrScans] = useState<Record<string, QrStationScanDto>>({});
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [s, e, q] = await Promise.all([
        fetchCommunitySummary(),
        fetchHcm52Evaluations(),
        fetchQrStationScans(),
      ]);
      setSummary(s);
      setEvals(e);
      setQrScans(q);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const stats = useMemo(() => {
    const contestCount = summary?.contest?.length || 0;
    const qd144Count = summary?.qd144?.length || 0;
    const guestbookCount = summary?.guestbook?.length || 0;
    const nominationsCount = (summary?.guestbook || []).filter((g) => g.type === 'DE_CU_GUONG_SANG').length;
    const tasksCount = summary?.practiceTasks?.length || 0;
    const doneTasksCount = (summary?.practiceTasks || []).filter((t) => t.status === 'HOAN_THANH').length;
    const feedbacks = summary?.citizenFeedback || [];
    const avgSatisfaction =
      feedbacks.length > 0
        ? (feedbacks.reduce((s, f) => s + (f.rating || 0), 0) / feedbacks.length).toFixed(2)
        : '5.00';
    const totalQrScans = Object.values(qrScans).reduce((s, r) => s + (r?.scans || 0), 0);
    const exemplaryUnits = evals.filter((e) => e.passedExemplary).length;

    // Xếp hạng mức độ tham gia theo Chi bộ / Đơn vị
    const unitMap = new Map<string, { unit: string; contest: number; qd144: number; tasks: number; nominations: number }>();
    const bump = (unitName: string, field: 'contest' | 'qd144' | 'tasks' | 'nominations') => {
      const key = (unitName || 'Chưa phân loại').trim();
      const row = unitMap.get(key) || { unit: key, contest: 0, qd144: 0, tasks: 0, nominations: 0 };
      row[field] += 1;
      unitMap.set(key, row);
    };
    (summary?.contest || []).forEach((c) => bump(c.unit, 'contest'));
    (summary?.qd144 || []).forEach((q) => bump(q.unit, 'qd144'));
    (summary?.practiceTasks || []).forEach((t) => bump(t.unit, 'tasks'));
    (summary?.guestbook || []).forEach((g) => {
      if (g.type === 'DE_CU_GUONG_SANG') bump(g.unit, 'nominations');
    });

    const unitRanking = Array.from(unitMap.values())
      .map((r) => ({ ...r, total: r.contest + r.qd144 + r.tasks + r.nominations }))
      .sort((a, b) => b.total - a.total);

    return {
      contestCount,
      qd144Count,
      guestbookCount,
      nominationsCount,
      tasksCount,
      doneTasksCount,
      feedbackCount: feedbacks.length,
      avgSatisfaction,
      totalQrScans,
      exemplaryUnits,
      unitRanking,
    };
  }, [summary, evals, qrScans]);

  return (
    <div className="space-y-5">
      {/* Header Dashboard */}
      <section className="rounded-3xl border-2 border-[#E5D3B2] bg-gradient-to-br from-[#FFFDF9] via-white to-amber-50/50 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#751D2C] px-3 py-0.5 text-[10.5px] font-black text-amber-200">
            <BarChart3 className="h-3.5 w-3.5" /> DASHBOARD TÁC ĐỘNG &amp; SỨC LAN TỎA XÃ HỘI (25% ĐIỂM CHUẨN TP.HCM)
          </span>
          <h3 className="font-serif text-lg sm:text-xl font-black text-[#5B1522]">
            Số Liệu Sống Thực Hành Theo Bác — Đảng Bộ Phường Thủ Dầu Một
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Tổng hợp tự động theo thời gian thực từ Hội thi trực tuyến, Tự soi Quy định 144, Phiếu 6 Rõ, Đề cử Gương sáng, Khảo sát hài lòng Nhân dân và Hệ thống 6 Trạm QR Điểm chạm phục vụ báo cáo sơ kết/tổng kết định kỳ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void loadAll()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> Làm mới
          </button>
          <a
            href={getCommunityExportCsvUrl()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2 text-xs font-bold text-emerald-900"
          >
            <Download className="h-3.5 w-3.5" /> Xuất Excel / CSV
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-3.5 py-2 text-xs font-bold text-amber-200 cursor-pointer shadow-xs"
          >
            <Printer className="h-3.5 w-3.5" /> In Báo cáo Định kỳ
          </button>
        </div>
      </section>

      {/* 6 Chỉ số KPI cốt lõi */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Lượt quét 6 Trạm QR', value: stats.totalQrScans, sub: 'Tương tác thực địa', icon: QrCode, cls: 'text-[#751D2C]' },
          { label: 'Bài thi Hội thi', value: stats.contestCount, sub: 'Cán bộ & Nhân dân', icon: Trophy, cls: 'text-amber-700' },
          { label: 'Lượt Tự soi QĐ 144', value: stats.qd144Count, sub: 'Tự soi – Tự sửa', icon: CheckCircle2, cls: 'text-emerald-700' },
          { label: 'Phần việc 6 Rõ', value: `${stats.doneTasksCount}/${stats.tasksCount}`, sub: 'Hoàn thành / Tổng', icon: BookOpen, cls: 'text-sky-700' },
          { label: 'Hài lòng Nhân dân', value: `${stats.avgSatisfaction}/5`, sub: `${stats.feedbackCount} lượt đánh giá`, icon: Star, cls: 'text-amber-600' },
          { label: 'Đơn vị Tiêu biểu 52 TC', value: `${stats.exemplaryUnits}/${evals.length}`, sub: 'Đạt ≥ 4,0 & 5,0 tư liệu', icon: Award, cls: 'text-rose-700' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-2xl border border-[#E5D3B2] bg-white p-4 shadow-2xs space-y-1">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-[10.5px] font-bold uppercase leading-tight">{kpi.label}</span>
                <Icon className={`h-4 w-4 shrink-0 ${kpi.cls}`} />
              </div>
              <p className={`font-serif text-2xl font-black ${kpi.cls}`}>{kpi.value}</p>
              <p className="text-[10.5px] text-slate-500">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* 2 Bảng phân tích chi tiết: Theo Trạm QR + Theo Chi bộ/Đơn vị */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Tỷ trọng quét QR theo 6 loại hình thiết chế */}
        <section className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3.5">
          <h4 className="font-serif text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
            <QrCode className="h-4 w-4 text-[#751D2C]" /> Phân bổ lượt quét QR theo 6 loại hình thiết chế
          </h4>
          <div className="space-y-2.5">
            {SMART_QR_STATIONS_6.map((st) => {
              const count = qrScans[st.id]?.scans || 0;
              const pct = stats.totalQrScans > 0 ? Math.round((count / stats.totalQrScans) * 100) : 0;
              return (
                <div key={st.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 truncate pr-2">{st.venueType}</span>
                    <span className="font-black text-[#751D2C] shrink-0">
                      {count} lượt ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${st.accentCls}`}
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span className="flex items-center gap-1">
              <Heart className="h-3.5 w-3.5 text-rose-600" /> Sổ vàng &amp; Đề cử gương sáng:
            </span>
            <strong className="text-slate-900">
              {stats.guestbookCount} lượt ({stats.nominationsCount} đề cử gương sáng)
            </strong>
          </div>
        </section>

        {/* Bảng tổng hợp tham gia theo Chi bộ / Đơn vị */}
        <section className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3.5">
          <h4 className="font-serif text-sm sm:text-base font-black text-slate-900 flex items-center gap-2">
            <Users className="h-4 w-4 text-[#751D2C]" /> Bảng tổng hợp mức độ tham gia của các Chi bộ / Đơn vị
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10.5px]">
                  <th className="py-2 text-left">Đơn vị / Chi bộ</th>
                  <th className="py-2 text-center">Hội thi</th>
                  <th className="py-2 text-center">QĐ 144</th>
                  <th className="py-2 text-center">6 Rõ</th>
                  <th className="py-2 text-center">Gương sáng</th>
                  <th className="py-2 text-right">Tổng</th>
                </tr>
              </thead>
              <tbody>
                {stats.unitRanking.map((row) => (
                  <tr key={row.unit} className="border-b border-slate-100 hover:bg-amber-50/40">
                    <td className="py-2.5 pr-3 font-bold text-slate-900">{row.unit}</td>
                    <td className="py-2.5 text-center">{row.contest}</td>
                    <td className="py-2.5 text-center">{row.qd144}</td>
                    <td className="py-2.5 text-center">{row.tasks}</td>
                    <td className="py-2.5 text-center">{row.nominations}</td>
                    <td className="py-2.5 text-right font-black text-[#751D2C]">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

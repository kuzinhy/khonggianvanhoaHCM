import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  FilePlus2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getHcmAuthToken } from '../hcmSpaceClient';
import { emitLucianToast } from './LucianToastAndProgress';

interface KnowledgeDomainMetric {
  id: string;
  domain: string;
  currentCount: number;
  targetCount: number;
  completenessPercent: number;
  status: 'STRONG' | 'GROWING' | 'GAP';
  recommendedAction: string;
}

interface DetectedKnowledgeGap {
  id: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  domain: string;
  title: string;
  reason: string;
  suggestedSources: string[];
  suggestedDossierType: string;
}

interface KnowledgeGovernanceReport {
  generatedAt: string;
  overallScorePercent: number;
  totalPublishedDossiers: number;
  totalDraftDossiers: number;
  totalFanpageArticles: number;
  missingCitationCount: number;
  thinSummaryCount: number;
  activeOfficialSources: number;
  domains: KnowledgeDomainMetric[];
  gaps: DetectedKnowledgeGap[];
  cycleStages: Array<{
    step: number;
    label: string;
    status: 'ACTIVE' | 'READY' | 'GUARDED';
    detail: string;
  }>;
}

export const HcmKnowledgeGovernancePanel: React.FC<{
  onDraftCreated?: () => Promise<void>;
}> = ({ onDraftCreated }) => {
  const [report, setReport] = useState<KnowledgeGovernanceReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [proposingId, setProposingId] = useState<string | null>(null);

  const loadReport = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/hcm-space/knowledge-governance/report');
      if (res.ok) {
        const json = await res.json();
        if (json?.success && json?.data) {
          setReport(json.data);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadReport();
  }, []);

  const handleProposeDraft = async (gap: DetectedKnowledgeGap) => {
    setProposingId(gap.id);
    try {
      const token = getHcmAuthToken();
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch('/api/hcm-space/knowledge-governance/propose-draft', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          title: gap.title,
          domain: gap.domain,
          reason: gap.reason,
          suggestedSources: gap.suggestedSources,
          suggestedDossierType: gap.suggestedDossierType,
        }),
      });
      const json = await res.json();
      if (res.ok && json?.success) {
        emitLucianToast('Đã tạo Bản nháp Đề xuất Nghiên cứu (DRAFT) chờ Ban Biên tập kiểm duyệt!', 'success');
        if (onDraftCreated) await onDraftCreated();
        await loadReport();
      } else {
        emitLucianToast(json?.error || 'Cần đăng nhập tài khoản Quản trị/Biên tập để tạo bản nháp.', 'warning');
      }
    } catch {
      emitLucianToast('Không thể kết nối máy chủ để tạo bản nháp.', 'warning');
    } finally {
      setProposingId(null);
    }
  };

  if (loading && !report) {
    return (
      <div className="rounded-3xl border border-amber-200 bg-white p-6 space-y-3">
        <div className="h-5 w-64 rounded-md hcm-shimmer" />
        <div className="h-24 w-full rounded-2xl hcm-shimmer" />
      </div>
    );
  }

  if (!report) return null;

  return (
    <div className="space-y-5">
      {/* Header & Overall Score */}
      <section className="rounded-3xl border border-amber-300 bg-gradient-to-br from-[#FFFDF7] via-white to-[#FDF6EA] p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-50 text-[#751D2C] border border-rose-200">
              <Compass className="h-3.5 w-3.5" /> TRUNG TÂM QUẢN TRỊ PHÁT TRIỂN TRI THỨC BÁCH KHOA
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
              Kiểm kê Độ hoàn thiện, Phát hiện Khoảng trống &amp; Chu trình Tự phát triển (Kiểm duyệt bắt buộc)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => void loadReport()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 text-slate-800 border border-amber-300 text-xs font-bold cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Quét lại toàn bộ kho tri thức
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
            <p className="text-2xl font-black text-emerald-800">{report.overallScorePercent}%</p>
            <p className="text-[11px] font-bold text-emerald-950">Độ hoàn thiện Bách khoa</p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5">
            <p className="text-2xl font-black text-amber-800">{report.gaps.length}</p>
            <p className="text-[11px] font-bold text-amber-950">Khoảng trống phát hiện</p>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5">
            <p className="text-2xl font-black text-blue-800">{report.activeOfficialSources}</p>
            <p className="text-[11px] font-bold text-blue-950">Nguồn .gov.vn kiểm chứng</p>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5">
            <p className="text-2xl font-black text-rose-800">{report.totalDraftDossiers}</p>
            <p className="text-[11px] font-bold text-rose-950">Bản nháp chờ Admin duyệt</p>
          </div>
        </div>

        {/* 4-Stage Self-Developing Knowledge Cycle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
          {report.cycleStages.map((st) => (
            <div key={st.step} className="rounded-2xl border border-slate-200 bg-white p-3 space-y-1">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10.5px] font-black text-[#751D2C]">BƯỚC {st.step}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    st.status === 'GUARDED'
                      ? 'bg-rose-100 text-rose-800'
                      : st.status === 'ACTIVE'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {st.status === 'GUARDED' ? 'Chặn tự xuất bản' : st.status === 'ACTIVE' ? 'Đang chạy' : 'Sẵn sàng'}
                </span>
              </div>
              <p className="text-xs font-extrabold text-slate-900">{st.label}</p>
              <p className="text-[11px] text-slate-600 leading-snug">{st.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Detected Gaps & One-click Draft Proposal */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-amber-600" /> Khoảng trống Tri thức Tự động Phát hiện &amp; Đề xuất Nghiên cứu
          </h4>
          <span className="text-[11px] font-semibold text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 inline mr-1 text-emerald-600" />
            Chỉ tạo Bản nháp (DRAFT) — Không tự xuất bản
          </span>
        </div>

        <div className="space-y-2.5">
          {report.gaps.map((gap) => (
            <div
              key={gap.id}
              className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
            >
              <div className="space-y-1 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      gap.priority === 'HIGH'
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : gap.priority === 'MEDIUM'
                          ? 'bg-amber-100 text-amber-900 border border-amber-200'
                          : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {gap.priority === 'HIGH' ? 'Ưu tiên CAO' : gap.priority === 'MEDIUM' ? 'Ưu tiên TRUNG BÌNH' : 'Mở rộng'}
                  </span>
                  <span className="text-[11px] font-bold text-blue-800">{gap.domain}</span>
                </div>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900">{gap.title}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{gap.reason}</p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {gap.suggestedSources.map((src) => (
                    <a
                      key={src}
                      href={src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#751D2C] hover:underline"
                    >
                      <ExternalLink className="h-3 w-3" /> {src.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </a>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={proposingId === gap.id}
                onClick={() => void handleProposeDraft(gap)}
                className="hcm-btn-sheen shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#751D2C] hover:bg-[#5E1623] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                <FilePlus2 className="h-3.5 w-3.5" />
                {proposingId === gap.id ? 'Đang tạo nháp...' : 'Chuyển vào Hàng chờ Duyệt (DRAFT)'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Domain Completeness Matrix */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
        <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
          <BookOpen className="h-4 w-4 text-[#751D2C]" /> Bảng Đánh giá Độ hoàn thiện theo 9 Đại Lĩnh vực Bách khoa
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {report.domains.map((d) => (
            <div key={d.id} className="rounded-2xl border border-slate-200 p-3.5 space-y-2 bg-white">
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-extrabold text-slate-900 leading-snug">{d.domain}</p>
                <span
                  className={`text-xs font-black shrink-0 ${
                    d.status === 'STRONG' ? 'text-emerald-700' : d.status === 'GROWING' ? 'text-amber-700' : 'text-rose-700'
                  }`}
                >
                  {d.completenessPercent}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    d.status === 'STRONG' ? 'bg-emerald-600' : d.status === 'GROWING' ? 'bg-amber-500' : 'bg-rose-600'
                  }`}
                  style={{ width: `${d.completenessPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">{d.recommendedAction}</p>
              <div className="flex items-center gap-1 text-[10.5px] font-bold text-slate-500">
                {d.status === 'GAP' ? (
                  <AlertTriangle className="h-3 w-3 text-rose-600" />
                ) : (
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                )}
                <span>Hiện có: {d.currentCount} / Mục tiêu: {d.targetCount}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

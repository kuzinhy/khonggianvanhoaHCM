import { getHcmAuthToken } from '../hcmSpaceClient';

const API_BASE = '/api/community';

function buildAdminHeaders(json = true): Record<string, string> {
  const headers: Record<string, string> = {};
  if (json) headers['Content-Type'] = 'application/json';
  const token = getHcmAuthToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

export interface Directive07PracticeTaskDto {
  id: string;
  fullName: string;
  unit: string;
  pillar: 'DOI_MOI' | 'CONG_VU' | 'PHUC_VU_DAN';
  taskTitle: string;
  deliverable: string;
  authority?: string;
  deadline: string;
  progress: number;
  status: 'DANG_THUC_HIEN' | 'HOAN_THANH';
  submittedAt: string;
}

export interface CitizenSatisfactionDto {
  id: string;
  citizenName: string;
  area: string;
  rating: number;
  category: string;
  comment: string;
  submittedAt: string;
}

export type LocalReportCategory = string;

export interface LocalReportDto {
  id: string;
  title: string;
  category: LocalReportCategory;
  docNumber: string;
  issuedDate: string;
  unit: string;
  author: string;
  summary: string;
  content: string;
  attachmentUrl?: string;
  coverImageUrl?: string;
  status?: 'PUBLISHED' | 'DRAFT';
  pinned?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface SiteMenuItemConfig {
  id: string;
  label: string;
  tab?: string;
  externalUrl?: string;
  visible: boolean;
}

export interface SiteMenuGroupConfig {
  id: string;
  label: string;
  visible: boolean;
  items: SiteMenuItemConfig[];
}

export interface ReportCategoryConfig {
  id: string;
  label: string;
  shortLabel: string;
  visible: boolean;
}

export interface SiteNavigationConfigDto {
  menuGroups: SiteMenuGroupConfig[];
  reportCategories: ReportCategoryConfig[];
  updatedAt: string;
}

export interface CommunitySummaryResponse {
  totals: {
    contest: number;
    qd144: number;
    guestbook: number;
    practiceTasks: number;
    practiceCompleted: number;
    citizenFeedback: number;
    avgSatisfaction: number;
    unitsParticipating: number;
  };
  leaderboardByUnit: Array<{
    unit: string;
    contestCount: number;
    qd144Count: number;
    practiceCount: number;
    avgScore: number;
  }>;
  contest: Array<{
    id: string;
    fullName: string;
    unit: string;
    score: number;
    totalQuestions: number;
    durationSeconds: number;
    submittedAt: string;
  }>;
  qd144: Array<{
    id: string;
    fullName: string;
    unit: string;
    totalScore: number;
    maxScore: number;
    rankLabel: string;
    submittedAt: string;
  }>;
  guestbook: Array<{
    id: string;
    fullName: string;
    unit: string;
    type: 'SO_VANG' | 'DE_CU_GUONG_SANG';
    message: string;
    submittedAt: string;
  }>;
  practiceTasks: Directive07PracticeTaskDto[];
  citizenFeedback: CitizenSatisfactionDto[];
}

export async function fetchCommunitySummary(): Promise<CommunitySummaryResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/summary`);
    if (!res.ok) return null;
    return (await res.json()) as CommunitySummaryResponse;
  } catch {
    return null;
  }
}

export async function syncContestSubmission(payload: {
  fullName: string;
  unit: string;
  score: number;
  totalQuestions: number;
  durationSeconds: number;
}): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/contest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function syncQd144Submission(payload: {
  fullName: string;
  unit: string;
  totalScore: number;
  maxScore: number;
  rankLabel: string;
}): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/qd144`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function syncGuestbookSubmission(payload: {
  fullName: string;
  unit: string;
  type: 'SO_VANG' | 'DE_CU_GUONG_SANG';
  message: string;
}): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/guestbook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function createPracticeTask(payload: {
  fullName: string;
  unit: string;
  pillar: 'DOI_MOI' | 'CONG_VU' | 'PHUC_VU_DAN';
  taskTitle: string;
  deliverable: string;
  authority?: string;
  deadline: string;
}): Promise<Directive07PracticeTaskDto | null> {
  try {
    const res = await fetch(`${API_BASE}/practice-tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.entry || null;
  } catch {
    return null;
  }
}

export async function updatePracticeTaskProgress(
  id: string,
  progress: number
): Promise<Directive07PracticeTaskDto | null> {
  try {
    const res = await fetch(`${API_BASE}/practice-tasks/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progress }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.entry || null;
  } catch {
    return null;
  }
}

export async function submitCitizenSatisfaction(payload: {
  citizenName: string;
  area: string;
  rating: number;
  category: string;
  comment: string;
}): Promise<CitizenSatisfactionDto | null> {
  try {
    const res = await fetch(`${API_BASE}/citizen-satisfaction`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.entry || null;
  } catch {
    return null;
  }
}

export async function fetchLocalReports(): Promise<LocalReportDto[]> {
  try {
    const res = await fetch(`${API_BASE}/local-reports`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.items) ? (data.items as LocalReportDto[]) : [];
  } catch {
    return [];
  }
}

export async function createLocalReport(payload: {
  title: string;
  category: LocalReportCategory;
  docNumber: string;
  issuedDate: string;
  unit: string;
  author: string;
  summary: string;
  content: string;
  attachmentUrl?: string;
  coverImageUrl?: string;
  status?: 'PUBLISHED' | 'DRAFT';
  pinned?: boolean;
}): Promise<LocalReportDto | null> {
  try {
    const res = await fetch(`${API_BASE}/local-reports`, {
      method: 'POST',
      headers: buildAdminHeaders(true),
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.entry || null;
  } catch {
    return null;
  }
}

export async function updateLocalReport(
  id: string,
  payload: Partial<Omit<LocalReportDto, 'id' | 'createdAt'>>
): Promise<LocalReportDto | null> {
  try {
    const res = await fetch(`${API_BASE}/local-reports/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: buildAdminHeaders(true),
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.entry || null;
  } catch {
    return null;
  }
}

export async function uploadAdminFile(
  file: File,
  extractText = false
): Promise<{ ok: boolean; url?: string; fileName?: string; extractedText?: string; error?: string }> {
  try {
    const base64Data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Không thể đọc tệp'));
      reader.readAsDataURL(file);
    });
    const res = await fetch(`${API_BASE}/upload-file`, {
      method: 'POST',
      headers: buildAdminHeaders(true),
      body: JSON.stringify({ fileName: file.name, base64Data, extractText }),
    });
    const data = await res.json();
    return data;
  } catch (err: any) {
    return { ok: false, error: err?.message || 'Lỗi tải tệp lên máy chủ.' };
  }
}

export async function fetchSiteNavigation(): Promise<SiteNavigationConfigDto | null> {
  try {
    const res = await fetch(`${API_BASE}/site-navigation`);
    if (!res.ok) return null;
    const data = await res.json();
    return (data.config as SiteNavigationConfigDto) || null;
  } catch {
    return null;
  }
}

export async function saveSiteNavigation(payload: {
  menuGroups: SiteMenuGroupConfig[];
  reportCategories: ReportCategoryConfig[];
}): Promise<SiteNavigationConfigDto | null> {
  try {
    const res = await fetch(`${API_BASE}/site-navigation`, {
      method: 'PUT',
      headers: buildAdminHeaders(true),
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('hcm-site-nav-updated', { detail: data.config }));
    }
    return (data.config as SiteNavigationConfigDto) || null;
  } catch {
    return null;
  }
}

export async function resetSiteNavigation(): Promise<SiteNavigationConfigDto | null> {
  try {
    const res = await fetch(`${API_BASE}/site-navigation/reset`, {
      method: 'POST',
      headers: buildAdminHeaders(false),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('hcm-site-nav-updated', { detail: data.config }));
    }
    return (data.config as SiteNavigationConfigDto) || null;
  } catch {
    return null;
  }
}

export async function deleteLocalReport(id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/local-reports/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: buildAdminHeaders(false),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export interface AiSuggestedModelDto {
  id: string;
  modelName: string;
  pillar: 'DOI_MOI' | 'CONG_VU' | 'PHUC_VU_DAN';
  matchReason: string;
  legalBasis: string[];
  hcmQuote: string;
  sixRoBlueprint: {
    roNguoi: string;
    roViec: string;
    roThoiGian: string;
    roTrachNhiem: string;
    roSanPham: string;
    roThamQuyen: string;
  };
  thamSauRoadmap: {
    tri: string;
    tinh: string;
    hanh: string;
  };
}

export interface AiModelSuggestionResponse {
  ok: boolean;
  engine: 'GEMINI_AI' | 'KNOWLEDGE_ADVISOR';
  model?: string;
  inspiredByModels?: Array<{
    id: string;
    name: string;
    originUnit: string;
    sectorLabel: string;
    locality: string;
  }>;
  analysis: string;
  suggestions: AiSuggestedModelDto[];
  disclaimer: string;
}

export async function requestAiModelSuggestion(payload: {
  problem: string;
  unitType: string;
  targetGroup: string;
  scope: string;
}): Promise<AiModelSuggestionResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/suggest-model`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    return (await res.json()) as AiModelSuggestionResponse;
  } catch {
    return null;
  }
}

export function getCommunityExportCsvUrl(): string {
  return `${API_BASE}/export-csv`;
}

// === ĐỢT 2A: PHIẾU THẨM ĐỊNH 52 TIÊU CHÍ TP.HCM (THANG 5) ===
export interface Hcm52EvaluationDto {
  id: string;
  unit: string;
  evaluatorName: string;
  evaluatorRole: string;
  scores: Record<string, number>;
  evidenceNotes?: Record<string, string>;
  evidenceImages?: string[];
  weightedScore: number;
  minScore: number;
  accuracyScore: number;
  passedExemplary: boolean;
  rankLabel: string;
  updatedAt: string;
}

export async function fetchHcm52Evaluations(): Promise<Hcm52EvaluationDto[]> {
  try {
    const res = await fetch(`${API_BASE}/hcm52-evaluations`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.items) ? (data.items as Hcm52EvaluationDto[]) : [];
  } catch {
    return [];
  }
}

export async function saveHcm52Evaluation(
  payload: Omit<Hcm52EvaluationDto, 'id' | 'updatedAt'> & { id?: string }
): Promise<Hcm52EvaluationDto | null> {
  try {
    const res = await fetch(`${API_BASE}/hcm52-evaluations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.entry as Hcm52EvaluationDto) || null;
  } catch {
    return null;
  }
}

// === ĐỢT 2B: BỘ ĐẾM LƯỢT QUÉT TRẠM QR ĐIỂM CHẠM ===
export interface QrStationScanDto {
  stationId: string;
  scans: number;
  lastScannedAt: string;
}

export async function fetchQrStationScans(): Promise<Record<string, QrStationScanDto>> {
  try {
    const res = await fetch(`${API_BASE}/qr-scans`);
    if (!res.ok) return {};
    const data = await res.json();
    return (data.scans as Record<string, QrStationScanDto>) || {};
  } catch {
    return {};
  }
}

export async function recordQrStationScan(stationId: string): Promise<Record<string, QrStationScanDto> | null> {
  try {
    const res = await fetch(`${API_BASE}/qr-scans/hit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stationId }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.scans as Record<string, QrStationScanDto>) || null;
  } catch {
    return null;
  }
}

// === ĐỢT 3B: CMS ẢNH TƯ LIỆU 2 BƯỚC (BIÊN TẬP -> THẨM ĐỊNH NGUỒN 5,0/5,0) ===
export interface CuratedPhotoSubmissionDto {
  id: string;
  code: string;
  title: string;
  yearOrPeriod: string;
  location: string;
  imageUrl: string;
  caption: string;
  historicalSignificance?: string;
  localConnectionToTDM?: string;
  citation: string;
  theme: 'QUE_HUONG_CUU_NUOC' | 'CACH_MANG_KHANG_CHIEN' | 'GAN_DAN_THIEU_NHI' | 'NHA_SAN_DI_CHUC';
  submittedBy: string;
  unit: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  verifiedBy?: string;
  verifiedAt?: string;
  reviewNote?: string;
  createdAt: string;
}

export async function fetchCuratedPhotoSubmissions(status?: 'PENDING' | 'APPROVED' | 'REJECTED'): Promise<CuratedPhotoSubmissionDto[]> {
  try {
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    const res = await fetch(`${API_BASE}/photos${qs}`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.items) ? (data.items as CuratedPhotoSubmissionDto[]) : [];
  } catch {
    return [];
  }
}

export async function createCuratedPhotoSubmission(
  payload: Omit<CuratedPhotoSubmissionDto, 'id' | 'code' | 'createdAt' | 'verifiedAt'>
): Promise<CuratedPhotoSubmissionDto | null> {
  try {
    const res = await fetch(`${API_BASE}/photos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.entry as CuratedPhotoSubmissionDto) || null;
  } catch {
    return null;
  }
}

export async function reviewCuratedPhotoSubmission(
  id: string,
  payload: { status: 'APPROVED' | 'REJECTED' | 'PENDING'; verifiedBy: string; reviewNote?: string }
): Promise<CuratedPhotoSubmissionDto | null> {
  try {
    const res = await fetch(`${API_BASE}/photos/${encodeURIComponent(id)}/review`, {
      method: 'PATCH',
      headers: buildAdminHeaders(true),
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.entry as CuratedPhotoSubmissionDto) || null;
  } catch {
    return null;
  }
}

export async function deleteCuratedPhotoSubmission(id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/photos/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: buildAdminHeaders(false),
    });
    return res.ok;
  } catch {
    return false;
  }
}

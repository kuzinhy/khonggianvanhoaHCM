import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Award,
  Box,
  Camera,
  CheckCircle2,
  Compass,
  LogIn,
  LogOut,
  MapPin,
  Printer,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  RED_ADDRESS_CHALLENGES,
  getChallengeBySiteId,
  getPassportTier,
  haversineDistanceMeters,
  type RedAddressChallenge,
} from '../data/hcmRedAddressChallengesData';

const HcmRedAddress3DViewer = React.lazy(() =>
  import('./HcmRedAddress3DViewer').then((m) => ({ default: m.HcmRedAddress3DViewer }))
);

export interface PassportUserProfile {
  userId: string;
  userName: string;
  userUnit: string;
  userEmail?: string;
}

interface CompletionRecord {
  id: string;
  userId: string;
  userName: string;
  userUnit: string;
  siteId: string;
  siteName: string;
  checkinMethod: 'GPS' | 'QR_CODE' | 'DEMO_ONLINE';
  distanceMeters?: number;
  rating: number;
  review: string;
  quizScore: number;
  quizTotal: number;
  completedAt: string;
}

interface SummaryData {
  totalCheckins: number;
  totalParticipants: number;
  userCompletions: CompletionRecord[];
  siteStats: Record<string, { checkins: number; avgRating: number; reviewCount: number }>;
  leaderboard: Array<{
    userId: string;
    userName: string;
    userUnit: string;
    completedCount: number;
    totalQuizScore: number;
  }>;
  recentReviews: CompletionRecord[];
}

export interface HcmRedAddressPassportModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSiteId?: string | null;
  initialQrCode?: string | null;
  portalUser?: { uid?: string; displayName?: string | null; email?: string | null } | null;
}

const USER_STORAGE_KEY = 'hcm_red_passport_user_v1';
const LOCAL_COMPLETIONS_KEY = 'hcm_red_passport_completions_v1';

function loadSavedUser(): PassportUserProfile | null {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.userId && parsed?.userName) return parsed;
  } catch {
    // ignore
  }
  return null;
}

function loadLocalCompletions(userId: string): CompletionRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_COMPLETIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((r: CompletionRecord) => r.userId === userId);
  } catch {
    return [];
  }
}

function saveLocalCompletion(record: CompletionRecord): void {
  try {
    const raw = localStorage.getItem(LOCAL_COMPLETIONS_KEY);
    const list: CompletionRecord[] = raw ? JSON.parse(raw) : [];
    const idx = list.findIndex((r) => r.userId === record.userId && r.siteId === record.siteId);
    if (idx >= 0) list[idx] = record;
    else list.unshift(record);
    localStorage.setItem(LOCAL_COMPLETIONS_KEY, JSON.stringify(list.slice(0, 100)));
  } catch {
    // ignore
  }
}

export const HcmRedAddressPassportModal: React.FC<HcmRedAddressPassportModalProps> = ({
  isOpen,
  onClose,
  initialSiteId,
  initialQrCode,
  portalUser,
}) => {
  const [user, setUser] = useState<PassportUserProfile | null>(() => loadSavedUser());
  const [loginName, setLoginName] = useState('');
  const [loginUnit, setLoginUnit] = useState('Chi bộ / Khu phố — Phường Thủ Dầu Một');
  const [loginEmail, setLoginEmail] = useState('');

  const [activeTab, setActiveTab] = useState<'PASSPORT' | 'LEADERBOARD' | 'REVIEWS'>('PASSPORT');
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [localCompletions, setLocalCompletions] = useState<CompletionRecord[]>([]);

  // Active Challenge Wizard State
  const [selectedChallenge, setSelectedChallenge] = useState<RedAddressChallenge | null>(null);
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3 | 4>(1);
  const [viewing3DChallenge, setViewing3DChallenge] = useState<RedAddressChallenge | null>(null);

  // Step 1: Check-in state
  const [checkinMethod, setCheckinMethod] = useState<'GPS' | 'QR_CODE' | 'DEMO_ONLINE' | null>(null);
  const [gpsStatus, setGpsStatus] = useState('');
  const [gpsDistance, setGpsDistance] = useState<number | undefined>(undefined);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [qrInput, setQrInput] = useState('');
  const [qrError, setQrError] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);

  // Step 2: Rating & Review
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');

  // Step 3: Quiz
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [submittingCompletion, setSubmittingCompletion] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [lastCompletedRecord, setLastCompletedRecord] = useState<CompletionRecord | null>(null);

  // Sync Firebase/portal user automatically if logged into main portal
  useEffect(() => {
    if (!user && portalUser && (portalUser.displayName || portalUser.email)) {
      const autoProfile: PassportUserProfile = {
        userId: portalUser.uid || `email-${portalUser.email}`,
        userName: portalUser.displayName || String(portalUser.email).split('@')[0],
        userEmail: portalUser.email || undefined,
        userUnit: 'Công dân / Đảng viên Phường Thủ Dầu Một',
      };
      setUser(autoProfile);
      try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(autoProfile));
      } catch {
        // ignore
      }
    }
  }, [portalUser, user]);

  const fetchSummary = async (uid?: string) => {
    try {
      const qs = uid ? `?userId=${encodeURIComponent(uid)}` : '';
      const res = await fetch(`/api/red-passport/summary${qs}`);
      const json = await res.json();
      if (json?.success && json?.data) {
        setSummary(json.data);
      }
    } catch {
      // ignore offline
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    void fetchSummary(user?.userId);
    if (user?.userId) {
      setLocalCompletions(loadLocalCompletions(user.userId));
    }
  }, [isOpen, user?.userId]);

  // Handle QR deep-link (?passport_site=...&code=...)
  useEffect(() => {
    if (!isOpen || !initialSiteId) return;
    const ch = getChallengeBySiteId(initialSiteId);
    if (ch) {
      startChallenge(ch, initialQrCode || undefined);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialSiteId, initialQrCode]);

  const mergedCompletedMap = useMemo(() => {
    const map = new Map<string, CompletionRecord>();
    for (const r of localCompletions) map.set(r.siteId, r);
    for (const r of summary?.userCompletions || []) map.set(r.siteId, r);
    return map;
  }, [localCompletions, summary?.userCompletions]);

  const completedCount = mergedCompletedMap.size;
  const currentTier = getPassportTier(completedCount);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim()) return;
    const normalizedId =
      'u-' +
      `${loginName.trim().toLowerCase()}-${loginUnit.trim().toLowerCase()}`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '')
        .slice(0, 28);
    const profile: PassportUserProfile = {
      userId: normalizedId || `u-${Date.now()}`,
      userName: loginName.trim(),
      userUnit: loginUnit.trim() || 'Nhân dân Phường Thủ Dầu Một',
      userEmail: loginEmail.trim() || undefined,
    };
    setUser(profile);
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedChallenge(null);
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const startChallenge = (ch: RedAddressChallenge, prefilledQr?: string) => {
    setSelectedChallenge(ch);
    setWizardStep(1);
    setCheckinMethod(null);
    setGpsStatus('');
    setGpsDistance(undefined);
    setQrError('');
    setPhotoDataUrl(undefined);
    setRating(5);
    setReview('');
    setAnswers({});
    setQuizSubmitted(false);
    setSubmitError('');
    setLastCompletedRecord(null);

    if (prefilledQr && prefilledQr.trim().toUpperCase() === ch.qrCheckinCode.toUpperCase()) {
      setQrInput(prefilledQr.trim().toUpperCase());
      setCheckinMethod('QR_CODE');
      setGpsStatus(`Đã xác thực tự động bằng mã QR tại ${ch.site.name} (${ch.qrCheckinCode})!`);
    } else {
      setQrInput('');
    }
  };

  const handleGpsCheckin = () => {
    if (!selectedChallenge) return;
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('Trình duyệt không hỗ trợ định vị GPS. Bạn hãy dùng Mã QR dán tại điểm hoặc Check-in Trải nghiệm.');
      return;
    }
    setGpsLoading(true);
    setGpsStatus('Đang xác định vị trí GPS của bạn...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        const dist = haversineDistanceMeters(
          pos.coords.latitude,
          pos.coords.longitude,
          selectedChallenge.site.coords.lat,
          selectedChallenge.site.coords.lng
        );
        setGpsDistance(dist);
        if (dist <= selectedChallenge.gpsRadiusMeters) {
          setCheckinMethod('GPS');
          setGpsStatus(`Xác thực GPS thành công! Bạn đang ở ngay tại di tích (cách tâm ${dist}m).`);
        } else {
          setGpsStatus(
            `Bạn đang cách "${selectedChallenge.site.name}" khoảng ${
              dist >= 1000 ? `${(dist / 1000).toFixed(1)} km` : `${dist} m`
            } (yêu cầu ≤ ${selectedChallenge.gpsRadiusMeters}m). Nếu đứng trong nhà yếu GPS, hãy nhập mã QR tại điểm hoặc chọn Chế độ Trải nghiệm Online.`
          );
        }
      },
      () => {
        setGpsLoading(false);
        setGpsStatus('Không lấy được quyền GPS. Bạn có thể nhập mã QR dán tại điểm hoặc chọn Check-in Trải nghiệm Online.');
      },
      { enableHighAccuracy: true, timeout: 9000 }
    );
  };

  const handleQrVerify = () => {
    if (!selectedChallenge) return;
    const entered = qrInput.trim().toUpperCase();
    if (!entered) {
      setQrError('Vui lòng nhập mã QR in trên bảng tại di tích.');
      return;
    }
    if (entered === selectedChallenge.qrCheckinCode.toUpperCase()) {
      setQrError('');
      setCheckinMethod('QR_CODE');
      setGpsStatus(`Xác thực mã QR "${entered}" thành công!`);
    } else {
      setQrError(`Mã không khớp. Mã chuẩn của điểm này có dạng ${selectedChallenge.qrCheckinCode}.`);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 480;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setPhotoDataUrl(canvas.toDataURL('image/jpeg', 0.72));
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const quizScore = useMemo(() => {
    if (!selectedChallenge) return 0;
    return selectedChallenge.questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
  }, [selectedChallenge, answers]);

  const allQuestionsAnswered = Boolean(
    selectedChallenge && selectedChallenge.questions.every((q) => typeof answers[q.id] === 'number')
  );

  const handleSubmitQuizAndComplete = async () => {
    if (!selectedChallenge || !user) return;
    setQuizSubmitted(true);
    setSubmitError('');

    if (quizScore < 2) {
      return;
    }

    setSubmittingCompletion(true);
    const payload = {
      userId: user.userId,
      userName: user.userName,
      userEmail: user.userEmail,
      userUnit: user.userUnit,
      siteId: selectedChallenge.siteId,
      siteName: selectedChallenge.site.name,
      checkinMethod: checkinMethod || 'DEMO_ONLINE',
      distanceMeters: gpsDistance,
      rating,
      review: review.trim() || `Đã tham quan và hoàn thành thử thách tìm hiểu tại ${selectedChallenge.site.name}.`,
      quizScore,
      quizTotal: selectedChallenge.questions.length,
      photoDataUrl,
    };

    try {
      const res = await fetch('/api/red-passport/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (json?.success && json?.data?.record) {
        const rec = json.data.record as CompletionRecord;
        saveLocalCompletion(rec);
        setLocalCompletions(loadLocalCompletions(user.userId));
        if (json.data.summary) setSummary(json.data.summary);
        setLastCompletedRecord(rec);
        setWizardStep(4);
      } else {
        setSubmitError(json?.error || 'Không thể lưu kết quả lúc này.');
      }
    } catch {
      // Offline resilient save
      const fallbackRec: CompletionRecord = {
        id: `local-${Date.now()}`,
        userId: user.userId,
        userName: user.userName,
        userUnit: user.userUnit,
        siteId: selectedChallenge.siteId,
        siteName: selectedChallenge.site.name,
        checkinMethod: checkinMethod || 'DEMO_ONLINE',
        distanceMeters: gpsDistance,
        rating,
        review: payload.review,
        quizScore,
        quizTotal: selectedChallenge.questions.length,
        completedAt: new Date().toISOString(),
      };
      saveLocalCompletion(fallbackRec);
      setLocalCompletions(loadLocalCompletions(user.userId));
      setLastCompletedRecord(fallbackRec);
      setWizardStep(4);
    } finally {
      setSubmittingCompletion(false);
    }
  };

  const handlePrintSiteQrPoster = async (ch: RedAddressChallenge) => {
    try {
      const url = `${window.location.origin}/?passport_site=${encodeURIComponent(ch.siteId)}&code=${encodeURIComponent(
        ch.qrCheckinCode
      )}`;
      const qrDataUrl = await QRCode.toDataURL(url, { width: 320, margin: 2 });
      const win = window.open('', '_blank', 'width=820,height=980');
      if (!win) return;
      win.document.write(`<!doctype html><html lang="vi"><head><meta charset="utf-8"/><title>QR Check-in ${ch.site.name}</title>
        <style>body{font-family:'Noto Serif','Times New Roman',serif;padding:36px;text-align:center;color:#1e293b}
        .frame{border:6px double #991b1b;border-radius:24px;padding:32px;max-width:640px;margin:0 auto;background:#fffdf7}
        .badge{display:inline-block;background:#991b1b;color:#fde68a;padding:6px 18px;border-radius:999px;font-weight:bold;font-size:13px;letter-spacing:1px}
        h1{color:#7f1d1d;font-size:26px;margin:16px 0 8px}
        .code{font-family:monospace;font-size:22px;font-weight:900;color:#991b1b;background:#fef3c7;display:inline-block;padding:8px 20px;border-radius:12px;border:2px dashed #b45309;margin-top:10px}
        </style></head><body><div class="frame">
        <div class="badge">HỘ CHIẾU ĐỊA CHỈ ĐỎ · PHƯỜNG THỦ DẦU MỘT — TP.HCM</div>
        <h1>${ch.site.name}</h1>
        <p style="font-size:14px;color:#475569">${ch.site.address}</p>
        <img src="${qrDataUrl}" alt="QR Check-in" style="width:280px;height:280px;margin:16px auto;display:block;border:4px solid #fde68a;border-radius:16px"/>
        <p style="font-size:15px;font-weight:bold">Quét mã QR bằng điện thoại để Check-in, Đánh giá &amp; Trả lời 3 câu hỏi nhận con dấu điện tử!</p>
        <div class="code">MÃ XÁC THỰC: ${ch.qrCheckinCode}</div>
        <p style="font-size:12px;color:#64748b;margin-top:18px">Cổng Không Gian Văn Hóa Hồ Chí Minh — Phường Thủ Dầu Một, TP. Hồ Chí Minh</p>
        </div><script>window.onload=function(){window.print();}</script></body></html>`);
      win.document.close();
    } catch {
      // ignore
    }
  };

  const handlePrintPassportCertificate = () => {
    if (!user) return;
    const completedNames = Array.from(mergedCompletedMap.values()).map((r) => r.siteName);
    const win = window.open('', '_blank', 'width=920,height=700');
    if (!win) return;
    win.document.write(`<!doctype html><html lang="vi"><head><meta charset="utf-8"/><title>Chứng nhận Hộ chiếu Địa chỉ Đỏ</title>
      <style>body{font-family:'Noto Serif','Times New Roman',serif;padding:32px;background:#fffdf5;color:#1e293b}
      .cert{border:8px double #991b1b;border-radius:20px;padding:36px 44px;max-width:780px;margin:0 auto;text-align:center;background:#fff}
      .top{font-size:13px;font-weight:bold;color:#991b1b;letter-spacing:1.5px;text-transform:uppercase}
      h1{font-size:30px;color:#7f1d1d;margin:14px 0 6px}
      .name{font-size:28px;font-weight:bold;color:#b45309;margin:12px 0 4px}
      .tier{display:inline-block;background:#991b1b;color:#fde68a;padding:6px 18px;border-radius:999px;font-size:14px;font-weight:bold;margin:10px 0}
      ul{text-align:left;max-width:560px;margin:16px auto;font-size:13px;line-height:1.6}
      </style></head><body><div class="cert">
      <div class="top">KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH · PHƯỜNG THỦ DẦU MỘT — TP. HỒ CHÍ MINH</div>
      <h1>GIẤY CHỨNG NHẬN HÀNH TRÌNH ĐỊA CHỈ ĐỎ</h1>
      <p>Trân trọng ghi nhận và biểu dương:</p>
      <div class="name">${user.userName}</div>
      <div style="font-size:14px;color:#475569">${user.userUnit}</div>
      <div class="tier">Danh hiệu: ${currentTier.title} (${completedCount}/${RED_ADDRESS_CHALLENGES.length} Địa chỉ đỏ)</div>
      <p style="font-size:14px;margin-top:12px">Đã tích cực tham gia tham quan thực địa, check-in, đóng góp cảm nghĩ và hoàn thành xuất sắc bộ câu hỏi tìm hiểu tại các địa chỉ đỏ tiêu biểu:</p>
      <ul>${completedNames.map((n) => `<li>✓ ${n}</li>`).join('')}</ul>
      <p style="font-size:12px;color:#64748b;margin-top:20px">Ngày cấp: ${new Date().toLocaleDateString('vi-VN')} · Xác thực điện tử trên Cổng KGVH Hồ Chí Minh Phường Thủ Dầu Một</p>
      </div><script>window.onload=function(){window.print();}</script></body></html>`);
    win.document.close();
  };

  return (
    <div className="fixed inset-0 z-[120] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="bg-[#FFFDF8] w-full max-w-5xl max-h-[92vh] rounded-3xl border-2 border-amber-300 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B45309] text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-amber-300/20 border border-amber-300/50 flex items-center justify-center flex-shrink-0">
              <Compass className="w-6 h-6 text-amber-200" />
            </div>
            <div className="min-w-0">
              <div className="text-[10.5px] font-black uppercase tracking-widest text-amber-200">
                Hộ Chiếu Địa Chỉ Đỏ · Thử Thách Về Nguồn Đất Thủ
              </div>
              <h2 className="font-serif text-base sm:text-xl font-black truncate">
                Tham quan · Check-in · Đánh giá · Trả lời Câu hỏi ({RED_ADDRESS_CHALLENGES.length} Di tích)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer flex-shrink-0"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Gate 1: User Login */}
          {!user ? (
            <div className="max-w-lg mx-auto my-6 rounded-3xl bg-white border-2 border-amber-200 p-6 shadow-sm space-y-4">
              <div className="text-center space-y-1.5">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-rose-100 text-rose-800">
                  <LogIn className="w-6 h-6" />
                </span>
                <h3 className="font-serif text-xl font-black text-rose-950">
                  Đăng nhập để mở Hộ chiếu Địa chỉ Đỏ
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Hệ thống lưu tiến độ check-in, con dấu điện tử từng di tích, điểm thi đua đơn vị và tự động cấp Giấy chứng nhận Về nguồn cho bạn.
                </p>
              </div>
              <form onSubmit={handleLoginSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Họ và tên *</label>
                  <input
                    required
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Văn An"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Chi bộ / Trường học / Khu phố / Đơn vị *</label>
                  <input
                    required
                    value={loginUnit}
                    onChange={(e) => setLoginUnit(e.target.value)}
                    placeholder="Ví dụ: Chi bộ Khu phố 1 / Đoàn TN / Trường THCS..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Email (không bắt buộc)</label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="email@donvi.vn"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-700 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8B1E2E] to-[#B45309] text-amber-100 font-black text-sm hover:brightness-110 cursor-pointer shadow"
                >
                  Mở Hộ chiếu Địa chỉ Đỏ ngay →
                </button>
              </form>
            </div>
          ) : selectedChallenge ? (
            /* 4-STEP CHALLENGE WIZARD */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-amber-200">
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedChallenge(null)}
                    className="text-xs font-bold text-rose-800 hover:underline cursor-pointer mb-1"
                  >
                    ← Quay lại danh sách {RED_ADDRESS_CHALLENGES.length} Địa chỉ đỏ
                  </button>
                  <h3 className="font-serif text-lg sm:text-xl font-black text-rose-950">
                    {selectedChallenge.site.name}
                  </h3>
                  <p className="text-xs text-slate-600 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-700" />
                    <span>{selectedChallenge.site.address}</span>
                  </p>
                </div>

                {/* 4-Step Indicator */}
                <div className="flex items-center gap-1.5 text-[11px] font-bold">
                  {[
                    { s: 1, label: '1. Check-in' },
                    { s: 2, label: '2. Đánh giá' },
                    { s: 3, label: '3. Câu hỏi' },
                    { s: 4, label: '4. Đóng dấu' },
                  ].map((item) => (
                    <span
                      key={item.s}
                      className={`px-2.5 py-1 rounded-full border ${
                        wizardStep === item.s
                          ? 'bg-rose-900 text-amber-200 border-rose-900'
                          : wizardStep > item.s
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* STEP 1: CHECK-IN */}
              {wizardStep === 1 && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-amber-950">
                    <div>
                      <strong>Nhiệm vụ thử thách:</strong> {selectedChallenge.missionSummary}
                    </div>
                    <button
                      type="button"
                      onClick={() => setViewing3DChallenge(selectedChallenge)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900 text-amber-200 text-xs font-bold hover:brightness-110 cursor-pointer flex-shrink-0"
                    >
                      <Box className="w-3.5 h-3.5" />
                      <span>Xem Sa bàn 3D 360°</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Option A: GPS */}
                    <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
                      <div className="text-xs font-black text-rose-950 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-rose-700" />
                        <span>Cách 1: Check-in GPS thực địa</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Xác thực tự động khi bạn đang đứng trong bán kính {selectedChallenge.gpsRadiusMeters}m quanh di tích.
                      </p>
                      <button
                        type="button"
                        onClick={handleGpsCheckin}
                        disabled={gpsLoading}
                        className="w-full py-2 rounded-xl bg-rose-900 text-amber-200 text-xs font-bold hover:brightness-110 cursor-pointer disabled:opacity-60"
                      >
                        {gpsLoading ? 'Đang định vị GPS...' : '📍 Xác thực GPS ngay'}
                      </button>
                    </div>

                    {/* Option B: QR Code at Site */}
                    <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
                      <div className="text-xs font-black text-indigo-950 flex items-center gap-1.5">
                        <QrCode className="w-4 h-4 text-indigo-700" />
                        <span>Cách 2: Mã QR dán tại di tích</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Nhập mã in dưới bảng QR tại cổng di tích (VD: <code>{selectedChallenge.qrCheckinCode}</code>).
                      </p>
                      <div className="flex gap-1.5">
                        <input
                          value={qrInput}
                          onChange={(e) => setQrInput(e.target.value)}
                          placeholder={selectedChallenge.qrCheckinCode}
                          className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs uppercase font-mono"
                        />
                        <button
                          type="button"
                          onClick={handleQrVerify}
                          className="px-3 py-1.5 rounded-lg bg-indigo-900 text-white text-xs font-bold cursor-pointer"
                        >
                          Xác nhận
                        </button>
                      </div>
                      {qrError && <p className="text-[11px] text-rose-700 font-semibold">{qrError}</p>}
                    </div>

                    {/* Option C: Online Demo Mode */}
                    <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
                      <div className="text-xs font-black text-emerald-950 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-emerald-700" />
                        <span>Cách 3: Trải nghiệm Online / Demo</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Dành cho tham quan số từ xa hoặc kiểm thử nhanh luồng thử thách ngay trên máy.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setCheckinMethod('DEMO_ONLINE');
                          setGpsStatus('Đã check-in theo chế độ Tham quan số / Trải nghiệm Online!');
                        }}
                        className="w-full py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 cursor-pointer"
                      >
                        ✨ Check-in Trải nghiệm Online
                      </button>
                    </div>
                  </div>

                  {gpsStatus && (
                    <div
                      className={`rounded-xl p-3 text-xs font-semibold border ${
                        checkinMethod
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-amber-50 border-amber-300 text-amber-900'
                      }`}
                    >
                      {checkinMethod ? '✓ ' : 'ℹ️ '}
                      {gpsStatus}
                    </div>
                  )}

                  {/* Optional Check-in Photo */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Camera className="w-5 h-5 text-slate-600" />
                      <div>
                        <div className="text-xs font-bold text-slate-800">Ảnh kỷ niệm Check-in (tùy chọn)</div>
                        <div className="text-[11px] text-slate-500">Chụp hoặc tải 1 ảnh tại địa chỉ đỏ để lưu vào hộ chiếu.</div>
                      </div>
                    </div>
                    <label className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer">
                      <span>{photoDataUrl ? 'Đổi ảnh khác' : 'Chọn / Chụp ảnh'}</span>
                      <input type="file" accept="image/*" capture="environment" onChange={handlePhotoUpload} className="hidden" />
                    </label>
                    {photoDataUrl && (
                      <img src={photoDataUrl} alt="Check-in preview" className="w-20 h-20 rounded-xl object-cover border border-amber-300" />
                    )}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={!checkinMethod}
                      onClick={() => setWizardStep(2)}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B1E2E] to-[#B45309] text-amber-100 font-black text-xs sm:text-sm cursor-pointer disabled:opacity-40"
                    >
                      Tiếp tục Bước 2: Đánh giá trải nghiệm →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: RATING & REVIEW */}
              {wizardStep === 2 && (
                <div className="max-w-2xl mx-auto space-y-4">
                  <div className="rounded-2xl bg-white border border-amber-200 p-5 space-y-4 text-center">
                    <div className="text-xs font-black uppercase tracking-wider text-rose-900">
                      Bước 2 · Đánh giá chất lượng không gian &amp; trải nghiệm tham quan
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1.5 cursor-pointer transition-transform hover:scale-110"
                          aria-label={`${star} sao`}
                        >
                          <Star
                            className={`w-9 h-9 ${
                              star <= rating ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <div className="text-sm font-bold text-amber-900">
                      {rating === 5
                        ? 'Tuyệt vời · Rất trang trọng & ý nghĩa (5/5 sao)'
                        : rating === 4
                        ? 'Tốt · Trải nghiệm đáng nhớ (4/5 sao)'
                        : rating === 3
                        ? 'Khá · Cần bổ sung thêm tư liệu (3/5 sao)'
                        : `Đánh giá ${rating}/5 sao — Cảm ơn góp ý của bạn`}
                    </div>
                    <div className="text-left">
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Cảm nghĩ hoặc góp ý của bạn về địa chỉ đỏ này:
                      </label>
                      <textarea
                        rows={3}
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        placeholder="Chia sẻ cảm xúc khi đến tham quan, điều bạn ấn tượng nhất hoặc đề xuất cải thiện cho Ban Quản lý..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setWizardStep(1)}
                      className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      ← Quay lại
                    </button>
                    <button
                      type="button"
                      onClick={() => setWizardStep(3)}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B1E2E] to-[#B45309] text-amber-100 font-black text-xs sm:text-sm cursor-pointer"
                    >
                      Tiếp tục Bước 3: Trả lời 3 Câu hỏi →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: 3 QUIZ QUESTIONS */}
              {wizardStep === 3 && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-3.5 text-xs text-indigo-950 font-semibold">
                    📝 Trả lời đúng tối thiểu <strong>2/3 câu hỏi</strong> gắn với địa chỉ đỏ <strong>{selectedChallenge.site.name}</strong> để đóng dấu hoàn thành thử thách!
                  </div>

                  {selectedChallenge.questions.map((q, qIdx) => {
                    const chosen = answers[q.id];
                    return (
                      <div key={q.id} className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
                        <div className="text-xs sm:text-sm font-black text-slate-900">
                          Câu {qIdx + 1}: {q.question}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const isSelected = chosen === oIdx;
                            const isCorrect = oIdx === q.correctIndex;
                            let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-amber-50';
                            if (quizSubmitted) {
                              if (isCorrect) cls = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold';
                              else if (isSelected && !isCorrect) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                            } else if (isSelected) {
                              cls = 'bg-rose-900 text-amber-100 border-rose-900 font-bold';
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={quizSubmitted && quizScore >= 2}
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                                className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition cursor-pointer ${cls}`}
                              >
                                <span className="font-black mr-1.5">{String.fromCharCode(65 + oIdx)}.</span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {quizSubmitted && (
                          <div className="text-[11px] bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-amber-950">
                            💡 <strong>Giải thích:</strong> {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {quizSubmitted && quizScore < 2 && (
                    <div className="rounded-2xl bg-rose-50 border border-rose-300 p-4 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-900">
                      <span>
                        Bạn đạt <strong>{quizScore}/3 câu đúng</strong> (cần tối thiểu 2/3). Hãy xem lại phần giải thích lịch sử và thử lại nhé!
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setQuizSubmitted(false);
                          setAnswers({});
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-800 text-white font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Làm lại câu hỏi</span>
                      </button>
                    </div>
                  )}

                  {submitError && (
                    <div className="rounded-xl bg-rose-50 border border-rose-300 p-3 text-xs font-bold text-rose-900">
                      {submitError}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setWizardStep(2)}
                      className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      ← Quay lại
                    </button>
                    <button
                      type="button"
                      disabled={!allQuestionsAnswered || submittingCompletion}
                      onClick={() => void handleSubmitQuizAndComplete()}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-900 text-white font-black text-xs sm:text-sm cursor-pointer disabled:opacity-40"
                    >
                      {submittingCompletion ? 'Đang đóng dấu Hộ chiếu...' : '✓ Nộp bài & Đóng dấu Hoàn thành Thử thách'}
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: CELEBRATION STAMP */}
              {wizardStep === 4 && lastCompletedRecord && (
                <div className="max-w-xl mx-auto text-center rounded-3xl bg-gradient-to-br from-amber-50 via-white to-rose-50 border-2 border-amber-400 p-6 space-y-4 shadow-md">
                  <div
                    className="mx-auto w-36 h-36 rounded-full border-4 border-dashed flex flex-col items-center justify-center p-3 rotate-[-8deg] shadow-inner bg-white"
                    style={{ borderColor: selectedChallenge.stampColor, color: selectedChallenge.stampColor }}
                  >
                    <ShieldCheck className="w-8 h-8 mb-1" />
                    <div className="text-[10px] font-black uppercase leading-tight">
                      {selectedChallenge.stampLabel}
                    </div>
                    <div className="text-[9px] font-bold mt-1">ĐÃ HOÀN THÀNH</div>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-serif text-2xl font-black text-rose-950">
                      Chúc mừng {user.userName}!
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700">
                      Bạn đã hoàn thành trọn vẹn thử thách tại <strong>{selectedChallenge.site.name}</strong> ({lastCompletedRecord.quizScore}/{lastCompletedRecord.quizTotal} câu đúng · {lastCompletedRecord.rating}/5 sao).
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-900 text-amber-200 text-xs font-black">
                    <Trophy className="w-4 h-4" />
                    <span>
                      Hộ chiếu của bạn: {completedCount}/{RED_ADDRESS_CHALLENGES.length} Địa chỉ đỏ · {currentTier.title}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handlePrintPassportCertificate}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>In Giấy Chứng nhận A4</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedChallenge(null)}
                      className="px-4 py-2.5 rounded-xl bg-rose-900 text-amber-100 text-xs font-bold hover:brightness-110 cursor-pointer"
                    >
                      Chinh phục Địa chỉ đỏ tiếp theo →
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* MAIN PASSPORT DASHBOARD */
            <div className="space-y-4">
              {/* User Passport Summary Card */}
              <div className="rounded-3xl bg-gradient-to-br from-rose-950 via-[#7F1D1D] to-[#92400E] text-white p-5 space-y-3 shadow">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold text-amber-200 uppercase tracking-wider">
                      Công dân sở hữu Hộ chiếu Địa chỉ Đỏ
                    </div>
                    <div className="font-serif text-xl font-black">{user.userName}</div>
                    <div className="text-xs text-amber-100/90">{user.userUnit}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-black border ${currentTier.badgeColor}`}>
                      🏅 {currentTier.title}
                    </span>
                    {completedCount >= 1 && (
                      <button
                        type="button"
                        onClick={handlePrintPassportCertificate}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 text-rose-950 text-xs font-black hover:bg-amber-300 cursor-pointer"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>In Chứng nhận</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
                      title="Đổi tài khoản"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Đổi người</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-100">
                    <span>Tiến độ chinh phục Địa chỉ đỏ</span>
                    <span>
                      {completedCount} / {RED_ADDRESS_CHALLENGES.length} điểm ({Math.round((completedCount / RED_ADDRESS_CHALLENGES.length) * 100)}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-black/30 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-300 to-emerald-400 transition-all duration-500"
                      style={{ width: `${Math.max(4, (completedCount / RED_ADDRESS_CHALLENGES.length) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Sub Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'PASSPORT', label: `🗺️ ${RED_ADDRESS_CHALLENGES.length} Địa chỉ đỏ`, icon: MapPin },
                  { id: 'LEADERBOARD', label: `🏆 Bảng xếp hạng (${summary?.totalParticipants || 0})`, icon: Trophy },
                  { id: 'REVIEWS', label: `💬 Cảm nghĩ cộng đồng (${summary?.totalCheckins || 0})`, icon: Users },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black cursor-pointer transition ${
                      activeTab === tab.id
                        ? 'bg-rose-900 text-amber-200 shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-rose-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'PASSPORT' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {RED_ADDRESS_CHALLENGES.map((ch) => {
                    const done = mergedCompletedMap.get(ch.siteId);
                    const stats = summary?.siteStats?.[ch.siteId];
                    return (
                      <div
                        key={ch.siteId}
                        className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition ${
                          done
                            ? 'bg-emerald-50/70 border-emerald-300 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-amber-400'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                              {ch.qrCheckinCode}
                            </span>
                            {done ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-black">
                                <CheckCircle2 className="w-3 h-3" />
                                ĐÃ ĐÓNG DẤU
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                                Chưa check-in
                              </span>
                            )}
                          </div>
                          <h4 className="font-serif text-sm font-black text-slate-900 leading-snug">
                            {ch.site.name}
                          </h4>
                          <p className="text-[11px] text-slate-500 line-clamp-1">📍 {ch.site.address}</p>
                          <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600 pt-0.5">
                            <span className="inline-flex items-center gap-0.5 text-amber-700">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                              {stats ? `${stats.avgRating}/5` : '5.0/5'}
                            </span>
                            <span>👥 {stats?.checkins || 0} lượt check-in</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => startChallenge(ch)}
                            className={`flex-1 py-2 rounded-xl text-xs font-black cursor-pointer ${
                              done
                                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                                : 'bg-rose-900 text-amber-200 hover:brightness-110'
                            }`}
                          >
                            {done ? 'Xem / Làm lại' : 'Bắt đầu Thử thách →'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setViewing3DChallenge(ch)}
                            title="Xem Sa bàn Kiến trúc 3D 360°"
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-black hover:bg-indigo-100 cursor-pointer"
                          >
                            <Box className="w-3.5 h-3.5" />
                            <span>3D</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handlePrintSiteQrPoster(ch)}
                            title="In tờ mã QR dán tại địa chỉ đỏ này"
                            className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100 cursor-pointer"
                          >
                            <QrCode className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'LEADERBOARD' && (
                <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 font-black text-xs sm:text-sm text-rose-950">
                    🏆 Bảng Vàng Công dân &amp; Đơn vị Chinh phục Địa chỉ Đỏ
                  </div>
                  <div className="divide-y divide-slate-100">
                    {(summary?.leaderboard || []).map((row, idx) => (
                      <div key={row.userId} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center font-black ${
                              idx === 0
                                ? 'bg-amber-400 text-rose-950'
                                : idx === 1
                                ? 'bg-slate-200 text-slate-800'
                                : idx === 2
                                ? 'bg-amber-200 text-amber-950'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <div>
                            <div className="font-black text-slate-900">{row.userName}</div>
                            <div className="text-[11px] text-slate-500">{row.userUnit}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-black text-rose-900">{row.completedCount} Địa chỉ đỏ</div>
                          <div className="text-[11px] text-emerald-700">Tổng điểm: {row.totalQuizScore}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'REVIEWS' && (
                <div className="space-y-2.5">
                  {(summary?.recentReviews || []).map((rev) => (
                    <div key={rev.id} className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="font-black text-slate-900">
                          {rev.userName} <span className="font-normal text-slate-500">· {rev.userUnit}</span>
                        </div>
                        <span className="text-amber-600 font-bold">
                          {'★'.repeat(rev.rating)} ({rev.rating}/5)
                        </span>
                      </div>
                      <div className="text-[11px] font-bold text-rose-800">📍 {rev.siteName}</div>
                      {rev.review && <p className="text-xs text-slate-700 italic">“{rev.review}”</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {viewing3DChallenge && (
        <React.Suspense fallback={null}>
          <HcmRedAddress3DViewer
            challenge={viewing3DChallenge}
            onClose={() => setViewing3DChallenge(null)}
            onStartCheckin={() => {
              const target = viewing3DChallenge;
              setViewing3DChallenge(null);
              if (!selectedChallenge || selectedChallenge.siteId !== target.siteId) {
                startChallenge(target);
              }
            }}
          />
        </React.Suspense>
      )}
    </div>
  );
};

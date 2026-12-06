import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import { hcmVisitorService, type VisitorStats } from './services/hcmVisitorService';
import { formatFirebaseUser, logoutUser } from './services/hcmAuthService';
import { isKnownAdminEmail } from './services/adminConfig';
import { getHcmAuthToken, hcmAdminLogout, setHcmAuthToken } from './hcmSpaceClient';
import { type HistoricalSpeechAudio, HISTORICAL_SPEECHES_AUDIO } from './data/hcmMultimediaData';

export interface CurrentUser {
  id: string;
  name: string;
  role: 'ADMIN' | 'EDITOR' | 'VIEWER' | 'CITIZEN';
  unit: string;
  phone?: string;
  email?: string;
  photoURL?: string;
  khuPho?: string;
  affiliation?: 'Đảng viên' | 'Đoàn viên' | 'Hội viên' | 'Nhân dân' | 'Thanh niên' | 'Quản trị viên';
  registeredAt?: string;
  lastVisitedSection?: string;
  lastVisitedStageId?: string;
  lastVisitedTitle?: string;
  lastVisitedAt?: string;
  completedStages?: string[];
  studyTimeMinutes?: number;
  quizScores?: number[];
  memorizedQuotes?: string[];
  savedExhibits?: string[];
  completedTours?: string[];
  lastActiveAt?: string;
}

interface AppContextType {
  currentUser: CurrentUser;
  setCurrentUser: React.Dispatch<React.SetStateAction<CurrentUser>>;
  updateCitizenProgress: (section: string, stageId?: string, title?: string) => void;
  markStageCompleted: (stageId: string) => void;
  logout: () => void;
  visitorStats: VisitorStats;
  activeSpeech: HistoricalSpeechAudio | null;
  setActiveSpeech: React.Dispatch<React.SetStateAction<HistoricalSpeechAudio | null>>;
  isGlobalAudioPlaying: boolean;
  setIsGlobalAudioPlaying: React.Dispatch<React.SetStateAction<boolean>>;
}

// Xác định quản trị: chỉ tin vai trò ADMIN kèm token máy chủ, hoặc email nằm trong
// danh sách VITE_ADMIN_EMAILS (email do Firebase xác minh). Không còn email cứng trong mã.
export function isUserAdminAccount(user?: CurrentUser | null): boolean {
  if (!user) return false;
  if (user.role === 'ADMIN' && Boolean(getHcmAuthToken())) return true;
  return isKnownAdminEmail(user.email);
}

const defaultUser: CurrentUser = {
  id: 'usr-viewer',
  name: 'Độc giả',
  role: 'VIEWER',
  unit: 'Cộng đồng',
  completedStages: [],
};

const defaultStats: VisitorStats = {
  onlineCount: 1,
  todayVisits: 8,
  thisMonthVisits: 8,
  totalVisits: 8,
};

const AppContext = createContext<AppContextType>({
  currentUser: defaultUser,
  setCurrentUser: () => {},
  updateCitizenProgress: () => {},
  markStageCompleted: () => {},
  logout: () => {},
  visitorStats: defaultStats,
  activeSpeech: null,
  setActiveSpeech: () => {},
  isGlobalAudioPlaying: false,
  setIsGlobalAudioPlaying: () => {},
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSpeech, setActiveSpeech] = useState<HistoricalSpeechAudio | null>(null);
  const [isGlobalAudioPlaying, setIsGlobalAudioPlaying] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<CurrentUser>(() => {
    try {
      const saved = localStorage.getItem('hcm_logged_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.role && parsed.role !== 'VIEWER') {
          // Không giữ quyền quản trị khi không kèm token hợp lệ hoặc email cấu hình
          if ((parsed.role === 'ADMIN' || parsed.role === 'EDITOR') && !isUserAdminAccount(parsed) && !getHcmAuthToken()) {
            parsed.role = 'CITIZEN';
          }
          if (parsed.role === 'ADMIN') {
            parsed.unit = 'Ban Quản trị Không gian Văn hóa HCM · Phường Thủ Dầu Một';
            parsed.affiliation = 'Quản trị viên';
          }
          return parsed;
        }
      }
    } catch {}
    return defaultUser;
  });

  // =========================================================================
  // XÁC MINH PHIÊN MÁY CHỦ KHI MỞ TRANG (/auth/me)
  // Có token trong localStorage -> hỏi máy chủ phiên còn hiệu lực không.
  // Hết hạn / sai -> xóa token và hạ quyền. Không tin vai trò tự khai báo.
  // =========================================================================
  useEffect(() => {
    const token = getHcmAuthToken();
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/hcm-space/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json().catch(() => null);
        const actor = json?.data;
        if (cancelled) return;
        if (!res.ok || !actor || actor.provider === 'guest' || !actor.email) {
          // Token không còn hiệu lực: đăng xuất khỏi phiên quản trị
          setHcmAuthToken('');
          setCurrentUser((prev) =>
            prev.role === 'ADMIN'
              ? { ...defaultUser, lastVisitedSection: prev.lastVisitedSection }
              : prev
          );
          return;
        }
        // Máy chủ xác minh xong: cập nhật vai trò theo dữ liệu máy chủ
        const serverRole = String(actor.role || 'viewer').toLowerCase();
        if (serverRole === 'admin' || serverRole === 'editor' || serverRole === 'verifier' || serverRole === 'approver') {
          const mappedRole: CurrentUser['role'] = serverRole === 'admin' ? 'ADMIN' : 'EDITOR';
          setCurrentUser((prev) => ({
            ...prev,
            name: actor.name || prev.name,
            email: actor.email,
            role: mappedRole,
            unit:
              mappedRole === 'ADMIN'
                ? 'Ban Quản trị Không gian Văn hóa HCM · Phường Thủ Dầu Một'
                : 'Ban Biên tập & Thẩm định',
            affiliation: mappedRole === 'ADMIN' ? 'Quản trị viên' : prev.affiliation,
          }));
        }
      } catch {
        /* Máy chủ không phản hồi: giữ nguyên trạng thái hiện tại */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Tự động ghi nhớ chuyên mục và chặng người dân đang theo dõi
  const updateCitizenProgress = useCallback((section: string, stageId?: string, title?: string) => {
    setCurrentUser((prev) => {
      if (
        prev.lastVisitedSection === section &&
        (!stageId || prev.lastVisitedStageId === stageId) &&
        (!title || prev.lastVisitedTitle === title)
      ) {
        return prev;
      }

      const updated: CurrentUser = {
        ...prev,
        lastVisitedSection: section,
        lastVisitedStageId: stageId || prev.lastVisitedStageId,
        lastVisitedTitle: title || prev.lastVisitedTitle,
        lastVisitedAt: new Date().toISOString(),
      };
      try {
        localStorage.setItem('hcm_logged_user', JSON.stringify(updated));
        // Ghi thêm vào profile riêng của người dân
        if (updated.id && updated.id !== 'usr-viewer') {
          localStorage.setItem(`hcm_citizen_resume_${updated.id}`, JSON.stringify({
            lastVisitedSection: section,
            lastVisitedStageId: stageId || prev.lastVisitedStageId,
            lastVisitedTitle: title || prev.lastVisitedTitle,
            lastVisitedAt: updated.lastVisitedAt,
            completedStages: updated.completedStages || [],
          }));
        }
      } catch {}
      return updated;
    });
  }, []);

  // Đánh dấu người dân đã hoàn thành một chặng cuộc đời Bác
  const markStageCompleted = useCallback((stageId: string) => {
    setCurrentUser((prev) => {
      const currentCompleted = prev.completedStages || [];
      if (currentCompleted.includes(stageId)) return prev;
      const updatedStages = [...currentCompleted, stageId];
      const updated: CurrentUser = {
        ...prev,
        completedStages: updatedStages,
      };
      try {
        localStorage.setItem('hcm_logged_user', JSON.stringify(updated));
        if (updated.id && updated.id !== 'usr-viewer') {
          localStorage.setItem(`hcm_citizen_resume_${updated.id}`, JSON.stringify({
            lastVisitedSection: updated.lastVisitedSection,
            lastVisitedStageId: updated.lastVisitedStageId,
            lastVisitedTitle: updated.lastVisitedTitle,
            lastVisitedAt: updated.lastVisitedAt,
            completedStages: updatedStages,
          }));
        }
      } catch {}
      return updated;
    });
  }, []);

  const [visitorStats, setVisitorStats] = useState<VisitorStats>(() => hcmVisitorService.getStats());

  useEffect(() => {
    hcmVisitorService.initSession();
    const unsubscribeStats = hcmVisitorService.subscribe((stats) => {
      setVisitorStats(stats);
    });

    // Lắng nghe trạng thái đăng nhập Firebase Auth tự động
    const unsubscribeAuth = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        // Chỉ cập nhật nếu người dùng chưa đăng nhập hoặc đang là tài khoản Google này
        setCurrentUser((prev) => {
          if (prev.role === 'ADMIN' || prev.role === 'EDITOR') {
            return prev; // Giữ nguyên quyền quản trị nếu đang đăng nhập quản trị
          }
          const formatted = formatFirebaseUser(fbUser);
          try {
            localStorage.setItem('hcm_logged_user', JSON.stringify(formatted));
          } catch {}
          return formatted;
        });
      }
    });

    return () => {
      unsubscribeStats();
      unsubscribeAuth();
    };
  }, []);

  const logout = useCallback(() => {
    void hcmAdminLogout();
    logoutUser();
    setCurrentUser(defaultUser);
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        updateCitizenProgress,
        markStageCompleted,
        logout,
        visitorStats,
        activeSpeech,
        setActiveSpeech,
        isGlobalAudioPlaying,
        setIsGlobalAudioPlaying,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

import React, { useState } from 'react';
import {
  Lock,
  User,
  ShieldCheck,
  Eye,
  EyeOff,
  X,
  KeyRound,
  AlertCircle,
} from 'lucide-react';
import { useApp, type CurrentUser } from '../AppContext';
import { hcmAdminLogin } from '../hcmSpaceClient';
import { HoaSenIcon } from './TraditionalMotifs';

interface HcmAdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: (user: CurrentUser) => void;
}

export const HcmAdminLoginModal: React.FC<HcmAdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const { setCurrentUser } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!username.trim() || !password) {
      setErrorMsg('Vui lòng nhập đầy đủ tài khoản và mật khẩu quản trị.');
      return;
    }

    setIsLoading(true);
    try {
      const { actor } = await hcmAdminLogin(username.trim(), password);
      const isAdminRole = actor.role === 'admin' || actor.role === 'approver';
      const loggedUser: CurrentUser = {
        id: actor.uid || `usr-${Date.now()}`,
        name: actor.name || username.trim(),
        email: actor.email || undefined,
        role: isAdminRole ? 'ADMIN' : 'EDITOR',
        unit: isAdminRole
          ? 'Ban Quản trị Không gian Văn hóa HCM · Phường Thủ Dầu Một'
          : 'Ban Biên tập / Chi bộ trực thuộc · Phường Thủ Dầu Một',
        affiliation: isAdminRole ? 'Quản trị viên' : 'Đảng viên',
      };

      setCurrentUser(loggedUser);
      try {
        localStorage.setItem('hcm_logged_user', JSON.stringify(loggedUser));
      } catch {}

      setPassword('');
      if (onLoginSuccess) onLoginSuccess(loggedUser);
      onClose();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Tài khoản hoặc mật khẩu không chính xác. Vui lòng liên hệ Ban Quản trị.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in select-none"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl border-2 border-[#C59A55] shadow-2xl overflow-hidden animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#751D2C] via-[#651724] to-[#54121E] px-6 py-5 text-white relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ đăng nhập"
            className="absolute top-4 right-4 p-1.5 rounded-full text-[#E5D3B2] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#C59A55]/20 border border-[#C59A55]/60 flex items-center justify-center p-2">
              <HoaSenIcon className="w-7 h-7 text-[#C59A55]" />
            </div>
            <div>
              <div className="text-[10.5px] font-bold text-[#E5D3B2] tracking-[0.16em] uppercase">
                XÁC THỰC MÁY CHỦ · CHUẨN AN TOÀN CỔNG TTĐT
              </div>
              <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                Đăng Nhập Cổng Biên Tập
              </h3>
              <p className="text-[11px] text-[#E5D3B2]/80">
                Không Gian Văn Hóa HCM · Phường Thủ Dầu Một, TP.HCM
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#262321] uppercase tracking-wider mb-1.5">
                Tài khoản hoặc Email công vụ *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#67615B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Nhập tài khoản (VD: admin)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5D3B2] bg-[#FAF7F0] focus:bg-white focus:border-[#751D2C] focus:ring-2 focus:ring-[#751D2C]/20 text-sm font-medium text-[#262321] outline-hidden transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#262321] uppercase tracking-wider mb-1.5">
                Mật khẩu xác thực *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#67615B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu..."
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#E5D3B2] bg-[#FAF7F0] focus:bg-white focus:border-[#751D2C] focus:ring-2 focus:ring-[#751D2C]/20 text-sm font-medium text-[#262321] outline-hidden transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#67615B] hover:text-[#262321] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] text-white font-bold text-sm tracking-wide shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <KeyRound className="w-4 h-4" />
              <span>{isLoading ? 'Đang xác thực máy chủ...' : 'Đăng nhập quản trị'}</span>
            </button>
          </form>

          <div className="rounded-2xl border border-[#E5D3B2]/80 bg-[#FAF7F0] p-3 text-[11px] text-[#5C544D] flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#751D2C] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Khu vực này dành riêng cho <strong>Ban Tuyên giáo &amp; Dân vận Đảng ủy Phường Thủ Dầu Một</strong> và các biên tập viên được phân quyền. Phiên đăng nhập được ký xác thực HMAC-SHA256 an toàn trên máy chủ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

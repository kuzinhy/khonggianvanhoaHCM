import React, { useEffect, useState } from 'react';
import {
  KeyRound,
  Lock,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Unlock,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  changeMyAdminPassword,
  createAdminAccount,
  deleteAdminAccount,
  fetchAdminAccounts,
  updateAdminAccount,
  type AdminAccountDto,
  type AdminRoleMatrixItemDto,
} from '../hcmSpaceClient';

const ROLE_OPTIONS: Array<{ value: 'admin' | 'approver' | 'verifier' | 'editor'; label: string; color: string }> = [
  { value: 'admin', label: 'Quản trị viên (Toàn quyền)', color: 'bg-rose-900 text-amber-200' },
  { value: 'approver', label: 'Phê duyệt & Xuất bản', color: 'bg-amber-700 text-white' },
  { value: 'verifier', label: 'Thẩm định Lịch sử', color: 'bg-blue-700 text-white' },
  { value: 'editor', label: 'Biên tập viên / Chi bộ', color: 'bg-emerald-700 text-white' },
];

export const HcmAdminRbacPanel: React.FC<{ currentActorRole?: string }> = ({ currentActorRole }) => {
  const [accounts, setAccounts] = useState<AdminAccountDto[]>([]);
  const [roleMatrix, setRoleMatrix] = useState<AdminRoleMatrixItemDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busyUid, setBusyUid] = useState<string | null>(null);

  // Create account form
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newAlias, setNewAlias] = useState('');
  const [newUnit, setNewUnit] = useState('Ban Tuyên giáo & Dân vận Đảng ủy Phường Thủ Dầu Một');
  const [newRole, setNewRole] = useState<'admin' | 'approver' | 'verifier' | 'editor'>('editor');
  const [newPassword, setNewPassword] = useState('');
  const [creating, setCreating] = useState(false);

  // Change own password form
  const [oldPass, setOldPass] = useState('');
  const [myNewPass, setMyNewPass] = useState('');
  const [changingPass, setChangingPass] = useState(false);

  const isSuperAdmin = String(currentActorRole || '').toLowerCase() === 'admin';

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminAccounts();
      setAccounts(data.accounts || []);
      setRoleMatrix(data.roleMatrix || []);
    } catch (err: any) {
      setMsg({ type: 'err', text: err?.message || 'Chỉ tài khoản Quản trị viên (admin) mới được xem danh sách phân quyền.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSuperAdmin) {
      void loadData();
    } else {
      setLoading(false);
    }
  }, [isSuperAdmin]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setCreating(true);
    try {
      await createAdminAccount({
        name: newName,
        email: newEmail,
        alias: newAlias || undefined,
        unit: newUnit,
        role: newRole,
        password: newPassword,
      });
      setNewName('');
      setNewEmail('');
      setNewAlias('');
      setNewPassword('');
      setMsg({ type: 'ok', text: 'Đã tạo tài khoản phân quyền mới và đồng bộ lưu trữ an toàn.' });
      await loadData();
    } catch (err: any) {
      setMsg({ type: 'err', text: err?.message || 'Không thể tạo tài khoản.' });
    } finally {
      setCreating(false);
    }
  };

  const handleRoleChange = async (uid: string, role: 'admin' | 'approver' | 'verifier' | 'editor') => {
    setMsg(null);
    setBusyUid(uid);
    try {
      await updateAdminAccount(uid, { role });
      setMsg({ type: 'ok', text: 'Đã cập nhật vai trò phân quyền thành công.' });
      await loadData();
    } catch (err: any) {
      setMsg({ type: 'err', text: err?.message || 'Không thể cập nhật vai trò.' });
    } finally {
      setBusyUid(null);
    }
  };

  const handleToggleActive = async (acc: AdminAccountDto) => {
    setMsg(null);
    setBusyUid(acc.uid);
    try {
      await updateAdminAccount(acc.uid, { isActive: !acc.isActive });
      setMsg({ type: 'ok', text: acc.isActive ? `Đã khóa tài khoản ${acc.email}.` : `Đã mở khóa tài khoản ${acc.email}.` });
      await loadData();
    } catch (err: any) {
      setMsg({ type: 'err', text: err?.message || 'Không thể thay đổi trạng thái tài khoản.' });
    } finally {
      setBusyUid(null);
    }
  };

  const handleResetPassword = async (acc: AdminAccountDto) => {
    const nextPass = window.prompt(`Nhập mật khẩu mới (tối thiểu 6 ký tự) cho tài khoản "${acc.name}" (${acc.email}):`);
    if (!nextPass || nextPass.length < 6) return;
    setMsg(null);
    setBusyUid(acc.uid);
    try {
      await updateAdminAccount(acc.uid, { password: nextPass });
      setMsg({ type: 'ok', text: `Đã đặt lại mật khẩu mới cho ${acc.email}.` });
    } catch (err: any) {
      setMsg({ type: 'err', text: err?.message || 'Không thể đặt lại mật khẩu.' });
    } finally {
      setBusyUid(null);
    }
  };

  const handleDelete = async (acc: AdminAccountDto) => {
    if (!window.confirm(`Xác nhận xóa vĩnh viễn tài khoản "${acc.name}" (${acc.email})?`)) return;
    setMsg(null);
    setBusyUid(acc.uid);
    try {
      await deleteAdminAccount(acc.uid);
      setMsg({ type: 'ok', text: `Đã xóa tài khoản ${acc.email}.` });
      await loadData();
    } catch (err: any) {
      setMsg({ type: 'err', text: err?.message || 'Không thể xóa tài khoản.' });
    } finally {
      setBusyUid(null);
    }
  };

  const handleChangeOwnPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setChangingPass(true);
    try {
      await changeMyAdminPassword(oldPass, myNewPass);
      setOldPass('');
      setMyNewPass('');
      setMsg({ type: 'ok', text: 'Đã đổi mật khẩu đăng nhập cá nhân thành công!' });
    } catch (err: any) {
      setMsg({ type: 'err', text: err?.message || 'Không thể đổi mật khẩu.' });
    } finally {
      setChangingPass(false);
    }
  };

  return (
    <div className="space-y-6">
      {msg && (
        <div
          className={`p-3.5 rounded-2xl border text-xs font-bold ${
            msg.type === 'ok'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* 1. Ma trận 4 cấp Phân quyền RBAC */}
      {roleMatrix.length > 0 && (
        <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-[#FFFDF8] to-amber-50/40 p-5 space-y-3">
          <div className="flex items-center gap-2 text-rose-950 font-serif font-black text-base">
            <ShieldCheck className="w-5 h-5 text-rose-800" />
            <span>Ma Trận 04 Cấp Phân Quyền Quản Trị (RBAC)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {roleMatrix.map((rm) => {
              const badge = ROLE_OPTIONS.find((r) => r.value === rm.role);
              return (
                <div key={rm.role} className="rounded-2xl bg-white border border-slate-200 p-3.5 space-y-2 shadow-2xs">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-black ${badge?.color || 'bg-slate-700 text-white'}`}>
                    {rm.role.toUpperCase()}
                  </span>
                  <h4 className="font-serif text-xs font-black text-slate-900">{rm.label}</h4>
                  <p className="text-[11px] text-slate-600 leading-snug">{rm.description}</p>
                  <ul className="space-y-1 text-[10.5px] text-slate-700 pt-1 border-t border-slate-100">
                    {rm.permissions.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-emerald-700 font-bold">✓</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Quản lý Tài khoản (Chỉ dành cho Admin toàn quyền) */}
      {isSuperAdmin ? (
        <>
          <form onSubmit={handleCreate} className="rounded-3xl border border-rose-200 bg-white p-5 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-rose-950 font-serif font-black text-base">
              <PlusCircle className="w-5 h-5 text-rose-700" />
              <span>Cấp Tài Khoản Quản Trị / Biên Tập Viên Mới</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <input
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Họ và tên cán bộ / đơn vị *"
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white"
              />
              <input
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Email hoặc tên đăng nhập *"
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white"
              />
              <input
                value={newAlias}
                onChange={(e) => setNewAlias(e.target.value)}
                placeholder="Tên viết tắt đăng nhập nhanh (tùy chọn)"
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white"
              />
              <input
                value={newUnit}
                onChange={(e) => setNewUnit(e.target.value)}
                placeholder="Đơn vị / Chi bộ trực thuộc"
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white"
              />
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as any)}
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white font-bold"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              <input
                required
                type="password"
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Mật khẩu khởi tạo (tối thiểu 6 ký tự) *"
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white"
              />
            </div>
            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-900 hover:bg-rose-800 text-amber-100 text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              <UserCheck className="w-4 h-4" />
              <span>{creating ? 'Đang tạo tài khoản...' : 'Tạo & Cấp quyền ngay'}</span>
            </button>
          </form>

          {/* Danh sách tài khoản */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-serif font-black text-base text-slate-900">
                <Users className="w-5 h-5 text-rose-800" />
                <span>Danh Sách Tài Khoản Phân Quyền ({accounts.length})</span>
              </div>
              <button
                type="button"
                onClick={() => void loadData()}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold hover:bg-slate-50 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Làm mới</span>
              </button>
            </div>

            {loading ? (
              <div className="text-xs text-slate-500 py-6 text-center">Đang tải danh sách tài khoản...</div>
            ) : (
              <div className="space-y-2.5">
                {accounts.map((acc) => (
                  <div
                    key={acc.uid}
                    className={`rounded-2xl border p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
                      acc.isActive ? 'bg-white border-slate-200' : 'bg-slate-100 border-slate-300 opacity-75'
                    }`}
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif font-black text-sm text-slate-900">{acc.name}</span>
                        {acc.isSystemRoot && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black">
                            Tài khoản Gốc
                          </span>
                        )}
                        {!acc.isActive && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-black">
                            Đã khóa
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-600">
                        <strong>Đăng nhập:</strong> {acc.email}
                        {acc.aliases.length > 0 && ` (viết tắt: ${acc.aliases.join(', ')})`} · {acc.unit}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        disabled={acc.isSystemRoot || busyUid === acc.uid}
                        value={acc.role}
                        onChange={(e) => void handleRoleChange(acc.uid, e.target.value as any)}
                        className="px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50 cursor-pointer disabled:opacity-60"
                      >
                        {ROLE_OPTIONS.map((r) => (
                          <option key={r.value} value={r.value}>
                            {r.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        disabled={busyUid === acc.uid}
                        onClick={() => void handleResetPassword(acc)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold cursor-pointer"
                        title="Đặt lại mật khẩu"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>Đổi MK</span>
                      </button>

                      {!acc.isSystemRoot && (
                        <>
                          <button
                            type="button"
                            disabled={busyUid === acc.uid}
                            onClick={() => void handleToggleActive(acc)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                          >
                            {acc.isActive ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                            <span>{acc.isActive ? 'Khóa' : 'Mở'}</span>
                          </button>

                          <button
                            type="button"
                            disabled={busyUid === acc.uid}
                            onClick={() => void handleDelete(acc)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold cursor-pointer"
                            title="Xóa tài khoản"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Xóa</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
          Bạn đang đăng nhập với vai trò <strong>{currentActorRole || 'Biên tập viên'}</strong>. Chỉ tài khoản <strong>Quản trị viên (admin)</strong> mới có quyền thêm/xóa hoặc thay đổi phân quyền các tài khoản khác.
        </div>
      )}

      {/* 3. Đổi mật khẩu cá nhân (Mọi vai trò đã đăng nhập đều dùng được) */}
      <form onSubmit={handleChangeOwnPassword} className="rounded-3xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
        <div className="flex items-center gap-2 font-serif font-black text-sm text-slate-900">
          <KeyRound className="w-4 h-4 text-rose-800" />
          <span>Đổi Mật Khẩu Đăng Nhập Của Tôi</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <input
            required
            type="password"
            value={oldPass}
            onChange={(e) => setOldPass(e.target.value)}
            placeholder="Mật khẩu hiện tại *"
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white"
          />
          <input
            required
            type="password"
            minLength={6}
            value={myNewPass}
            onChange={(e) => setMyNewPass(e.target.value)}
            placeholder="Mật khẩu mới (tối thiểu 6 ký tự) *"
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white"
          />
          <button
            type="submit"
            disabled={changingPass}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer disabled:opacity-60"
          >
            {changingPass ? 'Đang cập nhật...' : 'Lưu mật khẩu mới'}
          </button>
        </div>
      </form>
    </div>
  );
};

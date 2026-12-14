import type { Request, Response, NextFunction, RequestHandler } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { isVercelServerless, remoteDbFilePath } from './db/remoteDb.js';

export type UserRole = 'viewer' | 'editor' | 'verifier' | 'approver' | 'admin';

export interface ApiActor {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  emailVerified: boolean;
  provider: 'session' | 'guest';
}

declare global {
  namespace Express {
    interface Request {
      apiActor?: ApiActor;
      authUser?: ApiActor;
      user?: ApiActor;
      rawBody?: Buffer;
    }
  }
}

export const EDITOR_ROLES: UserRole[] = ['editor', 'verifier', 'approver', 'admin'];
export const VERIFIER_ROLES: UserRole[] = ['verifier', 'approver', 'admin'];
export const APPROVER_ROLES: UserRole[] = ['approver', 'admin'];
export const ADMIN_ROLES: UserRole[] = ['admin'];

export const GUEST_ACTOR: ApiActor = {
  uid: 'guest',
  email: '',
  name: 'Khách tham quan',
  role: 'viewer',
  emailVerified: false,
  provider: 'guest',
};

export interface ManagedAccount {
  uid: string;
  email: string;
  aliases?: string[];
  name: string;
  role: UserRole;
  passwordHash: string;
  isActive: boolean;
  unit?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PublicManagedAccount {
  uid: string;
  email: string;
  aliases: string[];
  name: string;
  role: UserRole;
  isActive: boolean;
  unit: string;
  createdAt: string;
  updatedAt: string;
  isSystemRoot: boolean;
}

export const ROLE_PERMISSION_MATRIX: Array<{
  role: UserRole;
  label: string;
  description: string;
  permissions: string[];
}> = [
  {
    role: 'admin',
    label: 'Quản trị viên Hệ thống (Toàn quyền)',
    description: 'Toàn quyền quản trị hệ thống, phân quyền tài khoản, cấu hình giao diện/menu và thêm/sửa/xóa mọi nội dung.',
    permissions: ['Quản lý tài khoản & phân quyền', 'Thêm / Sửa / Xóa mọi bài viết & hồ sơ', 'Phê duyệt & Xuất bản công khai', 'Cấu hình Menu, Fanpage, Bảo tàng & Đồng bộ'],
  },
  {
    role: 'approver',
    label: 'Phê duyệt & Xuất bản (Ban Thường trực)',
    description: 'Kiểm duyệt cuối cùng, xuất bản công khai, thu hồi hoặc xóa bài viết/hồ sơ chưa đạt chuẩn.',
    permissions: ['Thêm / Sửa / Xóa hồ sơ & bài viết', 'Phê duyệt & Xuất bản công khai', 'Thu hồi / Khôi phục phiên bản cũ', 'Xem báo cáo tổng hợp cộng đồng'],
  },
  {
    role: 'verifier',
    label: 'Thẩm định Lịch sử & Tư liệu',
    description: 'Thẩm định tính chính xác lịch sử, trích dẫn Hồ Chí Minh Toàn tập và xử lý đề nghị đính chính.',
    permissions: ['Thêm / Sửa bản nháp', 'Thẩm định & Xác nhận nguồn Cấp A', 'Gắn cờ yêu cầu bổ sung nguồn', 'Xử lý góp ý đính chính bạn đọc'],
  },
  {
    role: 'editor',
    label: 'Biên tập viên / Chi bộ Cơ sở',
    description: 'Soạn thảo, tải lên bài viết, hình ảnh, gương sáng và gửi duyệt lên Ban Thường trực.',
    permissions: ['Thêm mới & Chỉnh sửa bài viết / hồ sơ nháp', 'Tải ảnh, tài liệu đính kèm', 'Gửi hồ sơ chờ thẩm định / phê duyệt', 'Cập nhật gương người tốt việc tốt'],
  },
];

const SALT = 'HCM_SPACE_AUTH_SALT_2026_TDM';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 giờ

function getSigningSecret(): string {
  return (
    process.env.HCM_AUTH_SECRET ||
    process.env.BLOB_READ_WRITE_TOKEN ||
    'HCM_TDM_SIGNED_TOKEN_FALLBACK_2026'
  );
}

function hashPassword(pass: string): string {
  return crypto.createHash('sha256').update(pass + SALT).digest('hex');
}

function getManagedAccounts(): ManagedAccount[] {
  const envAdminPass = process.env.HCM_ADMIN_PASSWORD?.trim();
  const envEditorPass = process.env.HCM_EDITOR_PASSWORD?.trim();
  // Email quản trị cá nhân đọc từ biến môi trường HCM_ADMIN_EMAIL (không nằm cứng trong mã).
  // Bỏ trống -> chỉ dùng tài khoản quản trị hệ thống admin@tuyengiao.hcm.gov.vn.
  const personalAdminEmail = process.env.HCM_ADMIN_EMAIL?.trim().toLowerCase();
  const accounts: ManagedAccount[] = [
    {
      uid: 'acc_editor_01',
      email: 'editor@tuyengiao.hcm.gov.vn',
      aliases: ['chibo', 'bientap'],
      name: 'Cán bộ Biên tập Tuyên giáo',
      role: 'editor',
      passwordHash: hashPassword(envEditorPass || 'Editor@2026'),
      isActive: true,
    },
    {
      uid: 'acc_verifier_01',
      email: 'verifier@tuyengiao.hcm.gov.vn',
      aliases: ['thamdinh'],
      name: 'Chuyên gia Thẩm định Lịch sử',
      role: 'verifier',
      passwordHash: hashPassword('Verifier@2026'),
      isActive: true,
    },
    {
      uid: 'acc_approver_01',
      email: 'approver@tuyengiao.hcm.gov.vn',
      aliases: ['tuyengiao'],
      name: 'Ban Thường trực Đảng bộ Phường Thủ Dầu Một',
      role: 'approver',
      passwordHash: hashPassword(envAdminPass || 'Approver@2026'),
      isActive: true,
    },
    {
      uid: 'acc_admin_01',
      email: 'admin@tuyengiao.hcm.gov.vn',
      aliases: personalAdminEmail ? ['sysadmin'] : ['admin'],
      name: 'Quản trị viên Hệ thống Số',
      role: 'admin',
      passwordHash: hashPassword(envAdminPass || 'Admin@HCM2026'),
      isActive: true,
    },
  ];
  if (personalAdminEmail) {
    accounts.push({
      uid: 'acc_admin_personal',
      email: personalAdminEmail,
      aliases: ['admin'],
      name: process.env.HCM_ADMIN_NAME?.trim() || 'Quản trị viên Không gian Văn hóa HCM',
      role: 'admin',
      passwordHash: hashPassword(envAdminPass || 'Admin@HCM2026'),
      isActive: true,
    });
  }
  return accounts;
}

export const MANAGED_ACCOUNTS: ManagedAccount[] = getManagedAccounts();

// =========================================================================
// LƯU TRỮ TÀI KHOẢN QUẢN TRỊ PHÂN QUYỀN (RBAC) BỀN VỮNG TRONG SQLITE
// =========================================================================
function openAuthDb(): DatabaseSync | null {
  try {
    const dbPath = isVercelServerless() ? remoteDbFilePath() : path.resolve('data', 'hcm_space.db');
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const db = new DatabaseSync(dbPath);
    db.exec(`
      CREATE TABLE IF NOT EXISTS admin_accounts (
        uid TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        aliases_json TEXT NOT NULL DEFAULT '[]',
        name TEXT NOT NULL,
        role TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        is_active INTEGER NOT NULL DEFAULT 1,
        unit TEXT NOT NULL DEFAULT 'Phường Thủ Dầu Một',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);
    const cntRow: any = db.prepare('SELECT COUNT(*) as cnt FROM admin_accounts').get();
    if (!cntRow || Number(cntRow.cnt) === 0) {
      const now = new Date().toISOString();
      const ins = db.prepare(`
        INSERT OR IGNORE INTO admin_accounts (uid, email, aliases_json, name, role, password_hash, is_active, unit, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const acc of getManagedAccounts()) {
        ins.run(
          acc.uid,
          acc.email.toLowerCase(),
          JSON.stringify(acc.aliases || []),
          acc.name,
          acc.role,
          acc.passwordHash,
          acc.isActive ? 1 : 0,
          'Ban Tuyên giáo & Dân vận Đảng ủy Phường Thủ Dầu Một',
          now,
          now
        );
      }
    }
    return db;
  } catch (err) {
    console.warn('[apiIdentity] SQLite auth store unavailable, falling back to static seed:', err);
    return null;
  }
}

function loadAllAccountsFromStore(): ManagedAccount[] {
  const db = openAuthDb();
  if (!db) return getManagedAccounts();
  try {
    const rows = db.prepare('SELECT * FROM admin_accounts ORDER BY created_at ASC').all() as any[];
    return rows.map((r) => ({
      uid: String(r.uid),
      email: String(r.email),
      aliases: (() => {
        try {
          const arr = JSON.parse(r.aliases_json || '[]');
          return Array.isArray(arr) ? arr.map(String) : [];
        } catch {
          return [];
        }
      })(),
      name: String(r.name),
      role: (['viewer', 'editor', 'verifier', 'approver', 'admin'].includes(r.role) ? r.role : 'editor') as UserRole,
      passwordHash: String(r.password_hash),
      isActive: Number(r.is_active) === 1,
      unit: String(r.unit || 'Phường Thủ Dầu Một'),
      createdAt: String(r.created_at || ''),
      updatedAt: String(r.updated_at || ''),
    }));
  } finally {
    db.close();
  }
}

export function listManagedAccountsPublic(): PublicManagedAccount[] {
  return loadAllAccountsFromStore().map((a) => ({
    uid: a.uid,
    email: a.email,
    aliases: a.aliases || [],
    name: a.name,
    role: a.role,
    isActive: a.isActive,
    unit: a.unit || 'Phường Thủ Dầu Một',
    createdAt: a.createdAt || '',
    updatedAt: a.updatedAt || '',
    isSystemRoot: a.uid === 'acc_admin_01' || a.uid === 'acc_admin_personal',
  }));
}

export function createManagedAccount(input: {
  email: string;
  alias?: string;
  name: string;
  role: UserRole;
  password: string;
  unit?: string;
}): PublicManagedAccount {
  const email = String(input.email || '').trim().toLowerCase();
  const name = String(input.name || '').trim();
  const password = String(input.password || '');
  const role: UserRole = (['editor', 'verifier', 'approver', 'admin'].includes(input.role)
    ? input.role
    : 'editor') as UserRole;
  const alias = String(input.alias || '').trim().toLowerCase();
  const unit = String(input.unit || 'Phường Thủ Dầu Một').trim();

  if (!email || !name) throw new Error('Vui lòng nhập đầy đủ Email/Tên đăng nhập và Họ tên.');
  if (password.length < 6) throw new Error('Mật khẩu tối thiểu 6 ký tự.');

  const db = openAuthDb();
  if (!db) throw new Error('Không thể kết nối kho lưu trữ tài khoản.');
  try {
    const existing = db.prepare('SELECT uid FROM admin_accounts WHERE LOWER(email) = ?').get(email);
    if (existing) throw new Error('Email / tên đăng nhập này đã tồn tại trong hệ thống.');

    const uid = `acc_${crypto.randomBytes(5).toString('hex')}`;
    const now = new Date().toISOString();
    const aliases = alias ? [alias] : [];
    db.prepare(`
      INSERT INTO admin_accounts (uid, email, aliases_json, name, role, password_hash, is_active, unit, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
    `).run(uid, email, JSON.stringify(aliases), name, role, hashPassword(password), unit, now, now);

    return {
      uid,
      email,
      aliases,
      name,
      role,
      isActive: true,
      unit,
      createdAt: now,
      updatedAt: now,
      isSystemRoot: false,
    };
  } finally {
    db.close();
  }
}

export function updateManagedAccount(
  uid: string,
  patch: { name?: string; role?: UserRole; isActive?: boolean; password?: string; unit?: string; alias?: string }
): PublicManagedAccount {
  const db = openAuthDb();
  if (!db) throw new Error('Không thể kết nối kho lưu trữ tài khoản.');
  try {
    const row: any = db.prepare('SELECT * FROM admin_accounts WHERE uid = ?').get(uid);
    if (!row) throw new Error('Không tìm thấy tài khoản quản trị.');
    const isRoot = uid === 'acc_admin_01' || uid === 'acc_admin_personal';
    if (isRoot && patch.isActive === false) {
      throw new Error('Không thể khóa tài khoản Quản trị viên gốc của hệ thống.');
    }
    if (isRoot && patch.role && patch.role !== 'admin') {
      throw new Error('Không thể hạ quyền tài khoản Quản trị viên gốc.');
    }

    const nextName = patch.name !== undefined ? String(patch.name).trim() || row.name : row.name;
    const nextRole =
      patch.role && ['editor', 'verifier', 'approver', 'admin'].includes(patch.role) ? patch.role : row.role;
    const nextActive = patch.isActive !== undefined ? (patch.isActive ? 1 : 0) : row.is_active;
    const nextUnit = patch.unit !== undefined ? String(patch.unit).trim() || row.unit : row.unit;
    const nextHash =
      patch.password && patch.password.length >= 6 ? hashPassword(patch.password) : row.password_hash;
    let nextAliases = row.aliases_json;
    if (patch.alias !== undefined) {
      const clean = patch.alias
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
      nextAliases = JSON.stringify(clean);
    }
    const now = new Date().toISOString();

    db.prepare(`
      UPDATE admin_accounts
      SET name = ?, role = ?, is_active = ?, unit = ?, password_hash = ?, aliases_json = ?, updated_at = ?
      WHERE uid = ?
    `).run(nextName, nextRole, nextActive, nextUnit, nextHash, nextAliases, now, uid);

    return {
      uid,
      email: String(row.email),
      aliases: JSON.parse(nextAliases || '[]'),
      name: nextName,
      role: nextRole as UserRole,
      isActive: nextActive === 1,
      unit: nextUnit,
      createdAt: String(row.created_at),
      updatedAt: now,
      isSystemRoot: isRoot,
    };
  } finally {
    db.close();
  }
}

export function deleteManagedAccount(uid: string): boolean {
  if (uid === 'acc_admin_01' || uid === 'acc_admin_personal') {
    throw new Error('Không được phép xóa tài khoản Quản trị viên gốc của hệ thống.');
  }
  const db = openAuthDb();
  if (!db) throw new Error('Không thể kết nối kho lưu trữ tài khoản.');
  try {
    const res = db.prepare('DELETE FROM admin_accounts WHERE uid = ?').run(uid);
    return Number(res.changes || 0) > 0;
  } finally {
    db.close();
  }
}

export function changeOwnPassword(uid: string, oldPassword: string, newPassword: string): boolean {
  if (newPassword.length < 6) throw new Error('Mật khẩu mới phải có tối thiểu 6 ký tự.');
  const db = openAuthDb();
  if (!db) throw new Error('Không thể kết nối kho lưu trữ tài khoản.');
  try {
    const row: any = db.prepare('SELECT * FROM admin_accounts WHERE uid = ?').get(uid);
    if (!row) throw new Error('Không tìm thấy tài khoản.');
    if (row.password_hash !== hashPassword(oldPassword)) {
      throw new Error('Mật khẩu hiện tại không chính xác.');
    }
    const now = new Date().toISOString();
    db.prepare('UPDATE admin_accounts SET password_hash = ?, updated_at = ? WHERE uid = ?').run(
      hashPassword(newPassword),
      now,
      uid
    );
    return true;
  } finally {
    db.close();
  }
}

// Revocation list (in-memory best-effort for current instance)
const revokedTokens = new Set<string>();

function signToken(actor: ApiActor, expiresAt: number): string {
  const payload = Buffer.from(JSON.stringify({ actor, exp: expiresAt }), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSigningSecret()).update(payload).digest('base64url');
  return `hcm_v2.${payload}.${sig}`;
}

function verifyToken(token: string): ApiActor | null {
  if (!token || revokedTokens.has(token)) return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'hcm_v2') return null;
  const [, payload, sig] = parts;
  const expected = crypto.createHmac('sha256', getSigningSecret()).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      actor?: ApiActor;
      exp?: number;
    };
    if (!parsed.actor || !parsed.exp || Date.now() > parsed.exp) return null;
    return parsed.actor;
  } catch {
    return null;
  }
}

export function authenticateUser(emailOrAlias: string, pass: string): { token: string; actor: ApiActor } | null {
  const norm = emailOrAlias.trim().toLowerCase();
  const accounts = loadAllAccountsFromStore();
  const acc = accounts.find(
    (a) =>
      a.isActive &&
      (a.email.toLowerCase() === norm || (a.aliases || []).some((al) => al.toLowerCase() === norm))
  );
  if (!acc) return null;

  const inputHash = hashPassword(pass);
  if (acc.passwordHash !== inputHash) return null;

  const actor: ApiActor = {
    uid: acc.uid,
    email: acc.email,
    name: acc.name,
    role: acc.role,
    emailVerified: true,
    provider: 'session',
  };

  const token = signToken(actor, Date.now() + SESSION_TTL_MS);
  return { token, actor };
}

export function revokeSession(token: string): void {
  if (token) revokedTokens.add(token);
}

/**
 * Xác minh danh tính tuyệt đối từ máy chủ qua HMAC-SHA256 Signed Bearer Token.
 * Không tin cậy các trường tự khai báo từ trình duyệt (x-user-role, x-user-id).
 */
export function getEffectiveActor(req: Request): ApiActor {
  if (req.apiActor) return req.apiActor;

  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    const actor = verifyToken(token);
    if (actor) {
      req.apiActor = actor;
      req.authUser = actor;
      req.user = actor;
      return actor;
    }
  }

  const guest = { ...GUEST_ACTOR };
  req.apiActor = guest;
  req.authUser = guest;
  req.user = guest;
  return guest;
}

export const requireApiRoles = (...allowedRoles: string[]): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const actor = getEffectiveActor(req);
    const permitsViewer = allowedRoles.some((r) => r.toLowerCase() === 'viewer');

    if (allowedRoles.length > 0) {
      const match = allowedRoles.some((r) => r.toLowerCase() === actor.role.toLowerCase());
      if (!match) {
        if (actor.role === 'viewer' && !permitsViewer) {
          return res.status(401).json({
            success: false,
            error: 'Yêu cầu đăng nhập tài khoản quản trị để thực hiện thao tác này.',
            code: 'UNAUTHENTICATED',
          });
        }
        return res.status(403).json({
          success: false,
          error: `Truy cập bị từ chối: Thao tác này yêu cầu quyền hạn [${allowedRoles.join(', ')}].`,
          code: 'FORBIDDEN',
        });
      }
    }

    next();
  };
};

export function sanitizeAuditPayload(data: any): string {
  if (!data || typeof data !== 'object') return '';
  const sanitized = { ...data };
  delete sanitized.password;
  delete sanitized.passwordHash;
  delete sanitized.token;
  delete sanitized.secret;
  delete sanitized.authorization;
  delete sanitized.idToken;
  try {
    const str = JSON.stringify(sanitized);
    return str.length > 500 ? str.slice(0, 500) + '...' : str;
  } catch {
    return '[Không thể tuần tự hóa]';
  }
}

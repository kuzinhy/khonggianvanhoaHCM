import type { Request, Response, NextFunction, RequestHandler } from 'express';
import crypto from 'node:crypto';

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
}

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
  const accounts = getManagedAccounts();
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

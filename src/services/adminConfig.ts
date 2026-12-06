// Danh sách email quản trị — đọc từ biến môi trường VITE_ADMIN_EMAILS (cách nhau dấu phẩy).
// Không còn email nào nằm cứng trong mã nguồn.
const ADMIN_EMAILS: string[] = String(import.meta.env.VITE_ADMIN_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export function isKnownAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

export const hasConfiguredAdminEmails = ADMIN_EMAILS.length > 0;

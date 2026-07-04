import crypto from 'crypto';

export const ADMIN_COOKIE_NAME = 'admin_session';
const SESSION_MAX_AGE_MS = 8 * 60 * 60 * 1000; // 8 hours
export const ADMIN_COOKIE_MAX_AGE_SECONDS = SESSION_MAX_AGE_MS / 1000;

function getSecret() {
  return process.env.NEXTAUTH_SECRET || process.env.ADMIN_PASSWORD || '';
}

export function createAdminSessionToken() {
  const issuedAt = Date.now().toString();
  const signature = crypto.createHmac('sha256', getSecret()).update(issuedAt).digest('hex');
  return `${issuedAt}.${signature}`;
}

export function isValidAdminSessionToken(token) {
  if (!token) return false;

  const [issuedAt, signature] = token.split('.');
  if (!issuedAt || !signature) return false;
  if (Date.now() - Number(issuedAt) > SESSION_MAX_AGE_MS) return false;

  const expected = crypto.createHmac('sha256', getSecret()).update(issuedAt).digest('hex');
  const provided = Buffer.from(signature);
  const wanted = Buffer.from(expected);

  return provided.length === wanted.length && crypto.timingSafeEqual(provided, wanted);
}

export function isAdminRequest(request) {
  return isValidAdminSessionToken(request.cookies.get(ADMIN_COOKIE_NAME)?.value);
}

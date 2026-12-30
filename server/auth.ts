import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { db, logActivity } from './db.ts';

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 10;

const failedAttempts = new Map<string, { count: number; resetAt: number }>();

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPasswordHash(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const expected = Buffer.from(expectedHex, 'hex');
  const actual = crypto.scryptSync(password, salt, expected.length);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function safeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    // Burn equal time without leaking length mismatch early
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function getEnvCredentials(): { user: string; password: string } | null {
  const user = (process.env.ADMIN_USER ?? '').trim();
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (!password) return null;
  return { user: user || 'admin', password };
}

export function getDbAdmin(): { username: string; passwordHash: string } | null {
  const row = db
    .prepare('SELECT username, password_hash FROM admin_auth WHERE id = 1')
    .get() as { username: string; password_hash: string } | undefined;
  if (!row) return null;
  return { username: row.username, passwordHash: row.password_hash };
}

export function getAuthMode(): {
  needsSetup: boolean;
  envConfigured: boolean;
  configuredUsername: string | null;
  weakPasswordWarning: boolean;
} {
  const env = getEnvCredentials();
  if (env) {
    return {
      needsSetup: false,
      envConfigured: true,
      configuredUsername: env.user,
      weakPasswordWarning: env.password.length < 8,
    };
  }
  const dbAdmin = getDbAdmin();
  if (dbAdmin) {
    return {
      needsSetup: false,
      envConfigured: false,
      configuredUsername: dbAdmin.username,
      weakPasswordWarning: false,
    };
  }
  return {
    needsSetup: true,
    envConfigured: false,
    configuredUsername: null,
    weakPasswordWarning: false,
  };
}

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const env = getEnvCredentials();
  if (env) {
    const userOk = safeStringEqual(username.trim(), env.user);
    const passOk = safeStringEqual(password, env.password);
    return userOk && passOk;
  }
  const dbAdmin = getDbAdmin();
  if (!dbAdmin) return false;
  const userOk = safeStringEqual(username.trim(), dbAdmin.username);
  const passOk = verifyPasswordHash(password, dbAdmin.passwordHash);
  return userOk && passOk;
}

export function setupInitialAdmin(
  username: string,
  password: string
): { ok: boolean; error?: string } {
  if (getEnvCredentials()) {
    return {
      ok: false,
      error: 'Admin credentials are managed via server environment variables.',
    };
  }
  if (getDbAdmin()) {
    return {
      ok: false,
      error: 'Admin account has already been configured. Please sign in.',
    };
  }
  const cleanUser = username.trim();
  if (cleanUser.length < 3 || cleanUser.length > 40) {
    return { ok: false, error: 'Username must be between 3 and 40 characters.' };
  }
  if (password.length < 4 || password.length > 128) {
    return { ok: false, error: 'Password must be between 4 and 128 characters.' };
  }

  const hash = hashPassword(password);
  const ts = new Date().toISOString();
  db.prepare(
    `INSERT INTO admin_auth (id, username, password_hash, updated_at)
     VALUES (1, ?, ?, ?)`
  ).run(cleanUser, hash, ts);

  logActivity('Admin Setup', 'Security', `Initial admin account "${cleanUser}" configured.`);
  return { ok: true };
}

export function changeAdminPassword(
  currentPassword: string,
  newUsername: string,
  newPassword: string
): { ok: boolean; error?: string } {
  if (getEnvCredentials()) {
    return {
      ok: false,
      error:
        'Password is controlled by ADMIN_PASSWORD in server environment settings. Update it in Secrets instead.',
    };
  }
  const dbAdmin = getDbAdmin();
  if (!dbAdmin) {
    return { ok: false, error: 'No admin account configured yet.' };
  }
  if (!verifyPasswordHash(currentPassword, dbAdmin.passwordHash)) {
    return { ok: false, error: 'Current password is incorrect.' };
  }
  const cleanUser = newUsername.trim() || dbAdmin.username;
  if (cleanUser.length < 3 || cleanUser.length > 40) {
    return { ok: false, error: 'Username must be between 3 and 40 characters.' };
  }
  if (newPassword.length < 6 || newPassword.length > 128) {
    return { ok: false, error: 'New password must be at least 6 characters long.' };
  }

  const hash = hashPassword(newPassword);
  db.prepare(
    'UPDATE admin_auth SET username = ?, password_hash = ?, updated_at = ? WHERE id = 1'
  ).run(cleanUser, hash, new Date().toISOString());

  logActivity('Password Changed', 'Security', 'Administrator credentials were updated.');
  return { ok: true };
}

export function createSession(username: string): string {
  const token = crypto.randomBytes(32).toString('base64url');
  const tokenHash = hashToken(token);
  const expiresAt = Date.now() + SESSION_TTL_MS;

  // Prune expired sessions opportunistically
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
  db.prepare(
    `INSERT INTO sessions (token_hash, username, expires_at, created_at)
     VALUES (?, ?, ?, ?)`
  ).run(tokenHash, username, expiresAt, new Date().toISOString());

  return token;
}

export function validateSessionToken(token: string | null): { username: string } | null {
  if (!token) return null;
  const tokenHash = hashToken(token);
  const row = db
    .prepare('SELECT username, expires_at FROM sessions WHERE token_hash = ?')
    .get(tokenHash) as { username: string; expires_at: number } | undefined;

  if (!row) return null;
  if (row.expires_at < Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
    return null;
  }
  return { username: row.username };
}

export function revokeSessionToken(token: string | null): void {
  if (!token) return;
  const tokenHash = hashToken(token);
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
}

export function extractBearerToken(req: Request): string | null {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7).trim();
  return token || null;
}

export function checkLoginRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = failedAttempts.get(key);
  if (!entry || entry.resetAt < now) return true;
  return entry.count < MAX_FAILED_ATTEMPTS;
}

export function recordFailedLogin(key: string): void {
  const now = Date.now();
  const entry = failedAttempts.get(key);
  if (!entry || entry.resetAt < now) {
    failedAttempts.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearFailedLogins(key: string): void {
  failedAttempts.delete(key);
}

export interface AuthedRequest extends Request {
  adminUser?: string;
}

export function requireAdmin(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
): void {
  const token = extractBearerToken(req);
  const session = validateSessionToken(token);
  if (!session) {
    res.status(401).json({ error: 'Authentication required. Please sign in.' });
    return;
  }
  req.adminUser = session.username;
  next();
}

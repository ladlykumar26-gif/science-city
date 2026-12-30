import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import {
  addInquiry,
  addSubscriber,
  deleteMediaAsset,
  getCmsState,
  getMetrics,
  getRecentActivity,
  incrementVisitorCount,
  insertMediaAsset,
  listInquiries,
  listMedia,
  listSubscribers,
  logActivity,
  publishCms,
  saveDraftCms,
  undoLastPublish,
  updateMediaAsset,
  UPLOADS_DIR,
} from './server/db.ts';
import {
  changeAdminPassword,
  checkLoginRateLimit,
  clearFailedLogins,
  createSession,
  extractBearerToken,
  getAuthMode,
  recordFailedLogin,
  requireAdmin,
  revokeSessionToken,
  setupInitialAdmin,
  validateSessionToken,
  verifyAdminCredentials,
  type AuthedRequest,
} from './server/auth.ts';
import { DEFAULT_THEME, DEFAULT_TYPOGRAPHY } from './shared/defaultCms.ts';
import type { SiteCmsData } from './shared/cmsTypes.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_IMAGE_TYPES: Record<string, { ext: string; check: (buf: Buffer) => boolean }> = {
  'image/jpeg': {
    ext: '.jpg',
    check: (buf) => buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff,
  },
  'image/png': {
    ext: '.png',
    check: (buf) =>
      buf.length > 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47,
  },
  'image/webp': {
    ext: '.webp',
    check: (buf) =>
      buf.length > 12 &&
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP',
  },
};

function sanitizeUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function sanitizeCmsPayload(raw: SiteCmsData): SiteCmsData {
  // Ensure critical URLs never carry unsafe schemes
  const next = structuredClone(raw);
  next.hero.backgroundImage = sanitizeUrl(next.hero.backgroundImage) || next.hero.backgroundImage;
  next.intro.image = sanitizeUrl(next.intro.image);
  next.about.bannerImage = sanitizeUrl(next.about.bannerImage);
  next.about.sideImage = sanitizeUrl(next.about.sideImage);
  next.about.innovationImage = sanitizeUrl(next.about.innovationImage);
  next.visitorInfo.mapsUrl = sanitizeUrl(next.visitorInfo.mapsUrl);
  next.contact.socialLinks = {
    website: sanitizeUrl(next.contact.socialLinks.website),
    instagram: sanitizeUrl(next.contact.socialLinks.instagram),
    youtube: sanitizeUrl(next.contact.socialLinks.youtube),
    share: sanitizeUrl(next.contact.socialLinks.share),
  };
  next.attractions = (next.attractions ?? []).map((item) => ({
    ...item,
    image: item.image ? sanitizeUrl(item.image) : undefined,
  }));
  next.gallery = (next.gallery ?? []).map((item) => ({
    ...item,
    image: sanitizeUrl(item.image),
  }));
  return next;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '14mb' }));

  // Serve persisted uploads safely from confined directory
  app.use(
    '/uploads',
    express.static(UPLOADS_DIR, {
      fallthrough: true,
      maxAge: '7d',
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    }),
    (_req, res) => {
      res.status(404).json({ error: 'File not found.' });
    }
  );

  // ---------- PUBLIC API ----------

  app.get('/api/cms/public', (_req, res) => {
    const state = getCmsState();
    const metrics = getMetrics();
    res.json({
      cms: state.published,
      publishedAt: state.publishedAt,
      metrics: {
        totalVisitors: metrics.totalVisitors,
        totalGalleryPhotos: metrics.totalGalleryPhotos,
      },
    });
  });

  app.post('/api/analytics/visit', (_req, res) => {
    const totalVisitors = incrementVisitorCount();
    res.json({ totalVisitors });
  });

  app.post('/api/public/inquiry', (req, res) => {
    const { type, name, email, phone, message, meta } = req.body ?? {};
    const cleanType = type === 'booking' ? 'booking' : 'contact';
    const cleanName = typeof name === 'string' ? name.trim().slice(0, 120) : '';
    const cleanEmail = typeof email === 'string' ? email.trim().slice(0, 160) : '';
    const cleanPhone = typeof phone === 'string' ? phone.trim().slice(0, 40) : '';
    const cleanMessage = typeof message === 'string' ? message.trim().slice(0, 2000) : '';
    const cleanMeta = typeof meta === 'string' ? meta.trim().slice(0, 300) : '';

    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      res.status(400).json({ error: 'Valid name and email are required.' });
      return;
    }

    addInquiry({
      type: cleanType,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      message: cleanMessage || 'Ticket planning inquiry submitted.',
      meta: cleanMeta,
    });
    logActivity(
      cleanType === 'booking' ? 'Booking Inquiry' : 'Contact Message',
      'Visitor Desk',
      `Received submission from ${cleanName}.`
    );

    res.status(201).json({ ok: true });
  });

  app.post('/api/public/newsletter', (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    addSubscriber(email);
    res.status(201).json({ ok: true });
  });

  // ---------- ADMIN AUTH API ----------

  app.get('/api/admin/auth/status', (req, res) => {
    const mode = getAuthMode();
    const token = extractBearerToken(req);
    const session = validateSessionToken(token);
    res.json({
      ...mode,
      authenticated: Boolean(session),
      username: session?.username ?? null,
    });
  });

  app.post('/api/admin/auth/setup', (req, res) => {
    const username = typeof req.body?.username === 'string' ? req.body.username : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = setupInitialAdmin(username, password);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    const token = createSession(username.trim());
    res.status(201).json({
      token,
      username: username.trim(),
      weakPasswordWarning: password.length < 8,
    });
  });

  app.post('/api/admin/auth/login', (req, res) => {
    const clientKey = req.ip || 'unknown';
    if (!checkLoginRateLimit(clientKey)) {
      res
        .status(429)
        .json({ error: 'Too many failed attempts. Please wait a few minutes and try again.' });
      return;
    }

    const mode = getAuthMode();
    if (mode.needsSetup) {
      res.status(409).json({
        error: 'Initial admin account has not been created yet. Complete first-run setup.',
        needsSetup: true,
      });
      return;
    }

    const username = typeof req.body?.username === 'string' ? req.body.username : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!verifyAdminCredentials(username, password)) {
      recordFailedLogin(clientKey);
      res.status(401).json({ error: 'Invalid User ID or Password. Please try again.' });
      return;
    }

    clearFailedLogins(clientKey);
    const token = createSession(username.trim());
    logActivity('Signed In', 'Security', `Admin session started for "${username.trim()}".`);

    res.json({
      token,
      username: username.trim(),
      envConfigured: mode.envConfigured,
      weakPasswordWarning: mode.weakPasswordWarning || password.length < 8,
    });
  });

  app.post('/api/admin/auth/logout', (req, res) => {
    const token = extractBearerToken(req);
    revokeSessionToken(token);
    res.json({ ok: true });
  });

  app.post('/api/admin/auth/change-password', requireAdmin, (req: AuthedRequest, res) => {
    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newUsername =
      typeof req.body?.newUsername === 'string' ? req.body.newUsername : '';
    const newPassword =
      typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    const result = changeAdminPassword(currentPassword, newUsername, newPassword);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });

  // ---------- PROTECTED ADMIN CMS API ----------

  app.get('/api/admin/cms', requireAdmin, (_req, res) => {
    const state = getCmsState();
    res.json({
      published: state.published,
      draft: state.draft,
      historyCount: state.historyCount,
      updatedAt: state.updatedAt,
      publishedAt: state.publishedAt,
      metrics: getMetrics(),
      activity: getRecentActivity(20),
      media: listMedia(),
      inquiries: listInquiries(25),
      subscribers: listSubscribers(100),
    });
  });

  app.put('/api/admin/cms/draft', requireAdmin, (req, res) => {
    const rawDraft = req.body?.draft;
    const section =
      typeof req.body?.section === 'string' ? req.body.section.slice(0, 80) : 'Content';
    if (!rawDraft || typeof rawDraft !== 'object') {
      res.status(400).json({ error: 'Invalid CMS payload.' });
      return;
    }
    const sanitized = sanitizeCmsPayload(rawDraft as SiteCmsData);
    const updatedAt = saveDraftCms(sanitized, section);
    res.json({
      ok: true,
      draft: sanitized,
      updatedAt,
      activity: getRecentActivity(20),
    });
  });

  app.post('/api/admin/cms/publish', requireAdmin, (req, res) => {
    const rawDraft = req.body?.draft;
    const override =
      rawDraft && typeof rawDraft === 'object'
        ? sanitizeCmsPayload(rawDraft as SiteCmsData)
        : undefined;
    const result = publishCms(override);
    res.json({
      ok: true,
      ...result,
      metrics: getMetrics(),
      activity: getRecentActivity(20),
    });
  });

  app.post('/api/admin/cms/undo', requireAdmin, (_req, res) => {
    const result = undoLastPublish();
    if (!result) {
      res.status(400).json({ error: 'No earlier published snapshot is available to undo.' });
      return;
    }
    res.json({
      ok: true,
      published: result.restored,
      draft: result.restored,
      historyCount: result.historyCount,
      metrics: getMetrics(),
      activity: getRecentActivity(20),
    });
  });

  app.post('/api/admin/cms/reset-theme', requireAdmin, (_req, res) => {
    const current = getCmsState();
    const updated: SiteCmsData = {
      ...current.draft,
      theme: { ...DEFAULT_THEME },
      typography: { ...DEFAULT_TYPOGRAPHY },
    };
    const updatedAt = saveDraftCms(updated, 'Theme & Typography Reset');
    res.json({ ok: true, draft: updated, updatedAt, activity: getRecentActivity(20) });
  });

  // ---------- PROTECTED MEDIA UPLOAD / EDIT / DELETE ----------

  app.post('/api/admin/media', requireAdmin, (req, res) => {
    const { dataUrl, title, description, altText, category, width, height } = req.body ?? {};
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      res.status(400).json({ error: 'Please provide a valid JPG, PNG, or WebP image.' });
      return;
    }

    const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) {
      res.status(400).json({ error: 'Only JPG, PNG, and WebP image formats are supported.' });
      return;
    }

    const mimeType = match[1];
    const spec = ALLOWED_IMAGE_TYPES[mimeType];
    if (!spec) {
      res.status(400).json({ error: 'Unsupported image format.' });
      return;
    }

    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length === 0 || buffer.length > 8 * 1024 * 1024) {
      res.status(400).json({ error: 'Image file must be under 8 MB.' });
      return;
    }
    if (!spec.check(buffer)) {
      res.status(400).json({ error: 'Uploaded file contents do not match the declared image format.' });
      return;
    }

    const id = crypto.randomUUID();
    const safeFilename = `${id}${spec.ext}`;
    const resolvedTarget = path.resolve(UPLOADS_DIR, safeFilename);
    if (!resolvedTarget.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid upload destination.' });
      return;
    }

    fs.writeFileSync(resolvedTarget, buffer);

    const asset = insertMediaAsset({
      id,
      filename: safeFilename,
      url: `/uploads/${safeFilename}`,
      title: (typeof title === 'string' && title.trim().slice(0, 120)) || 'Untitled Photo',
      description: typeof description === 'string' ? description.trim().slice(0, 500) : '',
      altText: typeof altText === 'string' ? altText.trim().slice(0, 200) : '',
      category: (typeof category === 'string' && category.trim().slice(0, 60)) || 'Exhibitions',
      mimeType,
      sizeBytes: buffer.length,
      width: typeof width === 'number' && Number.isFinite(width) ? Math.round(width) : null,
      height: typeof height === 'number' && Number.isFinite(height) ? Math.round(height) : null,
    });

    res.status(201).json({ ok: true, asset, media: listMedia(), activity: getRecentActivity(20) });
  });

  app.put('/api/admin/media/:id', requireAdmin, (req, res) => {
    const id = String(req.params.id ?? '');
    const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
    const description =
      typeof req.body?.description === 'string' ? req.body.description.trim().slice(0, 500) : '';
    const altText =
      typeof req.body?.altText === 'string' ? req.body.altText.trim().slice(0, 200) : '';
    const category =
      typeof req.body?.category === 'string' ? req.body.category.trim().slice(0, 60) : 'Exhibitions';

    if (!title) {
      res.status(400).json({ error: 'Photo title is required.' });
      return;
    }

    const updated = updateMediaAsset(id, { title, description, altText, category });
    if (!updated) {
      res.status(404).json({ error: 'Photo not found.' });
      return;
    }
    res.json({ ok: true, media: listMedia(), activity: getRecentActivity(20) });
  });

  app.delete('/api/admin/media/:id', requireAdmin, (req, res) => {
    const id = String(req.params.id ?? '');
    const result = deleteMediaAsset(id);
    if (!result.deleted) {
      res.status(404).json({ error: 'Photo not found.' });
      return;
    }

    if (result.isUploaded && result.filename) {
      const target = path.resolve(UPLOADS_DIR, path.basename(result.filename));
      if (target.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(target)) {
        try {
          fs.unlinkSync(target);
        } catch {
          // Ignore file removal errors if already gone
        }
      }
    }

    res.json({ ok: true, media: listMedia(), activity: getRecentActivity(20) });
  });

  // ---------- BACKUP & RESTORE ----------

  app.get('/api/admin/backup', requireAdmin, (_req, res) => {
    const state = getCmsState();
    const payload = {
      app: 'Science City Kolkata CMS',
      exportedAt: new Date().toISOString(),
      version: 1,
      published: state.published,
      draft: state.draft,
      media: listMedia(),
    };
    res.setHeader('Content-Type', 'application/json');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="science-city-backup-${new Date().toISOString().slice(0, 10)}.json"`
    );
    res.send(JSON.stringify(payload, null, 2));
  });

  app.post('/api/admin/restore', requireAdmin, (req, res) => {
    const backup = req.body?.backup;
    const candidate = backup?.draft ?? backup?.published ?? backup;
    if (!candidate || typeof candidate !== 'object' || !candidate.hero || !Array.isArray(candidate.attractions)) {
      res.status(400).json({ error: 'Invalid backup file structure.' });
      return;
    }
    const sanitized = sanitizeCmsPayload(candidate as SiteCmsData);
    saveDraftCms(sanitized, 'Backup Restore');
    const published = req.body?.publishImmediately ? publishCms(sanitized) : null;
    res.json({
      ok: true,
      draft: sanitized,
      published: published?.published ?? getCmsState().published,
      activity: getRecentActivity(20),
    });
  });

  // Handle unmatched /api routes with JSON 404
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // ---------- VITE DEV OR PRODUCTION STATIC ----------
  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const srcAssetsDir = path.resolve(process.cwd(), 'src/assets');
    if (fs.existsSync(srcAssetsDir)) {
      app.use('/src/assets', express.static(srcAssetsDir));
    }
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Science City Kolkata server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

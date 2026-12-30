import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type {
  ActivityEntry,
  DashboardMetrics,
  InquiryRecord,
  MediaAsset,
  SiteCmsData,
} from '../shared/cmsTypes.ts';
import { DEFAULT_CMS_DATA, DEFAULT_IMAGES } from '../shared/defaultCms.ts';

export const DATA_DIR = path.resolve(process.cwd(), 'data');
export const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const DB_PATH = path.resolve(DATA_DIR, 'science_city.sqlite');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);

// Enable WAL mode for safe concurrent reads/writes and durability
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS cms_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    published_json TEXT NOT NULL,
    draft_json TEXT NOT NULL,
    history_json TEXT NOT NULL DEFAULT '[]',
    updated_at TEXT NOT NULL,
    published_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_auth (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    username TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    username TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS media_library (
    id TEXT PRIMARY KEY,
    filename TEXT NOT NULL,
    url TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    alt_text TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'General',
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    width INTEGER,
    height INTEGER,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS activity_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action TEXT NOT NULL,
    section TEXT NOT NULL,
    detail TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS site_metrics (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    visitors_count INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    meta TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS newsletter (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL
  );
`);

function nowIso(): string {
  return new Date().toISOString();
}

// Seed default CMS state and built-in media catalog once if empty
const existingState = db
  .prepare('SELECT id FROM cms_state WHERE id = 1')
  .get() as { id: number } | undefined;

if (!existingState) {
  const initialJson = JSON.stringify(DEFAULT_CMS_DATA);
  const ts = nowIso();
  db.prepare(
    `INSERT INTO cms_state (id, published_json, draft_json, history_json, updated_at, published_at)
     VALUES (1, ?, ?, '[]', ?, ?)`
  ).run(initialJson, initialJson, ts, ts);

  db.prepare(
    `INSERT INTO activity_log (action, section, detail, created_at)
     VALUES (?, ?, ?, ?)`
  ).run(
    'Initialized',
    'System',
    'Seeded initial Science City Kolkata content preserving all existing pages and photography.',
    ts
  );
}

const existingMetrics = db
  .prepare('SELECT id FROM site_metrics WHERE id = 1')
  .get() as { id: number } | undefined;

if (!existingMetrics) {
  db.prepare(
    `INSERT INTO site_metrics (id, visitors_count, updated_at) VALUES (1, 1, ?)`
  ).run(nowIso());
}

const existingMediaCount = db
  .prepare('SELECT COUNT(*) as cnt FROM media_library')
  .get() as { cnt: number };

if (existingMediaCount.cnt === 0) {
  const seedMedia = [
    {
      id: 'seed-hero',
      filename: 'science_city_hero.jpg',
      url: DEFAULT_IMAGES.hero,
      title: 'Twilight Geodesic Pavilion',
      description: 'Main Science City Kolkata architectural dome reflected beside twilight pools.',
      altText: 'Science City Kolkata geodesic dome illuminated at twilight',
      category: 'Architecture',
    },
    {
      id: 'seed-space',
      filename: 'space_theatre_dome.jpg',
      url: DEFAULT_IMAGES.spaceTheatre,
      title: 'Space Theatre Dome',
      description: 'Full-dome spiral galaxy and deep-space projection auditorium.',
      altText: 'Interior of Space Theatre projecting spiral nebula',
      category: 'Space & Astronomy',
    },
    {
      id: 'seed-dynamotion',
      filename: 'dynamotion_hall.jpg',
      url: DEFAULT_IMAGES.dynamotion,
      title: 'Dynamotion Hall Pendulum',
      description: 'Sculptural brass Foucault pendulum and glowing harmonic wave exhibit.',
      altText: 'Dynamotion Hall interior with brass pendulum',
      category: 'Exhibitions',
    },
    {
      id: 'seed-evolution',
      filename: 'evolution_dinosaurs.jpg',
      url: DEFAULT_IMAGES.evolution,
      title: 'Evolution of Life Hall',
      description: 'Prehistoric skeletal mounts and botanical dioramas inside dark navy galleries.',
      altText: 'Dinosaur skeleton exhibit in Evolution of Life gallery',
      category: 'Prehistoric Models',
    },
    {
      id: 'seed-maritime',
      filename: 'exploration_maritime.jpg',
      url: DEFAULT_IMAGES.maritime,
      title: 'Maritime Centre Gallery',
      description: 'Brass celestial globe alongside cutaway historic wooden vessel architecture.',
      altText: 'Maritime Centre globe and ship cross-section',
      category: 'Exhibitions',
    },
    {
      id: 'seed-park',
      filename: 'science_park_tech.jpg',
      url: DEFAULT_IMAGES.sciencePark,
      title: 'Science Park Promenade',
      description: 'Outdoor equatorial sundial sculpture and glowing glass discovery pavilions.',
      altText: 'Outdoor Science Park sundial and domes at twilight',
      category: 'Innovation & Park',
    },
  ];

  const insertMedia = db.prepare(
    `INSERT INTO media_library (id, filename, url, title, description, alt_text, category, mime_type, size_bytes, width, height, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'image/jpeg', 0, NULL, NULL, ?)`
  );
  const ts = nowIso();
  for (const item of seedMedia) {
    insertMedia.run(
      item.id,
      item.filename,
      item.url,
      item.title,
      item.description,
      item.altText,
      item.category,
      ts
    );
  }
}

export function getCmsState(): {
  published: SiteCmsData;
  draft: SiteCmsData;
  historyCount: number;
  updatedAt: string;
  publishedAt: string;
} {
  const row = db
    .prepare(
      'SELECT published_json, draft_json, history_json, updated_at, published_at FROM cms_state WHERE id = 1'
    )
    .get() as {
    published_json: string;
    draft_json: string;
    history_json: string;
    updated_at: string;
    published_at: string;
  };

  const published = mergeWithDefaults(JSON.parse(row.published_json));
  const draft = mergeWithDefaults(JSON.parse(row.draft_json));
  let history: unknown[] = [];
  try {
    history = JSON.parse(row.history_json);
    if (!Array.isArray(history)) history = [];
  } catch {
    history = [];
  }

  return {
    published,
    draft,
    historyCount: history.length,
    updatedAt: row.updated_at,
    publishedAt: row.published_at,
  };
}

function mergeWithDefaults(partial: Partial<SiteCmsData>): SiteCmsData {
  return {
    ...DEFAULT_CMS_DATA,
    ...partial,
    hero: { ...DEFAULT_CMS_DATA.hero, ...(partial.hero ?? {}) },
    intro: { ...DEFAULT_CMS_DATA.intro, ...(partial.intro ?? {}) },
    closingCta: { ...DEFAULT_CMS_DATA.closingCta, ...(partial.closingCta ?? {}) },
    about: { ...DEFAULT_CMS_DATA.about, ...(partial.about ?? {}) },
    visitorInfo: {
      ...DEFAULT_CMS_DATA.visitorInfo,
      ...(partial.visitorInfo ?? {}),
    },
    contact: {
      ...DEFAULT_CMS_DATA.contact,
      ...(partial.contact ?? {}),
      socialLinks: {
        ...DEFAULT_CMS_DATA.contact.socialLinks,
        ...(partial.contact?.socialLinks ?? {}),
      },
    },
    navigation: {
      ...DEFAULT_CMS_DATA.navigation,
      ...(partial.navigation ?? {}),
    },
    theme: { ...DEFAULT_CMS_DATA.theme, ...(partial.theme ?? {}) },
    typography: {
      ...DEFAULT_CMS_DATA.typography,
      ...(partial.typography ?? {}),
    },
    layout: { ...DEFAULT_CMS_DATA.layout, ...(partial.layout ?? {}) },
    seo: { ...DEFAULT_CMS_DATA.seo, ...(partial.seo ?? {}) },
    attractions: Array.isArray(partial.attractions)
      ? partial.attractions
      : DEFAULT_CMS_DATA.attractions,
    gallery: Array.isArray(partial.gallery)
      ? partial.gallery
      : DEFAULT_CMS_DATA.gallery,
    faqs: Array.isArray(partial.faqs) ? partial.faqs : DEFAULT_CMS_DATA.faqs,
  };
}

export function saveDraftCms(draft: SiteCmsData, section = 'Content'): string {
  const ts = nowIso();
  const normalized = mergeWithDefaults(draft);
  db.prepare(
    'UPDATE cms_state SET draft_json = ?, updated_at = ? WHERE id = 1'
  ).run(JSON.stringify(normalized), ts);
  logActivity('Draft Saved', section, `Saved updates to ${section}.`);
  return ts;
}

export function publishCms(draftOverride?: SiteCmsData): {
  published: SiteCmsData;
  draft: SiteCmsData;
  historyCount: number;
  publishedAt: string;
} {
  const current = getCmsState();
  const nextData = draftOverride
    ? mergeWithDefaults(draftOverride)
    : current.draft;

  const row = db
    .prepare('SELECT history_json FROM cms_state WHERE id = 1')
    .get() as { history_json: string };
  let history: SiteCmsData[] = [];
  try {
    const parsed = JSON.parse(row.history_json);
    if (Array.isArray(parsed)) history = parsed;
  } catch {
    history = [];
  }

  history.unshift(current.published);
  history = history.slice(0, 12);

  const ts = nowIso();
  const json = JSON.stringify(nextData);
  db.prepare(
    `UPDATE cms_state
     SET published_json = ?, draft_json = ?, history_json = ?, updated_at = ?, published_at = ?
     WHERE id = 1`
  ).run(json, json, JSON.stringify(history), ts, ts);

  logActivity(
    'Published',
    'Live Website',
    'Published draft changes to the live Science City Kolkata website.'
  );

  return {
    published: nextData,
    draft: nextData,
    historyCount: history.length,
    publishedAt: ts,
  };
}

export function undoLastPublish(): {
  restored: SiteCmsData;
  historyCount: number;
} | null {
  const row = db
    .prepare('SELECT history_json FROM cms_state WHERE id = 1')
    .get() as { history_json: string };

  let history: SiteCmsData[] = [];
  try {
    const parsed = JSON.parse(row.history_json);
    if (Array.isArray(parsed)) history = parsed;
  } catch {
    return null;
  }

  if (history.length === 0) return null;

  const previous = mergeWithDefaults(history.shift()!);
  const ts = nowIso();
  const json = JSON.stringify(previous);
  db.prepare(
    `UPDATE cms_state
     SET published_json = ?, draft_json = ?, history_json = ?, updated_at = ?, published_at = ?
     WHERE id = 1`
  ).run(json, json, JSON.stringify(history), ts, ts);

  logActivity(
    'Undo',
    'Live Website',
    'Reverted website content to the previous published snapshot.'
  );

  return { restored: previous, historyCount: history.length };
}

export function logActivity(
  action: string,
  section: string,
  detail: string
): void {
  db.prepare(
    `INSERT INTO activity_log (action, section, detail, created_at)
     VALUES (?, ?, ?, ?)`
  ).run(action, section, detail, nowIso());
}

export function getRecentActivity(limit = 20): ActivityEntry[] {
  return db
    .prepare(
      `SELECT id, action, section, detail, created_at as createdAt
       FROM activity_log
       ORDER BY id DESC
       LIMIT ?`
    )
    .all(limit) as unknown as ActivityEntry[];
}

export function incrementVisitorCount(): number {
  const ts = nowIso();
  db.prepare(
    `UPDATE site_metrics SET visitors_count = visitors_count + 1, updated_at = ? WHERE id = 1`
  ).run(ts);
  const row = db
    .prepare('SELECT visitors_count FROM site_metrics WHERE id = 1')
    .get() as { visitors_count: number };
  return row.visitors_count;
}

export function getMetrics(): DashboardMetrics {
  const { published } = getCmsState();
  const metrics = db
    .prepare('SELECT visitors_count FROM site_metrics WHERE id = 1')
    .get() as { visitors_count: number };
  const media = db
    .prepare('SELECT COUNT(*) as cnt FROM media_library')
    .get() as { cnt: number };
  const inquiries = db
    .prepare('SELECT COUNT(*) as cnt FROM inquiries')
    .get() as { cnt: number };
  const subscribers = db
    .prepare('SELECT COUNT(*) as cnt FROM newsletter')
    .get() as { cnt: number };

  return {
    totalVisitors: metrics?.visitors_count ?? 0,
    totalGalleryPhotos: published.gallery.length,
    totalSections: published.layout.sections.filter((s) => s.visible).length,
    totalAttractions: published.attractions.length,
    totalMediaUploads: media.cnt,
    totalInquiries: inquiries.cnt,
    totalSubscribers: subscribers.cnt,
  };
}

export function listMedia(): MediaAsset[] {
  return db
    .prepare(
      `SELECT id, filename, url, title, description, alt_text as altText, category,
              mime_type as mimeType, size_bytes as sizeBytes, width, height,
              created_at as createdAt
       FROM media_library
       ORDER BY created_at DESC`
    )
    .all() as unknown as MediaAsset[];
}

export function insertMediaAsset(asset: Omit<MediaAsset, 'createdAt'>): MediaAsset {
  const ts = nowIso();
  db.prepare(
    `INSERT INTO media_library (id, filename, url, title, description, alt_text, category, mime_type, size_bytes, width, height, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    asset.id,
    asset.filename,
    asset.url,
    asset.title,
    asset.description,
    asset.altText,
    asset.category,
    asset.mimeType,
    asset.sizeBytes,
    asset.width,
    asset.height,
    ts
  );
  logActivity('Photo Uploaded', 'Media Library', `Uploaded "${asset.title}".`);
  return { ...asset, createdAt: ts };
}

export function updateMediaAsset(
  id: string,
  updates: { title: string; description: string; altText: string; category: string }
): boolean {
  const res = db
    .prepare(
      `UPDATE media_library
       SET title = ?, description = ?, alt_text = ?, category = ?
       WHERE id = ?`
    )
    .run(updates.title, updates.description, updates.altText, updates.category, id);
  if (res.changes > 0) {
    logActivity('Photo Updated', 'Media Library', `Updated metadata for "${updates.title}".`);
    return true;
  }
  return false;
}

export function deleteMediaAsset(id: string): { deleted: boolean; filename?: string; isUploaded?: boolean } {
  const existing = db
    .prepare('SELECT filename, url, title FROM media_library WHERE id = ?')
    .get() as { filename: string; url: string; title: string } | undefined;

  if (!existing) return { deleted: false };

  db.prepare('DELETE FROM media_library WHERE id = ?').run(id);
  logActivity('Photo Deleted', 'Media Library', `Removed "${existing.title}".`);
  return {
    deleted: true,
    filename: existing.filename,
    isUploaded: existing.url.startsWith('/uploads/'),
  };
}

export function addInquiry(record: {
  type: 'contact' | 'booking';
  name: string;
  email: string;
  phone: string;
  message: string;
  meta?: string;
}): void {
  db.prepare(
    `INSERT INTO inquiries (type, name, email, phone, message, meta, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    record.type,
    record.name,
    record.email,
    record.phone,
    record.message,
    record.meta ?? '',
    nowIso()
  );
}

export function listInquiries(limit = 30): InquiryRecord[] {
  return db
    .prepare(
      `SELECT id, type, name, email, phone, message, meta, created_at as createdAt
       FROM inquiries
       ORDER BY id DESC
       LIMIT ?`
    )
    .all(limit) as unknown as InquiryRecord[];
}

export function addSubscriber(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  const res = db
    .prepare(
      `INSERT OR IGNORE INTO newsletter (email, created_at) VALUES (?, ?)`
    )
    .run(normalized, nowIso());
  return res.changes > 0;
}

export function listSubscribers(limit = 100): Array<{ id: number; email: string; createdAt: string }> {
  return db
    .prepare(
      `SELECT id, email, created_at as createdAt
       FROM newsletter
       ORDER BY id DESC
       LIMIT ?`
    )
    .all(limit) as unknown as Array<{ id: number; email: string; createdAt: string }>;
}

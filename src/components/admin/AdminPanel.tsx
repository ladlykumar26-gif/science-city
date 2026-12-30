import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Download,
  Eye,
  FileText,
  Globe,
  Home,
  Image as ImageIcon,
  Images,
  LayoutDashboard,
  LayoutTemplate,
  Lock,
  LogOut,
  Menu,
  Palette,
  Phone,
  Save,
  Search,
  Settings,
  Type,
  Undo2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import type {
  ActivityEntry,
  DashboardMetrics,
  InquiryRecord,
  MediaAsset,
  SiteCmsData,
} from '../../../shared/cmsTypes';
import { DEFAULT_CMS_DATA } from '../../../shared/defaultCms';
import { useCms } from '../../context/CmsContext';
import { BrandMark } from '../BrandMark';
import { AdminLogin } from './AdminLogin';
import {
  AboutEditor,
  AttractionsEditor,
  ContactAndVisitorEditor,
  GalleryEditor,
  HomepageEditor,
  SeoEditor,
} from './ContentEditors';
import { ColorEditor, FontEditor, LayoutEditor } from './DesignEditors';
import { LivePreviewPanel } from './LivePreviewPanel';
import { MediaManager } from './MediaManager';
import {
  ADMIN_CARD_CLASS,
  ADMIN_FIELD_CLASS,
  ADMIN_LABEL_CLASS,
  type AdminSectionId,
} from './adminTypes';

interface AdminPanelProps {
  onBackToSite: () => void;
}

const SIDEBAR_ITEMS: Array<{
  id: AdminSectionId;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'homepage', label: 'Homepage Editor', icon: Home },
  { id: 'about', label: 'About Us Editor', icon: FileText },
  { id: 'attractions', label: 'Attractions Manager', icon: Compass },
  { id: 'gallery', label: 'Gallery Manager', icon: Images },
  { id: 'media', label: 'Photo Upload', icon: ImageIcon },
  { id: 'colors', label: 'Color Customization', icon: Palette },
  { id: 'fonts', label: 'Font Settings', icon: Type },
  { id: 'layout', label: 'Layout Editor', icon: LayoutTemplate },
  { id: 'contact', label: 'Contact Information', icon: Phone },
  { id: 'seo', label: 'SEO Settings', icon: Search },
  { id: 'preview', label: 'Live Website Preview', icon: Eye },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function AdminPanel({ onBackToSite }: AdminPanelProps) {
  const { applyPublishedLocally } = useCms();

  // Bearer token held strictly in JS/React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [envConfigured, setEnvConfigured] = useState(false);
  const [weakPasswordWarning, setWeakPasswordWarning] = useState(false);

  const [activeSection, setActiveSection] = useState<AdminSectionId>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [draft, setDraft] = useState<SiteCmsData>(DEFAULT_CMS_DATA);
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [historyCount, setHistoryCount] = useState(0);
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [subscribers, setSubscribers] = useState<
    Array<{ id: number; email: string; createdAt: string }>
  >([]);
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalVisitors: 0,
    totalGalleryPhotos: 6,
    totalSections: 8,
    totalAttractions: 8,
    totalMediaUploads: 6,
    totalInquiries: 0,
    totalSubscribers: 0,
  });

  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  // Settings form state
  const [currentPwd, setCurrentPwd] = useState('');
  const [newUser, setNewUser] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const restoreInputRef = useRef<HTMLInputElement | null>(null);

  const notify = useCallback(
    (message: string, type: 'success' | 'error' = 'success') => {
      setToast({ message, type });
      window.setTimeout(() => {
        setToast((prev) => (prev?.message === message ? null : prev));
      }, 4200);
    },
    []
  );

  useEffect(() => {
    fetch('/api/admin/auth/status')
      .then((r) => r.json())
      .then((data) => {
        setNeedsSetup(Boolean(data?.needsSetup));
        setEnvConfigured(Boolean(data?.envConfigured));
        setWeakPasswordWarning(Boolean(data?.weakPasswordWarning));
      })
      .catch(() => {})
      .finally(() => setAuthChecking(false));
  }, []);

  const loadAdminData = useCallback(
    async (activeToken: string) => {
      try {
        const res = await fetch('/api/admin/cms', {
          headers: { Authorization: `Bearer ${activeToken}` },
          cache: 'no-store',
        });
        if (res.status === 401) {
          setToken(null);
          notify('Session expired. Please sign in again.', 'error');
          return;
        }
        const data = await res.json();
        if (!res.ok) {
          notify(data?.error || 'Could not load CMS data.', 'error');
          return;
        }
        setDraft(data.draft);
        setPublishedAt(data.publishedAt);
        setHistoryCount(data.historyCount ?? 0);
        setMetrics(data.metrics);
        setActivity(data.activity ?? []);
        setMedia(data.media ?? []);
        setInquiries(data.inquiries ?? []);
        setSubscribers(data.subscribers ?? []);
        setHasUnsaved(false);
        applyPublishedLocally(data.published, data.publishedAt);
      } catch {
        notify('Network error loading CMS data.', 'error');
      }
    },
    [applyPublishedLocally, notify]
  );

  useEffect(() => {
    if (token) {
      loadAdminData(token);
    }
  }, [token, loadAdminData]);

  const handleAuthenticated = (
    newToken: string,
    user: string,
    weakWarning: boolean
  ) => {
    setToken(newToken);
    setUsername(user);
    setNewUser(user);
    setNeedsSetup(false);
    setWeakPasswordWarning(weakWarning);
    notify(`Welcome back, ${user}.`);
  };

  const handleLogout = async () => {
    if (token) {
      try {
        await fetch('/api/admin/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // Ignore network errors on logout
      }
    }
    setToken(null);
    setUsername(null);
    setHasUnsaved(false);
    onBackToSite();
  };

  const updateDraft = (next: SiteCmsData) => {
    setDraft(next);
    setHasUnsaved(true);
  };

  const saveDraft = async (sectionLabel = 'Content') => {
    if (!token) return;
    setBusy(true);
    try {
      const res = await fetch('/api/admin/cms/draft', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ draft, section: sectionLabel }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data?.error || 'Could not save draft.', 'error');
        return;
      }
      setDraft(data.draft);
      setActivity(data.activity ?? []);
      setHasUnsaved(false);
      notify('Draft saved to database.');
    } catch {
      notify('Network error while saving draft.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const publishChanges = async () => {
    if (!token) return;
    setBusy(true);
    try {
      const res = await fetch('/api/admin/cms/publish', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ draft }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data?.error || 'Could not publish changes.', 'error');
        return;
      }
      setDraft(data.draft);
      setPublishedAt(data.publishedAt);
      setHistoryCount(data.historyCount ?? 0);
      setMetrics(data.metrics);
      setActivity(data.activity ?? []);
      setHasUnsaved(false);
      applyPublishedLocally(data.published, data.publishedAt);
      notify('Published! Changes are now live on Science City Kolkata.');
    } catch {
      notify('Network error while publishing.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const undoPublish = async () => {
    if (!token) return;
    setBusy(true);
    try {
      const res = await fetch('/api/admin/cms/undo', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data?.error || 'No earlier version to undo.', 'error');
        return;
      }
      setDraft(data.draft);
      setHistoryCount(data.historyCount ?? 0);
      setMetrics(data.metrics);
      setActivity(data.activity ?? []);
      setHasUnsaved(false);
      applyPublishedLocally(data.published);
      notify('Reverted live website to previous snapshot.');
    } catch {
      notify('Network error during undo.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      const res = await fetch('/api/admin/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: currentPwd,
          newUsername: newUser,
          newPassword: newPwd,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data?.error || 'Could not update password.', 'error');
        return;
      }
      setCurrentPwd('');
      setNewPwd('');
      setWeakPasswordWarning(false);
      notify('Admin credentials updated securely.');
    } catch {
      notify('Network error updating credentials.', 'error');
    }
  };

  const handleExportBackup = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/admin/backup', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        notify('Backup export failed.', 'error');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `science-city-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      notify('Backup JSON downloaded.');
    } catch {
      notify('Error downloading backup.', 'error');
    }
  };

  const handleRestoreFile = (file: File | undefined) => {
    if (!file || !token) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const res = await fetch('/api/admin/restore', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ backup: parsed, publishImmediately: false }),
        });
        const data = await res.json();
        if (!res.ok) {
          notify(data?.error || 'Restore failed.', 'error');
          return;
        }
        setDraft(data.draft);
        setActivity(data.activity ?? []);
        setHasUnsaved(true);
        notify('Backup restored into Draft. Review and click Publish Changes.');
      } catch {
        notify('Invalid backup JSON file.', 'error');
      }
    };
    reader.readAsText(file);
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#05070F] flex items-center justify-center text-sm text-[#A7B0C4]">
        Checking secure session...
      </div>
    );
  }

  if (!token) {
    return (
      <AdminLogin
        needsSetup={needsSetup}
        envConfigured={envConfigured}
        onAuthenticated={handleAuthenticated}
        onBackToSite={onBackToSite}
      />
    );
  }

  const sectionTitle =
    SIDEBAR_ITEMS.find((s) => s.id === activeSection)?.label ?? 'Dashboard';

  return (
    <div className="min-h-screen bg-[#05070F] text-[#F5F3EE] flex flex-col lg:flex-row">
      {/* Mobile Sidebar Overlay */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* Luxury Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 shrink-0 bg-gradient-to-b from-[#070B1A] via-[#090D24] to-[#120B2B] border-r border-[#D4AF37]/18 flex flex-col transition-transform duration-200 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-18 px-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandMark className="w-7 h-7 shrink-0" />
            <div className="truncate">
              <p className="font-display text-xs tracking-[0.14em] text-[#F5F3EE] truncate">
                SCIENCE CITY
              </p>
              <p className="text-[10px] font-mono text-[#EBD07A]">
                Admin CMS
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="lg:hidden p-1 text-[#A7B0C4]"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {SIDEBAR_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveSection(id);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-[13px] font-medium transition-colors cursor-pointer text-left ${
                  active
                    ? 'bg-[#D4AF37]/16 text-[#EBD07A] border border-[#D4AF37]/38'
                    : 'text-[#B7C0D4] hover:text-[#F5F3EE] hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.65} />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={onBackToSite}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-[#C8CFE0] hover:text-[#EBD07A] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span>View Public Website</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-[#E08A92] hover:text-[#FFB3BA] hover:bg-[#3A1622]/40 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-30 bg-[#070B1A]/94 backdrop-blur-md border-b border-[#D4AF37]/18 px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 text-[#F5F3EE] border border-white/12 cursor-pointer"
              aria-label="Open admin navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="truncate">
              <h1 className="font-display text-base sm:text-lg text-[#F5F3EE] truncate">
                {sectionTitle}
              </h1>
              <p className="text-[11px] text-[#8E98B0] truncate">
                Signed in as {username}
                {hasUnsaved ? ' · Unsaved draft changes' : ' · Synced with database'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={busy || historyCount === 0}
              onClick={undoPublish}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#C8CFE0] border border-white/15 hover:border-[#D4AF37] disabled:opacity-35 cursor-pointer"
              title="Undo last publish"
            >
              <Undo2 className="w-3.5 h-3.5" />
              Undo
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('preview')}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs text-[#C8CFE0] border border-white/15 hover:border-[#D4AF37] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Preview
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => saveDraft(sectionTitle)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#EBD07A] border border-[#D4AF37]/45 hover:bg-[#D4AF37]/12 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Save Draft</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={publishChanges}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] hover:brightness-110 cursor-pointer disabled:opacity-50"
            >
              Publish
            </button>
          </div>
        </header>

        {/* Weak Password Security Reminder */}
        {weakPasswordWarning && (
          <div className="px-4 sm:px-6 py-3 bg-[#361B23]/80 border-b border-[#D4AF37]/30 flex items-center justify-between gap-4 text-xs text-[#FFE5B8]">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#EBD07A] shrink-0" />
              <span>
                You are using a short demo/development password. Change it in
                Settings or Secrets before public production deployment.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveSection('settings')}
              className="underline whitespace-nowrap text-[#EBD07A] cursor-pointer"
            >
              Open Settings
            </button>
          </div>
        )}

        {/* Active Section Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeSection === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: 'Total Website Visitors',
                    value: metrics.totalVisitors,
                    icon: Users,
                  },
                  {
                    label: 'Gallery Photos',
                    value: metrics.totalGalleryPhotos,
                    icon: Images,
                  },
                  {
                    label: 'Active Home Sections',
                    value: metrics.totalSections,
                    icon: LayoutTemplate,
                  },
                  {
                    label: 'Visitor Inquiries',
                    value: metrics.totalInquiries,
                    icon: Phone,
                  },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className={ADMIN_CARD_CLASS}>
                    <div className="flex items-center justify-between text-[#EBD07A] mb-3">
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                      <span className="text-[11px] font-mono text-[#8E98B0]">
                        Live DB
                      </span>
                    </div>
                    <p className="font-display text-3xl text-[#F5F3EE] tabular-nums">
                      {value.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-[#A7B0C4] mt-1">{label}</p>
                  </div>
                ))}
              </div>

              {/* Quick Edit Shortcuts */}
              <div className={ADMIN_CARD_CLASS}>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <div>
                    <h2 className="font-display text-lg text-[#F5F3EE]">
                      Quick Edit Actions
                    </h2>
                    <p className="text-xs text-[#8E98B0]">
                      Last published:{' '}
                      {publishedAt
                        ? new Date(publishedAt).toLocaleString()
                        : 'Initial seed'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSection('preview')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs text-[#EBD07A] border border-[#D4AF37]/45 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" /> Website Preview
                    </button>
                    <button
                      type="button"
                      onClick={publishChanges}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] cursor-pointer"
                    >
                      Save &amp; Publish
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(
                    [
                      ['homepage', 'Edit Homepage'],
                      ['media', 'Upload Photos'],
                      ['colors', 'Change Colors'],
                      ['fonts', 'Typography'],
                      ['attractions', 'Attractions'],
                      ['gallery', 'Gallery Order'],
                      ['layout', 'Layout Editor'],
                      ['contact', 'Contact & FAQ'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveSection(id)}
                      className="p-3.5 text-left text-xs font-medium bg-[#070C1B] border border-white/12 hover:border-[#D4AF37] text-[#DCE0EC] hover:text-[#EBD07A] transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Activity Log */}
                <div className={ADMIN_CARD_CLASS}>
                  <h2 className="font-display text-lg text-[#F5F3EE] mb-4">
                    Recent Updates
                  </h2>
                  <div className="divide-y divide-white/10 max-h-80 overflow-y-auto">
                    {activity.length === 0 ? (
                      <p className="text-xs text-[#8E98B0] py-4">
                        No recent updates recorded yet.
                      </p>
                    ) : (
                      activity.map((entry) => (
                        <div key={entry.id} className="py-3 space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[#EBD07A]">
                              {entry.action} · {entry.section}
                            </span>
                            <span className="text-[11px] font-mono text-[#727D99]">
                              {new Date(entry.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </div>
                          <p className="text-xs text-[#B7C0D4]">{entry.detail}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Visitor Inquiries */}
                <div className={ADMIN_CARD_CLASS}>
                  <h2 className="font-display text-lg text-[#F5F3EE] mb-4">
                    Visitor Inquiries &amp; Newsletter ({metrics.totalSubscribers})
                  </h2>
                  <div className="divide-y divide-white/10 max-h-80 overflow-y-auto">
                    {inquiries.length === 0 ? (
                      <p className="text-xs text-[#8E98B0] py-4">
                        Submissions from Contact Us and Ticket Planner will appear here.
                      </p>
                    ) : (
                      inquiries.map((inq) => (
                        <div key={inq.id} className="py-3 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[#F5F3EE]">
                              {inq.name} ({inq.type})
                            </span>
                            <span className="text-[11px] font-mono text-[#EBD07A]">
                              {inq.email}
                            </span>
                          </div>
                          <p className="text-xs text-[#B7C0D4]">{inq.message}</p>
                          {inq.meta && (
                            <p className="text-[11px] text-[#8E98B0]">{inq.meta}</p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'homepage' && (
            <HomepageEditor draft={draft} media={media} onChange={updateDraft} />
          )}

          {activeSection === 'about' && (
            <AboutEditor draft={draft} media={media} onChange={updateDraft} />
          )}

          {activeSection === 'attractions' && (
            <AttractionsEditor draft={draft} media={media} onChange={updateDraft} />
          )}

          {activeSection === 'gallery' && (
            <GalleryEditor draft={draft} media={media} onChange={updateDraft} />
          )}

          {activeSection === 'media' && (
            <MediaManager
              media={media}
              draft={draft}
              token={token}
              onMediaChange={setMedia}
              onDraftChange={(next) => {
                setDraft(next);
                setHasUnsaved(true);
              }}
              onNotify={notify}
            />
          )}

          {activeSection === 'colors' && (
            <ColorEditor draft={draft} onChange={updateDraft} />
          )}

          {activeSection === 'fonts' && (
            <FontEditor draft={draft} onChange={updateDraft} />
          )}

          {activeSection === 'layout' && (
            <LayoutEditor draft={draft} onChange={updateDraft} />
          )}

          {activeSection === 'contact' && (
            <ContactAndVisitorEditor draft={draft} onChange={updateDraft} />
          )}

          {activeSection === 'seo' && (
            <SeoEditor draft={draft} onChange={updateDraft} />
          )}

          {activeSection === 'preview' && <LivePreviewPanel draft={draft} />}

          {activeSection === 'settings' && (
            <div className="space-y-6">
              {/* Password Change */}
              <div className={ADMIN_CARD_CLASS}>
                <div className="flex items-center gap-2.5 mb-4">
                  <Lock className="w-5 h-5 text-[#EBD07A]" />
                  <h2 className="font-display text-lg text-[#F5F3EE]">
                    Administrator Credentials
                  </h2>
                </div>
                {envConfigured ? (
                  <p className="text-sm text-[#B7C0D4] leading-relaxed">
                    Login credentials are currently controlled by{' '}
                    <span className="font-mono text-[#EBD07A]">ADMIN_USER</span>{' '}
                    and{' '}
                    <span className="font-mono text-[#EBD07A]">
                      ADMIN_PASSWORD
                    </span>{' '}
                    in your project&rsquo;s Secrets panel. Update them there to
                    rotate your production password.
                  </p>
                ) : (
                  <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
                    <div>
                      <label className={ADMIN_LABEL_CLASS}>Current Password</label>
                      <input
                        type="password"
                        value={currentPwd}
                        onChange={(e) => setCurrentPwd(e.target.value)}
                        className={ADMIN_FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label className={ADMIN_LABEL_CLASS}>New Username</label>
                      <input
                        type="text"
                        value={newUser}
                        onChange={(e) => setNewUser(e.target.value)}
                        className={ADMIN_FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label className={ADMIN_LABEL_CLASS}>
                        New Password (min 6 chars)
                      </label>
                      <input
                        type="password"
                        value={newPwd}
                        onChange={(e) => setNewPwd(e.target.value)}
                        className={ADMIN_FIELD_CLASS}
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-2.5 text-xs font-semibold text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] cursor-pointer"
                    >
                      Update Credentials
                    </button>
                  </form>
                )}
              </div>

              {/* Backup & Restore */}
              <div className={ADMIN_CARD_CLASS}>
                <h2 className="font-display text-lg text-[#F5F3EE] mb-2">
                  Backup &amp; Restore
                </h2>
                <p className="text-sm text-[#A7B0C4] mb-5">
                  Download a complete JSON snapshot of all Science City Kolkata
                  content, design tokens, layout, and SEO settings, or restore a
                  saved backup into your draft.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Export Full Backup
                  </button>
                  <input
                    ref={restoreInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => handleRestoreFile(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => restoreInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs text-[#EBD07A] border border-[#D4AF37]/45 hover:bg-[#D4AF37]/12 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    Restore Backup JSON
                  </button>
                </div>
              </div>

              {/* Newsletter List */}
              <div className={ADMIN_CARD_CLASS}>
                <h2 className="font-display text-lg text-[#F5F3EE] mb-3">
                  Newsletter Subscribers ({subscribers.length})
                </h2>
                {subscribers.length === 0 ? (
                  <p className="text-xs text-[#8E98B0]">
                    No newsletter subscribers yet.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {subscribers.map((sub) => (
                      <span
                        key={sub.id}
                        className="px-3 py-1.5 text-xs font-mono bg-[#070C1B] border border-white/12 text-[#C8CFE0]"
                      >
                        {sub.email}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-[120] flex items-center gap-2.5 px-4 py-3 text-xs shadow-2xl border animate-modal-in ${
            toast.type === 'success'
              ? 'bg-[#0D1A2E] border-[#D4AF37]/50 text-[#F5F3EE]'
              : 'bg-[#3A1622] border-[#E06C75]/55 text-[#FFD2D6]'
          }`}
          role="status"
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#EBD07A] shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

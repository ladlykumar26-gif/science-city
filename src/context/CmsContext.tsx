import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { SiteCmsData } from '../../shared/cmsTypes';
import { DEFAULT_CMS_DATA } from '../../shared/defaultCms';

interface CmsContextValue {
  cms: SiteCmsData;
  isPreview: boolean;
  publishedAt: string | null;
  totalVisitors: number;
  refreshPublished: () => Promise<void>;
  applyPublishedLocally: (next: SiteCmsData, publishedAt?: string) => void;
}

const CmsContext = createContext<CmsContextValue>({
  cms: DEFAULT_CMS_DATA,
  isPreview: false,
  publishedAt: null,
  totalVisitors: 0,
  refreshPublished: async () => {},
  applyPublishedLocally: () => {},
});

export function useCms(): CmsContextValue {
  return useContext(CmsContext);
}

export function buildCmsCssVars(cms: SiteCmsData): React.CSSProperties {
  const { theme, typography } = cms;
  const headingTransform =
    typography.headingStyle === 'uppercase' ? 'uppercase' : 'none';
  const headingTracking =
    typography.headingStyle === 'tracked'
      ? '0.14em'
      : typography.headingStyle === 'uppercase'
        ? '0.09em'
        : '0.04em';

  return {
    ['--cms-primary' as string]: theme.primaryColor,
    ['--cms-secondary' as string]: theme.secondaryColor,
    ['--cms-bg' as string]: theme.backgroundColor,
    ['--cms-header' as string]: theme.headerColor,
    ['--cms-footer' as string]: theme.footerColor,
    ['--cms-btn' as string]: theme.buttonColor,
    ['--cms-btn-text' as string]: theme.buttonTextColor,
    ['--cms-text' as string]: theme.textColor,
    ['--cms-heading' as string]: theme.headingColor,
    ['--cms-nav' as string]: theme.navColor,
    ['--cms-card' as string]: theme.cardBgColor,
    ['--cms-font-heading' as string]: `"${typography.headingFont}", Georgia, serif`,
    ['--cms-font-body' as string]: `"${typography.paragraphFont}", system-ui, sans-serif`,
    ['--cms-font-size' as string]: `${typography.baseFontSize}px`,
    ['--cms-heading-weight' as string]: String(typography.headingWeight),
    ['--cms-body-weight' as string]: String(typography.bodyWeight),
    ['--cms-line-height' as string]: String(typography.lineSpacing),
    ['--cms-text-align' as string]: typography.textAlign,
    ['--cms-heading-transform' as string]: headingTransform,
    ['--cms-heading-tracking' as string]: headingTracking,
  };
}

function updateMetaTag(selector: string, attribute: string, value: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property="')) {
      const m = /property="([^"]+)"/.exec(selector);
      if (m) el.setAttribute('property', m[1]);
    } else if (selector.includes('name="')) {
      const m = /name="([^"]+)"/.exec(selector);
      if (m) el.setAttribute('name', m[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
}

export function CmsProvider({ children }: { children: ReactNode }) {
  const [cms, setCms] = useState<SiteCmsData>(DEFAULT_CMS_DATA);
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [totalVisitors, setTotalVisitors] = useState(0);

  const refreshPublished = useCallback(async () => {
    try {
      const res = await fetch('/api/cms/public', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.cms) {
        setCms(data.cms);
        setPublishedAt(data.publishedAt ?? null);
      }
      if (typeof data?.metrics?.totalVisitors === 'number') {
        setTotalVisitors(data.metrics.totalVisitors);
      }
    } catch {
      // Keep defaults gracefully if API is temporarily unreachable
    }
  }, []);

  useEffect(() => {
    refreshPublished();
  }, [refreshPublished]);

  // Record visit once per browser session
  useEffect(() => {
    const key = 'sck_visit_recorded';
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, '1');
    fetch('/api/analytics/visit', { method: 'POST' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (typeof d?.totalVisitors === 'number') {
          setTotalVisitors(d.totalVisitors);
        }
      })
      .catch(() => {});
  }, []);

  // Sync live SEO tags whenever published CMS updates
  useEffect(() => {
    if (cms.seo.metaDescription) {
      updateMetaTag('meta[name="description"]', 'content', cms.seo.metaDescription);
    }
    if (cms.seo.ogTitle) {
      updateMetaTag('meta[property="og:title"]', 'content', cms.seo.ogTitle);
      updateMetaTag('meta[name="twitter:title"]', 'content', cms.seo.ogTitle);
    }
    if (cms.seo.ogDescription) {
      updateMetaTag('meta[property="og:description"]', 'content', cms.seo.ogDescription);
      updateMetaTag('meta[name="twitter:description"]', 'content', cms.seo.ogDescription);
    }
    if (cms.seo.keywords) {
      updateMetaTag('meta[name="keywords"]', 'content', cms.seo.keywords);
    }
  }, [cms.seo]);

  const applyPublishedLocally = useCallback(
    (next: SiteCmsData, ts?: string) => {
      setCms(next);
      if (ts) setPublishedAt(ts);
    },
    []
  );

  return (
    <CmsContext.Provider
      value={{
        cms,
        isPreview: false,
        publishedAt,
        totalVisitors,
        refreshPublished,
        applyPublishedLocally,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function CmsPreviewProvider({
  cms,
  children,
}: {
  cms: SiteCmsData;
  children: ReactNode;
}) {
  return (
    <CmsContext.Provider
      value={{
        cms,
        isPreview: true,
        publishedAt: null,
        totalVisitors: 0,
        refreshPublished: async () => {},
        applyPublishedLocally: () => {},
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export type PageId =
  | 'home'
  | 'about'
  | 'attractions'
  | 'gallery'
  | 'visitor-info'
  | 'contact'
  | 'admin';

export type AttractionCategory =
  | 'All'
  | 'Space & Cinema'
  | 'Science Galleries'
  | 'Natural History'
  | 'Outdoor & Interactive';

export interface AttractionItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<AttractionCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  experienceDuration: string;
  audience: string;
  image?: string;
  artworkVariant?: 'exploration' | 'stereoscopic' | 'interactive';
  featured?: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Architecture'
  | 'Space & Astronomy'
  | 'Exhibitions'
  | 'Prehistoric Models'
  | 'Innovation & Park';

export interface GalleryPhoto {
  id: string;
  figure: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  locationNote: string;
  image: string;
}

export interface FAQEntry {
  id: string;
  question: string;
  answer: string;
}

export interface TicketTier {
  id: string;
  label: string;
  description: string;
  samplePriceInr: number;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface HoursRow {
  day: string;
  hours: string;
  status: string;
}

export type HomepageSectionId =
  | 'hero'
  | 'stats'
  | 'intro'
  | 'featured-attractions'
  | 'gallery-preview'
  | 'visitor-snapshot'
  | 'faq'
  | 'closing-cta';

export interface HomepageSectionConfig {
  id: HomepageSectionId;
  label: string;
  visible: boolean;
  backgroundOverride: string;
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  headerColor: string;
  footerColor: string;
  buttonColor: string;
  buttonTextColor: string;
  textColor: string;
  headingColor: string;
  navColor: string;
  cardBgColor: string;
}

export type FontOption =
  | 'Cinzel'
  | 'Playfair Display'
  | 'Poppins'
  | 'Montserrat'
  | 'Roboto'
  | 'Inter'
  | 'Manrope';

export interface TypographySettings {
  fontFamily: FontOption;
  headingFont: FontOption;
  paragraphFont: FontOption;
  baseFontSize: number;
  headingWeight: 400 | 500 | 600 | 700;
  bodyWeight: 400 | 500 | 600;
  textAlign: 'left' | 'center' | 'justify';
  lineSpacing: number;
  headingStyle: 'normal' | 'uppercase' | 'tracked';
}

export interface NavigationSettings {
  homeLabel: string;
  aboutLabel: string;
  attractionsLabel: string;
  galleryLabel: string;
  visitorInfoLabel: string;
  contactLabel: string;
  ctaLabel: string;
  adminFooterLabel: string;
}

export interface SocialLinks {
  website: string;
  instagram: string;
  youtube: string;
  share: string;
}

export interface LayoutSettings {
  sections: HomepageSectionConfig[];
  buttonStyle: 'gold-gradient' | 'solid' | 'outline';
  footerStyle: 'standard' | 'compact';
  showSculpture3D: boolean;
}

export interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  keywords: string;
}

export interface SiteCmsData {
  brandName: string;
  hero: {
    kicker: string;
    heading: string;
    subtitle: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    backgroundImage: string;
    stats: StatItem[];
  };
  intro: {
    kicker: string;
    heading: string;
    body1: string;
    body2: string;
    ctaText: string;
    image: string;
  };
  closingCta: {
    heading: string;
    subtitle: string;
    primaryCtaText: string;
    secondaryCtaText: string;
  };
  about: {
    kicker: string;
    heading: string;
    subtitle: string;
    bannerImage: string;
    historyTitle: string;
    historyLead: string;
    historyBody2: string;
    sideImage: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    timeline: TimelineEntry[];
    whyKicker: string;
    innovationHeading: string;
    innovationImage: string;
    educationTitle: string;
    educationText: string;
    innovationTitle: string;
    innovationText: string;
  };
  attractions: AttractionItem[];
  gallery: GalleryPhoto[];
  visitorInfo: {
    streetAddress: string;
    city: string;
    state: string;
    country: string;
    fullAddress: string;
    mapsUrl: string;
    samplePhone: string;
    sampleEmail: string;
    whatsappNumber: string;
    sampleNotice: string;
    hoursNotice: string;
    ticketNotice: string;
    gettingThereTitle: string;
    gettingThereBody: string;
    gettingThereNote: string;
    hours: HoursRow[];
    ticketOptions: TicketTier[];
  };
  contact: {
    heading: string;
    subtitle: string;
    formHeading: string;
    formSubtitle: string;
    footerTagline: string;
    footerNote: string;
    newsletterHeading: string;
    newsletterSubtitle: string;
    copyrightText: string;
    socialLinks: SocialLinks;
  };
  faqs: FAQEntry[];
  navigation: NavigationSettings;
  theme: ThemeSettings;
  typography: TypographySettings;
  layout: LayoutSettings;
  seo: SeoSettings;
}

export interface MediaAsset {
  id: string;
  filename: string;
  url: string;
  title: string;
  description: string;
  altText: string;
  category: string;
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  createdAt: string;
}

export interface ActivityEntry {
  id: number;
  action: string;
  section: string;
  detail: string;
  createdAt: string;
}

export interface InquiryRecord {
  id: number;
  type: 'contact' | 'booking';
  name: string;
  email: string;
  phone: string;
  message: string;
  meta: string;
  createdAt: string;
}

export interface DashboardMetrics {
  totalVisitors: number;
  totalGalleryPhotos: number;
  totalSections: number;
  totalAttractions: number;
  totalMediaUploads: number;
  totalInquiries: number;
  totalSubscribers: number;
}

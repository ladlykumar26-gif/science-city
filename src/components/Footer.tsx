import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Share2,
  Shield,
  Youtube,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { PageId } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  const { cms, isPreview } = useCms();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const navLinks: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: cms.navigation.homeLabel },
    { id: 'about', label: cms.navigation.aboutLabel },
    { id: 'attractions', label: cms.navigation.attractionsLabel },
    { id: 'gallery', label: cms.navigation.galleryLabel },
    { id: 'visitor-info', label: cms.navigation.visitorInfoLabel },
    { id: 'contact', label: cms.navigation.contactLabel },
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      return;
    }
    if (!isPreview) {
      try {
        await fetch('/api/public/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.trim() }),
        });
      } catch {
        // Still acknowledge gracefully in UI
      }
    }
    setStatus('subscribed');
    setEmail('');
  };

  const socialEntries = [
    { label: 'Website', icon: Globe, url: cms.contact.socialLinks.website, fallback: 'about' as PageId },
    { label: 'Instagram', icon: Instagram, url: cms.contact.socialLinks.instagram, fallback: 'gallery' as PageId },
    { label: 'YouTube', icon: Youtube, url: cms.contact.socialLinks.youtube, fallback: 'attractions' as PageId },
    { label: 'Share', icon: Share2, url: cms.contact.socialLinks.share, fallback: 'contact' as PageId },
  ];

  return (
    <footer
      className="relative"
      style={{
        backgroundColor: cms.theme.footerColor,
        borderTop: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 20%, transparent)`,
      }}
    >
      {/* Newsletter Ribbon */}
      {cms.layout.footerStyle !== 'compact' && (
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2.5">
              <p
                className="text-xs font-mono tracking-[0.16em]"
                style={{ color: cms.theme.primaryColor }}
              >
                Dispatches &amp; Exhibitions
              </p>
              <h2 className="text-2xl sm:text-3xl">
                {cms.contact.newsletterHeading}
              </h2>
              <p className="text-sm text-[#A7B0C4] max-w-xl">
                {cms.contact.newsletterSubtitle}
              </p>
            </div>

            <div className="lg:col-span-6">
              {status === 'subscribed' ? (
                <div
                  className="flex items-center gap-3 p-4 text-sm"
                  style={{
                    backgroundColor: cms.theme.cardBgColor,
                    border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 40%, transparent)`,
                  }}
                >
                  <Check
                    className="w-5 h-5 shrink-0"
                    style={{ color: cms.theme.primaryColor }}
                  />
                  <span>Thank you for subscribing to Science City dispatches.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3"
                  noValidate
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3.5 text-sm border border-white/16 text-[#F5F3EE] placeholder:text-[#727D99] outline-none"
                    style={{ backgroundColor: cms.theme.cardBgColor }}
                  />
                  <button
                    type="submit"
                    data-btn-style={cms.layout.buttonStyle}
                    className="cms-btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.08em] whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
              {status === 'error' && (
                <p className="text-xs text-[#F2B5A7] mt-2" role="alert">
                  Please enter a valid email address.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <BrandMark className="w-8 h-8" />
            <span
              className="text-sm tracking-[0.14em] font-semibold"
              style={{
                fontFamily: 'var(--cms-font-heading)',
                color: cms.theme.headingColor,
              }}
            >
              {cms.brandName}
            </span>
          </button>
          <p className="text-sm leading-relaxed text-[#A7B0C4] max-w-sm">
            {cms.contact.footerTagline}
          </p>
          <div className="flex items-center gap-3 pt-1">
            {socialEntries.map(({ label, icon: Icon, url, fallback }) =>
              url ? (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 border border-white/15 bg-[#0A0F20] text-[#C8CFE0] hover:border-[#D4AF37] hover:text-[#EBD07A] transition-colors flex items-center justify-center"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.6} />
                </a>
              ) : (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNavigate(fallback)}
                  aria-label={`Explore ${label}`}
                  className="w-10 h-10 border border-white/15 bg-[#0A0F20] text-[#C8CFE0] hover:border-[#D4AF37] hover:text-[#EBD07A] transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.6} />
                </button>
              )
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h3
            className="text-xs tracking-[0.16em]"
            style={{ color: cms.theme.primaryColor }}
          >
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm text-[#B7C0D4]">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="hover:text-[#F5F3EE] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <h3
            className="text-xs tracking-[0.16em]"
            style={{ color: cms.theme.primaryColor }}
          >
            Visitor Address
          </h3>
          <ul className="space-y-3 text-sm text-[#B7C0D4]">
            <li className="flex items-start gap-2.5">
              <MapPin
                className="w-4 h-4 shrink-0 mt-1"
                style={{ color: cms.theme.primaryColor }}
              />
              <span>{cms.visitorInfo.fullAddress}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone
                className="w-4 h-4 shrink-0 mt-1"
                style={{ color: cms.theme.primaryColor }}
              />
              <span>{cms.visitorInfo.samplePhone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail
                className="w-4 h-4 shrink-0 mt-1"
                style={{ color: cms.theme.primaryColor }}
              />
              <span className="break-all">{cms.visitorInfo.sampleEmail}</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <h3
            className="text-xs tracking-[0.16em]"
            style={{ color: cms.theme.primaryColor }}
          >
            Plan &amp; Manage
          </h3>
          <p className="text-sm leading-relaxed text-[#A7B0C4]">
            Review visitor timings and pass tiers, or sign in to manage site
            content and photography.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.06em] transition-colors cursor-pointer"
              style={{
                color: cms.theme.primaryColor,
                border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 50%, transparent)`,
              }}
            >
              {cms.navigation.ctaLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.06em] text-[#C8CFE0] border border-white/15 hover:border-[#D4AF37]/60 hover:text-[#EBD07A] transition-colors cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" style={{ color: cms.theme.primaryColor }} />
              {cms.navigation.adminFooterLabel}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar with Admin Panel access link */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E98B0]">
          <p>
            © {new Date().getFullYear()} {cms.contact.copyrightText}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>{cms.contact.footerNote}</span>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 text-[#EBD07A] hover:text-[#F5F3EE] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              {cms.navigation.adminFooterLabel}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

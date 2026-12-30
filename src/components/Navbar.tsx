import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { PageId } from '../types';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenBooking: () => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  onOpenBooking,
}: NavbarProps) {
  const { cms, isPreview } = useCms();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: cms.navigation.homeLabel },
    { id: 'about', label: cms.navigation.aboutLabel },
    { id: 'attractions', label: cms.navigation.attractionsLabel },
    { id: 'gallery', label: cms.navigation.galleryLabel },
    { id: 'visitor-info', label: cms.navigation.visitorInfoLabel },
    { id: 'contact', label: cms.navigation.contactLabel },
  ];

  useEffect(() => {
    if (isPreview) return;
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isPreview]);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const positionClass = isPreview ? 'sticky top-0' : 'fixed top-0';

  return (
    <header
      className={`${positionClass} inset-x-0 z-50 transition-all duration-300`}
      style={{
        backgroundColor:
          scrolled || mobileOpen || isPreview
            ? `color-mix(in srgb, ${cms.theme.headerColor} 94%, transparent)`
            : 'transparent',
        borderBottom:
          scrolled || mobileOpen || isPreview
            ? `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 20%, transparent)`
            : '1px solid transparent',
        backdropFilter: scrolled || mobileOpen ? 'blur(12px)' : undefined,
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left group cursor-pointer"
        >
          <BrandMark className="w-8 h-8 transition-transform duration-300 group-hover:rotate-12" />
          <span
            className="text-sm sm:text-[15px] tracking-[0.14em] font-semibold"
            style={{
              fontFamily: 'var(--cms-font-heading)',
              color: cms.theme.headingColor,
            }}
          >
            {cms.brandName}
          </span>
        </button>

        {/* Zone 2: Primary navigation links */}
        <nav
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const active = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
                style={{
                  color: active ? cms.theme.primaryColor : cms.theme.navColor,
                }}
              >
                {link.label}
                <span
                  className="absolute left-0 right-0 bottom-0 h-px transition-transform duration-200 origin-left"
                  style={{
                    backgroundColor: cms.theme.primaryColor,
                    transform: active ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            data-btn-style={cms.layout.buttonStyle}
            className="cms-btn-primary hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {cms.navigation.ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 transition-colors cursor-pointer"
            style={{ color: cms.theme.textColor }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden px-5 py-5 space-y-1"
          style={{
            backgroundColor: cms.theme.headerColor,
            borderTop: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 18%, transparent)`,
          }}
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => {
            const active = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="w-full text-left px-3 py-3 text-sm font-medium transition-colors cursor-pointer"
                style={{
                  color: active ? cms.theme.primaryColor : cms.theme.navColor,
                  backgroundColor: active
                    ? `color-mix(in srgb, ${cms.theme.primaryColor} 12%, transparent)`
                    : 'transparent',
                }}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-4 mt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              data-btn-style={cms.layout.buttonStyle}
              className="cms-btn-primary w-full py-3 text-xs font-semibold tracking-[0.08em] cursor-pointer"
            >
              {cms.navigation.ctaLabel}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

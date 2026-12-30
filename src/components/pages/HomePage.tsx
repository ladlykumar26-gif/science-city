import { ArrowRight, Clock, Compass, MapPin, Ticket } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { Attraction, HomepageSectionId, PageId } from '../../types';
import { AttractionArtwork, ResilientImage } from '../AttractionArtwork';
import { CelestialSculpture } from '../CelestialSculpture';
import { FaqSection } from '../FaqSection';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectAttraction: (attraction: Attraction) => void;
  onOpenLightbox: (index: number) => void;
  onOpenBooking: (preferredAttraction?: string) => void;
}

export function HomePage({
  onNavigate,
  onSelectAttraction,
  onOpenLightbox,
  onOpenBooking,
}: HomePageProps) {
  const { cms, isPreview } = useCms();
  const featured = cms.attractions.filter((item) => item.featured).slice(0, 6);

  const renderSection = (id: HomepageSectionId, bgOverride: string) => {
    const style = bgOverride ? { backgroundColor: bgOverride } : undefined;

    switch (id) {
      case 'hero':
        return (
          <section
            key="hero"
            className={`relative flex flex-col justify-between overflow-hidden ${
              isPreview ? 'min-h-[540px]' : 'min-h-[100svh]'
            }`}
            style={style ?? { backgroundColor: cms.theme.backgroundColor }}
          >
            <div className="absolute inset-0">
              <ResilientImage
                src={cms.hero.backgroundImage}
                alt={cms.hero.heading}
                fallbackTitle={cms.brandName}
                className="w-full h-full object-cover object-center scale-[1.02]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(90deg, color-mix(in srgb, ${cms.theme.backgroundColor} 92%, transparent) 0%, color-mix(in srgb, ${cms.theme.backgroundColor} 66%, transparent) 55%, color-mix(in srgb, ${cms.theme.secondaryColor} 50%, transparent) 100%)`,
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, color-mix(in srgb, ${cms.theme.backgroundColor} 55%, transparent) 0%, transparent 45%, ${cms.theme.backgroundColor} 100%)`,
                }}
              />
            </div>

            {cms.layout.showSculpture3D && !isPreview && (
              <div className="hidden md:block absolute right-0 lg:right-[4%] top-1/2 -translate-y-1/2 w-[380px] h-[380px] lg:w-[520px] lg:h-[520px] xl:w-[580px] xl:h-[580px] z-[2] opacity-88">
                <CelestialSculpture className="w-full h-full" />
              </div>
            )}

            <div className="relative z-10 flex-1 flex items-center pt-28 pb-16 sm:pt-32">
              <div className="max-w-7xl mx-auto w-full px-5 sm:px-8">
                <div className="max-w-2xl space-y-6">
                  <p
                    className="text-xs font-mono tracking-[0.2em]"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    {cms.hero.kicker}
                  </p>

                  <h1
                    className="leading-[1.12]"
                    style={{ fontSize: 'clamp(2.25rem, 4.6vw, 4.1rem)' }}
                  >
                    {cms.hero.heading}
                  </h1>

                  <div className="w-28 h-px gold-rule-left" />

                  <p className="cms-body-copy text-base sm:text-xl text-[#D8DDE9] max-w-xl">
                    {cms.hero.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('attractions')}
                      data-btn-style={cms.layout.buttonStyle}
                      className="cms-btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.1em] cursor-pointer"
                    >
                      {cms.hero.primaryCtaText}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.1em] transition-all duration-200 cursor-pointer"
                      style={{
                        color: cms.theme.textColor,
                        backgroundColor: `color-mix(in srgb, ${cms.theme.cardBgColor} 78%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 45%, transparent)`,
                      }}
                    >
                      {cms.hero.secondaryCtaText}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-8 flex items-center justify-between text-xs text-[#A7B0C4]">
              <span className="truncate">{cms.visitorInfo.fullAddress}</span>
              <a
                href="#introduction"
                className="hidden sm:inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                style={{ color: cms.theme.primaryColor }}
              >
                Scroll to Explore
              </a>
            </div>
          </section>
        );

      case 'stats':
        return (
          <section
            key="stats"
            className="relative z-10 border-y"
            style={{
              backgroundColor: bgOverride || `color-mix(in srgb, ${cms.theme.cardBgColor} 72%, ${cms.theme.backgroundColor})`,
              borderColor: `color-mix(in srgb, ${cms.theme.primaryColor} 18%, transparent)`,
            }}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {cms.hero.stats.map((stat, idx) => (
                <div
                  key={`${stat.label}-${idx}`}
                  className="py-8 px-4 sm:px-8 text-center lg:text-left space-y-1"
                >
                  <p
                    className="text-2xl sm:text-3xl tabular-nums tracking-wide"
                    style={{
                      fontFamily: 'var(--cms-font-heading)',
                      color: cms.theme.primaryColor,
                    }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium" style={{ color: cms.theme.headingColor }}>
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#9AA4BC]">{stat.detail}</p>
                </div>
              ))}
            </div>
          </section>
        );

      case 'intro':
        return (
          <section
            key="intro"
            id="introduction"
            className="py-20 sm:py-28"
            style={style}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p
                  className="text-xs font-mono tracking-[0.18em]"
                  style={{ color: cms.theme.primaryColor }}
                >
                  {cms.intro.kicker}
                </p>
                <h2 className="text-3xl sm:text-4xl leading-tight">
                  {cms.intro.heading}
                </h2>
                <div className="w-20 h-px gold-rule-left" />
                <p className="cms-body-copy text-[15px] sm:text-base text-[#C4CBE0] max-w-xl">
                  {cms.intro.body1}
                </p>
                <p className="cms-body-copy text-[15px] text-[#A7B0C4] max-w-xl">
                  {cms.intro.body2}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] transition-colors cursor-pointer"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    {cms.intro.ctaText}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[340px]">
                <div
                  className="h-full overflow-hidden"
                  style={{
                    border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 22%, transparent)`,
                  }}
                >
                  <ResilientImage
                    src={cms.intro.image}
                    alt={cms.intro.heading}
                    fallbackTitle={cms.brandName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        );

      case 'featured-attractions':
        return (
          <section
            key="featured-attractions"
            className="py-20 sm:py-28 border-t border-white/8"
            style={
              style ?? {
                background: `linear-gradient(180deg, ${cms.theme.backgroundColor} 0%, color-mix(in srgb, ${cms.theme.secondaryColor} 35%, ${cms.theme.backgroundColor}) 50%, ${cms.theme.backgroundColor} 100%)`,
              }
            }
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <div className="space-y-3 max-w-2xl">
                  <p
                    className="text-xs font-mono tracking-[0.18em]"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    Curated Galleries &amp; Pavilions
                  </p>
                  <h2 className="text-3xl sm:text-4xl">Featured Attractions</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('attractions')}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] transition-colors self-start md:self-auto cursor-pointer"
                  style={{ color: cms.theme.primaryColor }}
                >
                  View All {cms.attractions.length} Attractions
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                {featured.map((item) => (
                  <article
                    key={item.id}
                    className="group luxury-panel luxury-panel-hover flex flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#070A16]">
                      <AttractionArtwork
                        attraction={item}
                        className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080D1C]/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <div
                          className="flex items-center gap-2 text-xs font-mono"
                          style={{ color: cms.theme.primaryColor }}
                        >
                          <span>{item.index}.</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#A7B0C4]">{item.category}</span>
                        </div>
                        <h3 className="text-xl">{item.title}</h3>
                        <p className="cms-body-copy text-sm text-[#B7C0D4]">
                          {item.shortDescription}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectAttraction(item)}
                        className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] transition-colors pt-3 border-t border-white/10 w-full justify-between cursor-pointer"
                        style={{ color: cms.theme.primaryColor }}
                      >
                        <span>Explore More</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );

      case 'gallery-preview':
        return (
          <section
            key="gallery-preview"
            className="py-20 sm:py-24 border-t border-white/8"
            style={style}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="space-y-3">
                  <p
                    className="text-xs font-mono tracking-[0.18em]"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    Visual Archive
                  </p>
                  <h2 className="text-3xl sm:text-4xl">Inside Science City</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] transition-colors self-start md:self-auto cursor-pointer"
                  style={{ color: cms.theme.primaryColor }}
                >
                  Open Full Gallery
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {cms.gallery.slice(0, 3).map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenLightbox(idx)}
                    className="group relative aspect-[4/3] overflow-hidden border border-white/10 hover:border-[#D4AF37]/45 transition-colors text-left cursor-pointer"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070F]/88 via-[#05070F]/20 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5">
                      <p
                        className="text-[11px] font-mono"
                        style={{ color: cms.theme.primaryColor }}
                      >
                        {item.figure} · {item.category}
                      </p>
                      <p
                        className="text-lg mt-0.5"
                        style={{
                          fontFamily: 'var(--cms-font-heading)',
                          color: cms.theme.headingColor,
                        }}
                      >
                        {item.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        );

      case 'visitor-snapshot':
        return (
          <section
            key="visitor-snapshot"
            className="py-20 sm:py-24 border-y"
            style={{
              backgroundColor:
                bgOverride ||
                `color-mix(in srgb, ${cms.theme.cardBgColor} 65%, ${cms.theme.backgroundColor})`,
              borderColor: `color-mix(in srgb, ${cms.theme.primaryColor} 18%, transparent)`,
            }}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-4 space-y-4">
                  <p
                    className="text-xs font-mono tracking-[0.18em]"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    Visitor Information
                  </p>
                  <h2 className="text-3xl">Plan Your Visit</h2>
                  <p className="cms-body-copy text-sm text-[#B7C0D4]">
                    {cms.visitorInfo.hoursNotice}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenBooking()}
                      data-btn-style={cms.layout.buttonStyle}
                      className="cms-btn-primary inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.08em] cursor-pointer"
                    >
                      {cms.navigation.ctaLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('visitor-info')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium border border-white/18 hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
                      style={{ color: cms.theme.textColor }}
                    >
                      Full Guide
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-8 grid sm:grid-cols-3 gap-6">
                  <div className="luxury-panel p-6 space-y-3">
                    <MapPin
                      className="w-5 h-5"
                      style={{ color: cms.theme.primaryColor }}
                      strokeWidth={1.6}
                    />
                    <h3 className="text-lg">Location</h3>
                    <p className="text-sm leading-relaxed text-[#B7C0D4]">
                      {cms.visitorInfo.fullAddress}
                    </p>
                  </div>

                  <div className="luxury-panel p-6 space-y-3">
                    <Clock
                      className="w-5 h-5"
                      style={{ color: cms.theme.primaryColor }}
                      strokeWidth={1.6}
                    />
                    <h3 className="text-lg">Opening Hours</h3>
                    <p className="text-sm leading-relaxed text-[#B7C0D4]">
                      {cms.visitorInfo.hours[0]?.hours ??
                        'Verify official schedule before travel.'}
                    </p>
                  </div>

                  <div className="luxury-panel p-6 space-y-3">
                    <Ticket
                      className="w-5 h-5"
                      style={{ color: cms.theme.primaryColor }}
                      strokeWidth={1.6}
                    />
                    <h3 className="text-lg">Tickets</h3>
                    <p className="text-sm leading-relaxed text-[#B7C0D4]">
                      Sample pass tiers are provided in our planner. Confirm
                      current tariffs through authorized booking channels.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'faq':
        return (
          <div key="faq" style={style}>
            <FaqSection compact />
          </div>
        );

      case 'closing-cta':
        return (
          <section
            key="closing-cta"
            className="py-20 sm:py-24 border-t border-white/10"
            style={
              style ?? {
                background: `linear-gradient(135deg, ${cms.theme.cardBgColor} 0%, ${cms.theme.secondaryColor} 55%, ${cms.theme.backgroundColor} 100%)`,
              }
            }
          >
            <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-6">
              <Compass
                className="w-8 h-8 mx-auto"
                style={{ color: cms.theme.primaryColor }}
                strokeWidth={1.3}
              />
              <h2 className="text-3xl sm:text-4xl">{cms.closingCta.heading}</h2>
              <p className="text-sm sm:text-base text-[#C4CBE0] max-w-2xl mx-auto leading-relaxed">
                {cms.closingCta.subtitle}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('attractions')}
                  data-btn-style={cms.layout.buttonStyle}
                  className="cms-btn-primary px-7 py-3.5 text-xs font-semibold tracking-[0.1em] cursor-pointer"
                >
                  {cms.closingCta.primaryCtaText}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 text-xs font-semibold tracking-[0.1em] transition-colors cursor-pointer"
                  style={{
                    color: cms.theme.textColor,
                    border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 45%, transparent)`,
                  }}
                >
                  {cms.closingCta.secondaryCtaText}
                </button>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="animate-page-in">
      {cms.layout.sections
        .filter((s) => s.visible)
        .map((s) => renderSection(s.id, s.backgroundOverride))}
    </div>
  );
}

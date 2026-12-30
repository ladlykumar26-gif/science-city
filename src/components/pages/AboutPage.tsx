import { ArrowRight, BookOpen, Compass, Lightbulb, Target } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { PageId } from '../../types';
import { ResilientImage } from '../AttractionArtwork';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { cms } = useCms();

  return (
    <div className="animate-page-in pt-24 sm:pt-28 pb-20">
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <ResilientImage
            src={cms.about.bannerImage}
            alt={cms.about.heading}
            fallbackTitle={cms.about.heading}
            className="w-full h-full object-cover opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05070F]/85 via-[#070B19]/88 to-[#05070F]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p
            className="text-xs font-mono tracking-[0.2em]"
            style={{ color: cms.theme.primaryColor }}
          >
            {cms.about.kicker}
          </p>
          <h1 className="text-4xl sm:text-5xl max-w-3xl leading-tight">
            {cms.about.heading}
          </h1>
          <div className="w-24 h-px gold-rule-left" />
          <p className="cms-body-copy text-base sm:text-lg text-[#C8CFE0] max-w-2xl">
            {cms.about.subtitle}
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl">{cms.about.historyTitle}</h2>
            <p className="cms-body-copy text-[15px] sm:text-base text-[#C4CBE0] first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-none">
              {cms.about.historyLead}
            </p>
            <p className="cms-body-copy text-[15px] text-[#A7B0C4]">
              {cms.about.historyBody2}
            </p>
          </div>

          <div className="lg:col-span-5 relative min-h-[300px]">
            <div
              className="h-full overflow-hidden"
              style={{
                border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 22%, transparent)`,
              }}
            >
              <ResilientImage
                src={cms.about.sideImage}
                alt={cms.about.historyTitle}
                fallbackTitle={cms.about.historyTitle}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-16 sm:py-20 border-y border-white/10"
        style={{ backgroundColor: `color-mix(in srgb, ${cms.theme.cardBgColor} 65%, ${cms.theme.backgroundColor})` }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-8">
          <div className="luxury-panel p-8 sm:p-10 space-y-4">
            <Target
              className="w-6 h-6"
              style={{ color: cms.theme.primaryColor }}
              strokeWidth={1.5}
            />
            <h2 className="text-2xl">{cms.about.missionTitle}</h2>
            <div className="w-16 h-px gold-rule-left" />
            <p className="cms-body-copy text-sm sm:text-[15px] text-[#C4CBE0]">
              {cms.about.missionText}
            </p>
          </div>

          <div className="luxury-panel p-8 sm:p-10 space-y-4">
            <Compass
              className="w-6 h-6"
              style={{ color: cms.theme.primaryColor }}
              strokeWidth={1.5}
            />
            <h2 className="text-2xl">{cms.about.visionTitle}</h2>
            <div className="w-16 h-px gold-rule-left" />
            <p className="cms-body-copy text-sm sm:text-[15px] text-[#C4CBE0]">
              {cms.about.visionText}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="space-y-3 mb-14 text-center">
            <p
              className="text-xs font-mono tracking-[0.18em]"
              style={{ color: cms.theme.primaryColor }}
            >
              Chapters of Evolution
            </p>
            <h2 className="text-3xl sm:text-4xl">A Living Timeline</h2>
          </div>

          <div className="divide-y divide-white/12 border-y border-white/12">
            {cms.about.timeline.map((entry, idx) => (
              <div
                key={`${entry.year}-${idx}`}
                className="py-8 grid md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <p
                    className="font-mono text-xs"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    0{idx + 1}.
                  </p>
                  <p className="text-xl" style={{ fontFamily: 'var(--cms-font-heading)' }}>
                    {entry.year}
                  </p>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h3 className="text-xl">{entry.title}</h3>
                  <p className="cms-body-copy text-sm sm:text-[15px] text-[#B7C0D4]">
                    {entry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20 sm:py-24 border-t border-white/10"
        style={{ backgroundColor: `color-mix(in srgb, ${cms.theme.cardBgColor} 65%, ${cms.theme.backgroundColor})` }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[300px]">
              <div
                className="h-full overflow-hidden"
                style={{
                  border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 22%, transparent)`,
                }}
              >
                <ResilientImage
                  src={cms.about.innovationImage}
                  alt={cms.about.innovationHeading}
                  fallbackTitle={cms.about.innovationHeading}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
              <div className="space-y-3">
                <p
                  className="text-xs font-mono tracking-[0.18em]"
                  style={{ color: cms.theme.primaryColor }}
                >
                  {cms.about.whyKicker}
                </p>
                <h2 className="text-3xl">{cms.about.innovationHeading}</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <BookOpen
                    className="w-5 h-5"
                    style={{ color: cms.theme.primaryColor }}
                    strokeWidth={1.6}
                  />
                  <h3 className="text-lg">{cms.about.educationTitle}</h3>
                  <p className="text-sm leading-relaxed text-[#B7C0D4]">
                    {cms.about.educationText}
                  </p>
                </div>

                <div className="space-y-2">
                  <Lightbulb
                    className="w-5 h-5"
                    style={{ color: cms.theme.primaryColor }}
                    strokeWidth={1.6}
                  />
                  <h3 className="text-lg">{cms.about.innovationTitle}</h3>
                  <p className="text-sm leading-relaxed text-[#B7C0D4]">
                    {cms.about.innovationText}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('attractions')}
                  data-btn-style={cms.layout.buttonStyle}
                  className="cms-btn-primary inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.08em] cursor-pointer"
                >
                  Explore Attractions
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('visitor-info')}
                  className="px-6 py-3 text-xs font-medium border border-white/18 hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
                  style={{ color: cms.theme.textColor }}
                >
                  Visitor Information
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

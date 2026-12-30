import {
  AlertCircle,
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Ticket,
  Train,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { FaqSection } from '../FaqSection';

interface VisitorInfoPageProps {
  onOpenBooking: () => void;
}

export function VisitorInfoPage({ onOpenBooking }: VisitorInfoPageProps) {
  const { cms } = useCms();

  return (
    <div className="animate-page-in pt-24 sm:pt-28 pb-16">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 border-b border-white/10 space-y-5">
        <p
          className="text-xs font-mono tracking-[0.2em]"
          style={{ color: cms.theme.primaryColor }}
        >
          Essential Guidance
        </p>
        <h1 className="text-4xl sm:text-5xl">Visitor Information</h1>
        <div className="w-24 h-px gold-rule-left" />
        <p className="cms-body-copy text-base text-[#C4CBE0] max-w-2xl">
          Review campus location details, indicative timing notes, and sample
          ticket structures before finalizing your trip to Science City Kolkata.
        </p>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 luxury-panel p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <MapPin
                className="w-5 h-5"
                style={{ color: cms.theme.primaryColor }}
              />
              <h2 className="text-2xl sm:text-3xl">Location &amp; Address</h2>
            </div>

            <dl className="divide-y divide-white/10 border-y border-white/10 text-sm">
              <div className="py-4 grid sm:grid-cols-3 gap-2">
                <dt className="text-[#8E98B0]">Address</dt>
                <dd className="sm:col-span-2">{cms.visitorInfo.fullAddress}</dd>
              </div>
              <div className="py-4 grid sm:grid-cols-3 gap-2">
                <dt className="text-[#8E98B0]">City</dt>
                <dd className="sm:col-span-2">{cms.visitorInfo.city}</dd>
              </div>
              <div className="py-4 grid sm:grid-cols-3 gap-2">
                <dt className="text-[#8E98B0]">State</dt>
                <dd className="sm:col-span-2">{cms.visitorInfo.state}</dd>
              </div>
              <div className="py-4 grid sm:grid-cols-3 gap-2">
                <dt className="text-[#8E98B0]">Country</dt>
                <dd className="sm:col-span-2">{cms.visitorInfo.country}</dd>
              </div>
            </dl>

            <a
              href={cms.visitorInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] transition-colors"
              style={{ color: cms.theme.primaryColor }}
            >
              Open Location in Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5 luxury-panel p-8 sm:p-10 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <Train
                className="w-5 h-5"
                style={{ color: cms.theme.primaryColor }}
              />
              <h2 className="text-2xl">{cms.visitorInfo.gettingThereTitle}</h2>
              <p className="cms-body-copy text-sm text-[#B7C0D4]">
                {cms.visitorInfo.gettingThereBody}
              </p>
              <p className="text-sm leading-relaxed text-[#A7B0C4]">
                {cms.visitorInfo.gettingThereNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-16 sm:py-20 border-y border-white/10"
        style={{ backgroundColor: `color-mix(in srgb, ${cms.theme.cardBgColor} 65%, ${cms.theme.backgroundColor})` }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-2">
            <div
              className="flex items-center gap-2.5"
              style={{ color: cms.theme.primaryColor }}
            >
              <Clock className="w-5 h-5" />
              <span className="text-xs font-mono tracking-[0.16em]">
                Schedule Notice
              </span>
            </div>
            <h2 className="text-3xl">Opening Hours</h2>
          </div>

          <div
            className="flex items-start gap-3 p-4 text-sm text-[#DCE0EC]"
            style={{
              backgroundColor: `color-mix(in srgb, ${cms.theme.secondaryColor} 45%, ${cms.theme.cardBgColor})`,
              border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 32%, transparent)`,
            }}
          >
            <AlertCircle
              className="w-5 h-5 shrink-0 mt-0.5"
              style={{ color: cms.theme.primaryColor }}
            />
            <p>{cms.visitorInfo.hoursNotice}</p>
          </div>

          <div
            className="overflow-x-auto border border-white/12"
            style={{ backgroundColor: cms.theme.cardBgColor }}
          >
            <table className="w-full text-left text-sm">
              <thead
                className="border-b border-white/12 text-xs font-mono"
                style={{ color: cms.theme.primaryColor }}
              >
                <tr>
                  <th className="py-4 px-5 font-medium">Day / Session</th>
                  <th className="py-4 px-5 font-medium">Indicative Hours</th>
                  <th className="py-4 px-5 font-medium">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {cms.visitorInfo.hours.map((row, idx) => (
                  <tr key={`${row.day}-${idx}`}>
                    <td className="py-4 px-5 font-medium whitespace-nowrap">
                      {row.day}
                    </td>
                    <td className="py-4 px-5 text-[#C4CBE0]">{row.hours}</td>
                    <td
                      className="py-4 px-5 text-xs font-mono whitespace-nowrap"
                      style={{ color: cms.theme.primaryColor }}
                    >
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div
                className="flex items-center gap-2.5"
                style={{ color: cms.theme.primaryColor }}
              >
                <Ticket className="w-5 h-5" />
                <span className="text-xs font-mono tracking-[0.16em]">
                  Sample Tariff Preview
                </span>
              </div>
              <h2 className="text-3xl">Ticket Information</h2>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              data-btn-style={cms.layout.buttonStyle}
              className="cms-btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.08em] self-start md:self-auto cursor-pointer"
            >
              {cms.navigation.ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div
            className="flex items-start gap-3 p-4 text-sm text-[#DCE0EC]"
            style={{
              backgroundColor: `color-mix(in srgb, ${cms.theme.secondaryColor} 45%, ${cms.theme.cardBgColor})`,
              border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 32%, transparent)`,
            }}
          >
            <AlertCircle
              className="w-5 h-5 shrink-0 mt-0.5"
              style={{ color: cms.theme.primaryColor }}
            />
            <p>{cms.visitorInfo.ticketNotice}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cms.visitorInfo.ticketOptions.map((option) => (
              <div
                key={option.id}
                className="luxury-panel luxury-panel-hover p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <p
                    className="text-xs font-mono"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    Sample Placeholder
                  </p>
                  <h3 className="text-xl">
                    {option.label.replace(' (Sample)', '')}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B7C0D4]">
                    {option.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-baseline justify-between gap-3">
                  <span
                    className="font-mono tabular-nums text-2xl"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    INR {option.samplePriceInr}
                  </span>
                  <span className="text-xs text-[#8E98B0]">per visitor</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}

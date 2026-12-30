import { useState } from 'react';
import {
  AlertCircle,
  Check,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { ResilientImage } from '../AttractionArtwork';

export function ContactPage() {
  const { cms, isPreview } = useCms();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please share a brief message (at least 10 characters).');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      if (!isPreview) {
        await fetch('/api/public/inquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'contact',
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            message: message.trim(),
          }),
        });
      }
      setSubmitted(true);
    } catch {
      setError('Unable to send message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-page-in pt-24 sm:pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14 border-b border-white/10 space-y-5">
        <p
          className="text-xs font-mono tracking-[0.2em]"
          style={{ color: cms.theme.primaryColor }}
        >
          Get in Touch
        </p>
        <h1 className="text-4xl sm:text-5xl">{cms.contact.heading}</h1>
        <div className="w-24 h-px gold-rule-left" />
        <p className="cms-body-copy text-base text-[#C4CBE0] max-w-2xl">
          {cms.contact.subtitle}
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 space-y-8">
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
          <p>{cms.visitorInfo.sampleNotice}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="luxury-panel p-7 sm:p-8 space-y-6">
              <h2 className="text-2xl">Visitor Desk</h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 shrink-0 mt-0.5"
                    style={{ color: cms.theme.primaryColor }}
                  />
                  <div className="space-y-1">
                    <p
                      className="text-xs font-mono"
                      style={{ color: cms.theme.primaryColor }}
                    >
                      Address
                    </p>
                    <p className="text-[#DCE0EC] leading-relaxed">
                      {cms.visitorInfo.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 shrink-0 mt-0.5"
                    style={{ color: cms.theme.primaryColor }}
                  />
                  <div className="space-y-1">
                    <p
                      className="text-xs font-mono"
                      style={{ color: cms.theme.primaryColor }}
                    >
                      Contact Number
                    </p>
                    <p className="text-[#DCE0EC] font-mono tabular-nums">
                      {cms.visitorInfo.samplePhone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-5 h-5 shrink-0 mt-0.5"
                    style={{ color: cms.theme.primaryColor }}
                  />
                  <div className="space-y-1">
                    <p
                      className="text-xs font-mono"
                      style={{ color: cms.theme.primaryColor }}
                    >
                      Email
                    </p>
                    <p className="text-[#DCE0EC] break-all">
                      {cms.visitorInfo.sampleEmail}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="luxury-panel overflow-hidden flex-1 flex flex-col">
              <div className="relative h-52 sm:h-60 overflow-hidden bg-[#070B18]">
                <ResilientImage
                  src={cms.hero.backgroundImage}
                  alt={cms.brandName}
                  fallbackTitle={cms.brandName}
                  className="w-full h-full object-cover opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D1C] via-[#080D1C]/40 to-transparent" />
                <div className="absolute bottom-4 inset-x-5">
                  <p
                    className="text-xs font-mono"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    Location Reference
                  </p>
                  <p
                    className="text-lg"
                    style={{ fontFamily: 'var(--cms-font-heading)' }}
                  >
                    {cms.visitorInfo.streetAddress}, {cms.visitorInfo.city}
                  </p>
                </div>
              </div>
              <div className="p-6 flex flex-col justify-between gap-4 flex-1">
                <p className="text-xs leading-relaxed text-[#A7B0C4]">
                  Launch Google Maps directly for turn-by-turn directions to
                  Science City Kolkata.
                </p>
                <a
                  href={cms.visitorInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.08em] transition-colors"
                  style={{
                    color: cms.theme.primaryColor,
                    border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 50%, transparent)`,
                  }}
                >
                  Open in Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 luxury-panel p-7 sm:p-10">
            {submitted ? (
              <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center space-y-5">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{
                    border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 55%, transparent)`,
                    backgroundColor: `color-mix(in srgb, ${cms.theme.primaryColor} 14%, transparent)`,
                  }}
                >
                  <Check
                    className="w-7 h-7"
                    style={{ color: cms.theme.primaryColor }}
                  />
                </div>
                <div className="space-y-2 max-w-md">
                  <h2 className="text-2xl sm:text-3xl">Message Received</h2>
                  <p className="text-sm text-[#B7C0D4] leading-relaxed">
                    Thank you, <span className="text-[#F5F3EE]">{name}</span>.
                    Your inquiry has been saved to the Visitor Desk for review.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="px-6 py-3 text-xs font-semibold tracking-[0.08em] cursor-pointer"
                  style={{
                    color: cms.theme.primaryColor,
                    border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 45%, transparent)`,
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl">
                    {cms.contact.formHeading}
                  </h2>
                  <p className="text-sm text-[#A7B0C4]">
                    {cms.contact.formSubtitle}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#C8CFE0]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 text-sm border border-white/15 text-[#F5F3EE] placeholder:text-[#6B7691] outline-none"
                      style={{ backgroundColor: cms.theme.cardBgColor }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#C8CFE0]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm border border-white/15 text-[#F5F3EE] placeholder:text-[#6B7691] outline-none"
                      style={{ backgroundColor: cms.theme.cardBgColor }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-[#C8CFE0]"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 00000 00000"
                    className="w-full px-4 py-3 text-sm border border-white/15 text-[#F5F3EE] placeholder:text-[#6B7691] outline-none"
                    style={{ backgroundColor: cms.theme.cardBgColor }}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#C8CFE0]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your planned visit, group size, or question..."
                    className="w-full px-4 py-3 text-sm border border-white/15 text-[#F5F3EE] placeholder:text-[#6B7691] outline-none resize-y"
                    style={{ backgroundColor: cms.theme.cardBgColor }}
                  />
                </div>

                {error && (
                  <p className="text-xs text-[#F2B5A7]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  data-btn-style={cms.layout.buttonStyle}
                  className="cms-btn-primary group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-xs font-semibold tracking-[0.1em] cursor-pointer disabled:opacity-60"
                >
                  <span>{submitting ? 'Sending...' : 'Submit Message'}</span>
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

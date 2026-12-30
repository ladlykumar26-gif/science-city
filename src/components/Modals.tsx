import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Minus,
  Plus,
  Users,
  X,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { Attraction, GalleryItem } from '../types';
import { AttractionArtwork, ResilientImage } from './AttractionArtwork';

interface AttractionModalProps {
  attraction: Attraction | null;
  onClose: () => void;
  onBookTickets: (preferredAttraction?: string) => void;
}

export function AttractionModal({
  attraction,
  onClose,
  onBookTickets,
}: AttractionModalProps) {
  useEffect(() => {
    if (!attraction) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [attraction, onClose]);

  if (!attraction) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#03040A]/86 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="attraction-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#080D1C] border border-[#D4AF37]/25 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#05070F]/80 text-[#F5F3EE] border border-white/15 hover:border-[#D4AF37] hover:text-[#EBD07A] transition-colors cursor-pointer"
          aria-label="Close attraction details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 relative min-h-[260px] md:min-h-full">
            <AttractionArtwork
              attraction={attraction}
              className="w-full h-full min-h-[260px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080D1C]/85 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#080D1C]/50 pointer-events-none" />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#EBD07A] font-mono">
                <span>{attraction.index}.</span>
                <span aria-hidden="true">·</span>
                <span>{attraction.category}</span>
              </div>

              <div>
                <h2
                  id="attraction-modal-title"
                  className="font-display text-2xl sm:text-3xl text-[#F5F3EE] tracking-wide"
                >
                  {attraction.title}
                </h2>
                <p className="text-sm text-[#A7B0C4] mt-1">
                  {attraction.subtitle}
                </p>
              </div>

              <div className="h-px w-full gold-rule-left" />

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#D7DCEA]">
                {attraction.fullDescription}
              </p>

              <div className="pt-2 space-y-2.5">
                <h3 className="font-display text-xs tracking-[0.16em] text-[#EBD07A]">
                  Key Highlights
                </h3>
                <ul className="space-y-2">
                  {attraction.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#C8CFE0]"
                    >
                      <Check
                        className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                        strokeWidth={1.8}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 grid sm:grid-cols-2 gap-3 border-t border-white/10 text-xs text-[#A7B0C4]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{attraction.experienceDuration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{attraction.audience}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookTickets(attraction.title);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.06em] text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] hover:brightness-110 transition-all cursor-pointer"
              >
                Plan Visit &amp; Tickets
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 text-xs font-medium text-[#E5E8F0] border border-white/18 hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;
  const item = items[activeIndex];
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8 bg-[#03040A]/94 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 z-20 inline-flex items-center justify-center w-11 h-11 bg-[#0A1022]/85 text-[#F5F3EE] border border-white/15 hover:border-[#D4AF37] hover:text-[#EBD07A] transition-colors cursor-pointer"
        aria-label="Close lightbox"
      >
        <X className="w-5 h-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + items.length) % items.length);
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 bg-[#0A1022]/85 text-[#F5F3EE] border border-white/15 hover:border-[#D4AF37] hover:text-[#EBD07A] transition-colors cursor-pointer"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % items.length);
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 bg-[#0A1022]/85 text-[#F5F3EE] border border-white/15 hover:border-[#D4AF37] hover:text-[#EBD07A] transition-colors cursor-pointer"
            aria-label="Next photograph"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        className="animate-modal-in max-w-5xl w-full flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D4AF37]/25 bg-[#070B18]">
          <ResilientImage
            src={item.image}
            alt={item.title}
            fallbackTitle={item.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-mono text-[#EBD07A]">
              {item.figure} · {item.category} · {activeIndex + 1} / {items.length}
            </p>
            <h3 className="font-display text-xl sm:text-2xl text-[#F5F3EE]">
              {item.title}
            </h3>
            <p className="text-sm text-[#B7C0D4]">{item.caption}</p>
          </div>
          <p className="text-xs text-[#8E98B0] whitespace-nowrap">
            {item.locationNote}
          </p>
        </div>
      </div>
    </div>
  );
}

interface BookingModalProps {
  isOpen: boolean;
  initialAttraction?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialAttraction,
  onClose,
}: BookingModalProps) {
  const { cms, isPreview } = useCms();
  const ticketOptions = cms.visitorInfo.ticketOptions;
  const [selectedPass, setSelectedPass] = useState(
    ticketOptions[1]?.id ?? ticketOptions[0]?.id ?? ''
  );
  const [visitDate, setVisitDate] = useState('');
  const [visitors, setVisitors] = useState(2);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pass =
    ticketOptions.find((opt) => opt.id === selectedPass) ?? ticketOptions[0];
  const sampleEstimate = (pass?.samplePriceInr ?? 0) * visitors;

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Please enter your name to generate a sample visit summary.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!visitDate) {
      setError('Please choose a preferred visit date.');
      return;
    }
    setError('');
    if (!isPreview) {
      try {
        await fetch('/api/public/inquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'booking',
            name: guestName.trim(),
            email: guestEmail.trim(),
            phone: '',
            message: `Requested ${pass?.label ?? 'Pass'} for ${visitors} guest(s) on ${visitDate}.`,
            meta: initialAttraction ? `Attraction: ${initialAttraction}` : `Estimate: INR ${sampleEstimate}`,
          }),
        });
      } catch {
        // Ignore network failure gracefully on preview
      }
    }
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6 bg-[#03040A]/86 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#080D1C] border border-[#D4AF37]/30 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 inline-flex items-center justify-center w-9 h-9 text-[#A7B0C4] hover:text-[#EBD07A] border border-white/12 hover:border-[#D4AF37]/50 transition-colors cursor-pointer"
          aria-label="Close ticket inquiry modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-5">
            <div className="mx-auto w-12 h-12 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 flex items-center justify-center">
              <Check className="w-6 h-6 text-[#EBD07A]" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl text-[#F5F3EE]">
                Sample Visit Request Saved
              </h2>
              <p className="text-sm text-[#B7C0D4] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-[#F5F3EE]">{guestName}</span>.
                Your indicative itinerary for{' '}
                <span className="text-[#F5F3EE]">{visitors}</span> guest(s) on{' '}
                <span className="font-mono text-[#EBD07A]">{visitDate}</span>{' '}
                has been recorded in the Visitor Desk.
              </p>
            </div>
            <div className="mx-auto max-w-md p-4 bg-[#0D142A] border border-white/10 text-left space-y-2 text-xs text-[#C8CFE0]">
              <div className="flex justify-between gap-4">
                <span className="text-[#8E98B0]">Selected Pass</span>
                <span className="text-right">{pass?.label}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#8E98B0]">Sample Estimate</span>
                <span className="font-mono tabular-nums text-[#EBD07A]">
                  INR {sampleEstimate.toLocaleString('en-IN')} (unverified)
                </span>
              </div>
              <p className="pt-2 border-t border-white/10 text-[11px] text-[#A7B0C4]">
                {cms.visitorInfo.ticketNotice}
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-7 py-3 text-xs font-semibold tracking-[0.06em] text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] hover:brightness-110 transition-all cursor-pointer"
            >
              Return to Website
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="space-y-2 pr-10">
              <p className="text-xs font-mono text-[#EBD07A]">
                Visitor Planner · Sample Demonstration
              </p>
              <h2
                id="booking-modal-title"
                className="font-display text-2xl sm:text-3xl text-[#F5F3EE]"
              >
                Plan Your Tickets
              </h2>
              {initialAttraction && (
                <p className="text-xs text-[#C8CFE0]">
                  Highlighted experience: {initialAttraction}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2.5 p-3.5 bg-[#1B133A]/55 border border-[#D4AF37]/25 text-xs text-[#DCE0EC] leading-relaxed">
              <Info className="w-4 h-4 text-[#EBD07A] shrink-0 mt-0.5" />
              <span>{cms.visitorInfo.ticketNotice}</span>
            </div>

            <div className="space-y-2.5">
              <label className="block text-xs font-medium text-[#C8CFE0]">
                Select Pass Category
              </label>
              <div className="space-y-2">
                {ticketOptions.map((option) => {
                  const active = selectedPass === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedPass(option.id)}
                      className={`w-full text-left p-4 border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                          : 'border-white/12 bg-[#0C1225] hover:border-white/25'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-[#F5F3EE]">
                          {option.label}
                        </p>
                        <p className="text-xs text-[#A7B0C4]">
                          {option.description}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-sm text-[#EBD07A] whitespace-nowrap">
                        INR {option.samplePriceInr}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="visit-date"
                  className="block text-xs font-medium text-[#C8CFE0]"
                >
                  Preferred Date
                </label>
                <input
                  id="visit-date"
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0C1225] border border-white/15 text-[#F5F3EE] focus:border-[#D4AF37] outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#C8CFE0]">
                  Number of Visitors
                </span>
                <div className="flex items-center justify-between px-3 py-1.5 bg-[#0C1225] border border-white/15">
                  <button
                    type="button"
                    onClick={() => setVisitors((v) => Math.max(1, v - 1))}
                    className="w-8 h-8 inline-flex items-center justify-center text-[#C8CFE0] hover:text-[#EBD07A] cursor-pointer"
                    aria-label="Decrease visitors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono tabular-nums text-sm text-[#F5F3EE]">
                    {visitors}
                  </span>
                  <button
                    type="button"
                    onClick={() => setVisitors((v) => Math.min(20, v + 1))}
                    className="w-8 h-8 inline-flex items-center justify-center text-[#C8CFE0] hover:text-[#EBD07A] cursor-pointer"
                    aria-label="Increase visitors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="guest-name"
                  className="block text-xs font-medium text-[#C8CFE0]"
                >
                  Full Name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0C1225] border border-white/15 text-[#F5F3EE] placeholder:text-[#66708A] focus:border-[#D4AF37] outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="guest-email"
                  className="block text-xs font-medium text-[#C8CFE0]"
                >
                  Email Address
                </label>
                <input
                  id="guest-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0C1225] border border-white/15 text-[#F5F3EE] placeholder:text-[#66708A] focus:border-[#D4AF37] outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-[#F2B5A7]" role="alert">
                {error}
              </p>
            )}

            <div className="pt-4 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] text-[#8E98B0]">
                  Estimated Sample Total
                </p>
                <p className="font-mono tabular-nums text-xl text-[#EBD07A]">
                  INR {sampleEstimate.toLocaleString('en-IN')}
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-xs font-semibold tracking-[0.06em] text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] hover:brightness-110 transition-all cursor-pointer"
              >
                Confirm Sample Inquiry
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

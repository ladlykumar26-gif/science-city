import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';

interface FloatingWhatsAppProps {
  onGoToContact: () => void;
}

export function FloatingWhatsApp({ onGoToContact }: FloatingWhatsAppProps) {
  const { cms, isPreview } = useCms();
  const [open, setOpen] = useState(false);

  if (isPreview) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          className="animate-modal-in w-72 bg-[#090F21]/96 backdrop-blur-md p-4 shadow-2xl space-y-3"
          style={{
            border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 35%, transparent)`,
          }}
          role="dialog"
          aria-label="WhatsApp contact details"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p
                className="text-sm"
                style={{ fontFamily: 'var(--cms-font-heading)', color: cms.theme.headingColor }}
              >
                Visitor Concierge
              </p>
              <p
                className="text-[11px] font-mono mt-0.5"
                style={{ color: cms.theme.primaryColor }}
              >
                {cms.visitorInfo.whatsappNumber}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[#8E98B0] hover:text-[#F5F3EE] p-1 cursor-pointer"
              aria-label="Close concierge notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-[#B7C0D4] leading-relaxed">
            {cms.visitorInfo.sampleNotice}
          </p>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onGoToContact();
            }}
            data-btn-style={cms.layout.buttonStyle}
            className="cms-btn-primary w-full py-2.5 text-xs font-semibold tracking-[0.06em] cursor-pointer"
          >
            Open Contact Form
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-13 h-13 rounded-full shadow-xl hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
        style={{
          background: `linear-gradient(135deg, ${cms.theme.cardBgColor}, ${cms.theme.secondaryColor})`,
          border: `1px solid color-mix(in srgb, ${cms.theme.primaryColor} 60%, transparent)`,
          color: cms.theme.primaryColor,
        }}
        aria-label="WhatsApp contact details"
        aria-expanded={open}
      >
        <MessageCircle className="w-5 h-5" strokeWidth={1.7} />
      </button>
    </div>
  );
}

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCms } from '../context/CmsContext';

interface FaqSectionProps {
  compact?: boolean;
}

export function FaqSection({ compact = false }: FaqSectionProps) {
  const { cms } = useCms();
  const [openId, setOpenId] = useState<string | null>(cms.faqs[0]?.id ?? null);

  const items = compact ? cms.faqs.slice(0, 4) : cms.faqs;

  if (items.length === 0) return null;

  return (
    <section
      className={compact ? 'py-20 sm:py-24' : 'py-16 sm:py-20'}
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center space-y-3 mb-12">
          <p
            className="text-xs font-mono tracking-[0.16em]"
            style={{ color: cms.theme.primaryColor }}
          >
            Visitor Guidance
          </p>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl tracking-wide">
            Frequently Asked Questions
          </h2>
          <div className="mx-auto w-24 h-px gold-rule mt-3" />
        </div>

        <div className="divide-y divide-white/12 border-y border-white/12">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className="text-base sm:text-lg transition-colors"
                    style={{
                      fontFamily: 'var(--cms-font-heading)',
                      color: isOpen
                        ? cms.theme.primaryColor
                        : cms.theme.headingColor,
                    }}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{ color: cms.theme.primaryColor }}
                    strokeWidth={1.6}
                  />
                </button>
                {isOpen && (
                  <div className="cms-body-copy pb-6 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#B7C0D4]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

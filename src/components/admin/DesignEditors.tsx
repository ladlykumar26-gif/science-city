import { ArrowDown, ArrowUp, Eye, EyeOff, RotateCcw } from 'lucide-react';
import type {
  FontOption,
  SiteCmsData,
  ThemeSettings,
} from '../../../shared/cmsTypes';
import { DEFAULT_THEME, DEFAULT_TYPOGRAPHY } from '../../../shared/defaultCms';
import {
  ADMIN_CARD_CLASS,
  ADMIN_FIELD_CLASS,
  ADMIN_LABEL_CLASS,
} from './adminTypes';

const FONT_OPTIONS: FontOption[] = [
  'Cinzel',
  'Playfair Display',
  'Poppins',
  'Montserrat',
  'Roboto',
  'Inter',
  'Manrope',
];

const COLOR_FIELDS: Array<{ key: keyof ThemeSettings; label: string }> = [
  { key: 'primaryColor', label: 'Primary Accent Color' },
  { key: 'secondaryColor', label: 'Secondary (Royal) Color' },
  { key: 'backgroundColor', label: 'Background Color' },
  { key: 'headerColor', label: 'Header Color' },
  { key: 'footerColor', label: 'Footer Color' },
  { key: 'buttonColor', label: 'Button Color' },
  { key: 'buttonTextColor', label: 'Button Text Color' },
  { key: 'textColor', label: 'Body Text Color' },
  { key: 'headingColor', label: 'Heading Color' },
  { key: 'navColor', label: 'Navigation Bar Link Color' },
  { key: 'cardBgColor', label: 'Card Background Color' },
];

export function ColorEditor({
  draft,
  onChange,
}: {
  draft: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
}) {
  const updateColor = (key: keyof ThemeSettings, value: string) => {
    onChange({ ...draft, theme: { ...draft.theme, [key]: value } });
  };

  return (
    <div className="space-y-6">
      <div className={`${ADMIN_CARD_CLASS} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div>
          <h3 className="font-display text-lg text-[#F5F3EE]">
            Theme Palette Customization
          </h3>
          <p className="text-xs text-[#A7B0C4]">
            Customize colors with instant preview. Publish to update the live public website.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ ...draft, theme: { ...DEFAULT_THEME } })}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs text-[#EBD07A] border border-[#D4AF37]/40 hover:bg-[#D4AF37]/10 cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to Default
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {COLOR_FIELDS.map(({ key, label }) => (
          <div key={key} className={ADMIN_CARD_CLASS}>
            <label className={ADMIN_LABEL_CLASS}>{label}</label>
            <div className="flex items-center gap-3 mt-2">
              <input
                type="color"
                value={draft.theme[key]}
                onChange={(e) => updateColor(key, e.target.value)}
                className="w-12 h-10 bg-transparent border border-white/20 cursor-pointer shrink-0"
              />
              <input
                type="text"
                value={draft.theme[key]}
                onChange={(e) => updateColor(key, e.target.value)}
                className={ADMIN_FIELD_CLASS}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Instant Visual Preview Swatch */}
      <div
        className="p-8 border space-y-4"
        style={{
          backgroundColor: draft.theme.backgroundColor,
          borderColor: `${draft.theme.primaryColor}44`,
        }}
      >
        <div
          className="p-4 flex items-center justify-between border-b border-white/10"
          style={{ backgroundColor: draft.theme.headerColor }}
        >
          <span
            className="text-sm font-semibold tracking-widest"
            style={{ color: draft.theme.headingColor }}
          >
            {draft.brandName}
          </span>
          <div className="hidden sm:flex gap-4 text-xs" style={{ color: draft.theme.navColor }}>
            <span>Home</span>
            <span>Attractions</span>
            <span>Gallery</span>
          </div>
        </div>

        <div
          className="p-6 max-w-xl space-y-3 border border-white/10"
          style={{ backgroundColor: draft.theme.cardBgColor }}
        >
          <h4 className="text-2xl" style={{ color: draft.theme.headingColor }}>
            Live Color Preview
          </h4>
          <p className="text-sm" style={{ color: draft.theme.textColor }}>
            Explore Science, Discover Innovation, Experience the Future.
          </p>
          <button
            type="button"
            className="px-5 py-2.5 text-xs font-semibold tracking-wider"
            style={{
              backgroundColor: draft.theme.buttonColor,
              color: draft.theme.buttonTextColor,
            }}
          >
            Explore Now
          </button>
        </div>

        <div
          className="p-3 text-xs text-center border-t border-white/10"
          style={{
            backgroundColor: draft.theme.footerColor,
            color: draft.theme.navColor,
          }}
        >
          Footer Preview · © {draft.brandName}
        </div>
      </div>
    </div>
  );
}

export function FontEditor({
  draft,
  onChange,
}: {
  draft: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
}) {
  const typo = draft.typography;
  const updateTypo = <K extends keyof typeof typo>(
    key: K,
    value: (typeof typo)[K]
  ) => {
    onChange({ ...draft, typography: { ...typo, [key]: value } });
  };

  return (
    <div className="space-y-6">
      <div className={`${ADMIN_CARD_CLASS} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div>
          <h3 className="font-display text-lg text-[#F5F3EE]">
            Font &amp; Typography Settings
          </h3>
          <p className="text-xs text-[#A7B0C4]">
            Choose display &amp; body fonts including Poppins, Roboto, Montserrat, Inter, and Playfair Display.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ ...draft, typography: { ...DEFAULT_TYPOGRAPHY } })}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs text-[#EBD07A] border border-[#D4AF37]/40 hover:bg-[#D4AF37]/10 cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Fonts
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Website Font Family (Preset)</label>
          <select
            value={typo.fontFamily}
            onChange={(e) => {
              const font = e.target.value as FontOption;
              onChange({
                ...draft,
                typography: { ...typo, fontFamily: font, paragraphFont: font },
              });
            }}
            className={ADMIN_FIELD_CLASS}
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Heading Font</label>
          <select
            value={typo.headingFont}
            onChange={(e) => updateTypo('headingFont', e.target.value as FontOption)}
            className={ADMIN_FIELD_CLASS}
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Paragraph Font</label>
          <select
            value={typo.paragraphFont}
            onChange={(e) => updateTypo('paragraphFont', e.target.value as FontOption)}
            className={ADMIN_FIELD_CLASS}
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>
            Base Font Size ({typo.baseFontSize}px)
          </label>
          <input
            type="range"
            min={14}
            max={20}
            step={1}
            value={typo.baseFontSize}
            onChange={(e) => updateTypo('baseFontSize', Number(e.target.value))}
            className="w-full accent-[#D4AF37] mt-2"
          />
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Heading Weight</label>
          <select
            value={typo.headingWeight}
            onChange={(e) =>
              updateTypo('headingWeight', Number(e.target.value) as 400 | 500 | 600 | 700)
            }
            className={ADMIN_FIELD_CLASS}
          >
            <option value={400}>Regular (400)</option>
            <option value={500}>Medium (500)</option>
            <option value={600}>SemiBold (600)</option>
            <option value={700}>Bold (700)</option>
          </select>
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Body Font Weight</label>
          <select
            value={typo.bodyWeight}
            onChange={(e) =>
              updateTypo('bodyWeight', Number(e.target.value) as 400 | 500 | 600)
            }
            className={ADMIN_FIELD_CLASS}
          >
            <option value={400}>Regular (400)</option>
            <option value={500}>Medium (500)</option>
            <option value={600}>SemiBold (600)</option>
          </select>
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Text Alignment</label>
          <select
            value={typo.textAlign}
            onChange={(e) =>
              updateTypo('textAlign', e.target.value as 'left' | 'center' | 'justify')
            }
            className={ADMIN_FIELD_CLASS}
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="justify">Justified</option>
          </select>
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>
            Line Spacing ({typo.lineSpacing.toFixed(2)})
          </label>
          <input
            type="range"
            min={1.3}
            max={2.1}
            step={0.05}
            value={typo.lineSpacing}
            onChange={(e) => updateTypo('lineSpacing', Number(e.target.value))}
            className="w-full accent-[#D4AF37] mt-2"
          />
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Heading Style</label>
          <select
            value={typo.headingStyle}
            onChange={(e) =>
              updateTypo(
                'headingStyle',
                e.target.value as 'normal' | 'uppercase' | 'tracked'
              )
            }
            className={ADMIN_FIELD_CLASS}
          >
            <option value="normal">Editorial Normal</option>
            <option value="uppercase">Uppercase Display</option>
            <option value="tracked">Wide Tracked</option>
          </select>
        </div>
      </div>

      {/* Live Typography Preview */}
      <div className={`${ADMIN_CARD_CLASS} space-y-4`}>
        <p className="text-xs font-mono text-[#EBD07A]">Live Typography Preview</p>
        <h2
          className="text-3xl sm:text-4xl"
          style={{
            fontFamily: `"${typo.headingFont}", Georgia, serif`,
            fontWeight: typo.headingWeight,
            color: draft.theme.headingColor,
            textTransform: typo.headingStyle === 'uppercase' ? 'uppercase' : 'none',
            letterSpacing:
              typo.headingStyle === 'tracked'
                ? '0.14em'
                : typo.headingStyle === 'uppercase'
                  ? '0.09em'
                  : '0.04em',
            textAlign: typo.textAlign,
          }}
        >
          Welcome to Science City Kolkata
        </h2>
        <p
          style={{
            fontFamily: `"${typo.paragraphFont}", sans-serif`,
            fontSize: `${typo.baseFontSize}px`,
            fontWeight: typo.bodyWeight,
            lineHeight: typo.lineSpacing,
            textAlign: typo.textAlign,
            color: draft.theme.textColor,
          }}
        >
          Standing along J.B.S. Haldane Avenue in Kolkata, Science City brings
          together cosmic cinema, kinetic physics, prehistoric habitats, and
          maritime innovation into a world-class educational destination.
        </p>
      </div>
    </div>
  );
}

export function LayoutEditor({
  draft,
  onChange,
}: {
  draft: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
}) {
  const moveSection = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= draft.layout.sections.length) return;
    const sections = [...draft.layout.sections];
    const [item] = sections.splice(index, 1);
    sections.splice(target, 0, item);
    onChange({ ...draft, layout: { ...draft.layout, sections } });
  };

  const toggleVisibility = (index: number) => {
    const sections = draft.layout.sections.map((s, i) =>
      i === index ? { ...s, visible: !s.visible } : s
    );
    onChange({ ...draft, layout: { ...draft.layout, sections } });
  };

  const setBgOverride = (index: number, value: string) => {
    const sections = draft.layout.sections.map((s, i) =>
      i === index ? { ...s, backgroundOverride: value } : s
    );
    onChange({ ...draft, layout: { ...draft.layout, sections } });
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Button Style</label>
          <select
            value={draft.layout.buttonStyle}
            onChange={(e) =>
              onChange({
                ...draft,
                layout: {
                  ...draft.layout,
                  buttonStyle: e.target.value as SiteCmsData['layout']['buttonStyle'],
                },
              })
            }
            className={ADMIN_FIELD_CLASS}
          >
            <option value="gold-gradient">Luxury Gradient</option>
            <option value="solid">Solid Color</option>
            <option value="outline">Architectural Outline</option>
          </select>
        </div>

        <div className={ADMIN_CARD_CLASS}>
          <label className={ADMIN_LABEL_CLASS}>Footer Design</label>
          <select
            value={draft.layout.footerStyle}
            onChange={(e) =>
              onChange({
                ...draft,
                layout: {
                  ...draft.layout,
                  footerStyle: e.target.value as 'standard' | 'compact',
                },
              })
            }
            className={ADMIN_FIELD_CLASS}
          >
            <option value="standard">Standard (With Newsletter)</option>
            <option value="compact">Compact (Minimal)</option>
          </select>
        </div>

        <div className={`${ADMIN_CARD_CLASS} flex items-center justify-between gap-4`}>
          <div>
            <p className="text-sm text-[#F5F3EE] font-medium">3D Hero Sculpture</p>
            <p className="text-xs text-[#8E98B0]">Toggle Three.js armillary sphere</p>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...draft,
                layout: {
                  ...draft.layout,
                  showSculpture3D: !draft.layout.showSculpture3D,
                },
              })
            }
            className={`px-4 py-2 text-xs font-medium border cursor-pointer ${
              draft.layout.showSculpture3D
                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#EBD07A]'
                : 'border-white/15 text-[#A7B0C4]'
            }`}
          >
            {draft.layout.showSculpture3D ? 'Shown' : 'Hidden'}
          </button>
        </div>
      </div>

      {/* Homepage Section Reorder & Visibility */}
      <div className={ADMIN_CARD_CLASS}>
        <div className="mb-4">
          <h3 className="font-display text-lg text-[#F5F3EE]">
            Homepage Section Order &amp; Backgrounds
          </h3>
          <p className="text-xs text-[#A7B0C4]">
            Reorder sections, hide/show blocks, or assign a custom section background color.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {draft.layout.sections.map((section, idx) => (
            <div
              key={section.id}
              className="py-3.5 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-[200px]">
                <span className="font-mono text-xs text-[#EBD07A] w-6">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span
                  className={`text-sm font-medium ${
                    section.visible ? 'text-[#F5F3EE]' : 'text-[#727D99] line-through'
                  }`}
                >
                  {section.label}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={section.backgroundOverride || draft.theme.backgroundColor}
                    onChange={(e) => setBgOverride(idx, e.target.value)}
                    className="w-8 h-8 bg-transparent border border-white/15 cursor-pointer"
                    title="Section Background Override"
                  />
                  {section.backgroundOverride && (
                    <button
                      type="button"
                      onClick={() => setBgOverride(idx, '')}
                      className="text-[11px] text-[#A7B0C4] hover:text-[#EBD07A] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleVisibility(idx)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-white/15 text-[#C8CFE0] hover:border-[#D4AF37] cursor-pointer"
                >
                  {section.visible ? (
                    <>
                      <Eye className="w-3.5 h-3.5 text-[#EBD07A]" /> Visible
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Hidden
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => moveSection(idx, -1)}
                  disabled={idx === 0}
                  className="p-1.5 border border-white/15 text-[#C8CFE0] hover:border-[#D4AF37] disabled:opacity-30 cursor-pointer"
                  aria-label={`Move ${section.label} up`}
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, 1)}
                  disabled={idx === draft.layout.sections.length - 1}
                  className="p-1.5 border border-white/15 text-[#C8CFE0] hover:border-[#D4AF37] disabled:opacity-30 cursor-pointer"
                  aria-label={`Move ${section.label} down`}
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Menu Labels */}
      <div className={ADMIN_CARD_CLASS}>
        <h3 className="font-display text-lg text-[#F5F3EE] mb-4">
          Navigation Menu Labels
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(
            [
              ['homeLabel', 'Home'],
              ['aboutLabel', 'About Us'],
              ['attractionsLabel', 'Attractions'],
              ['galleryLabel', 'Gallery'],
              ['visitorInfoLabel', 'Visitor Info'],
              ['contactLabel', 'Contact Us'],
              ['ctaLabel', 'Header CTA Button'],
              ['adminFooterLabel', 'Footer Admin Link'],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <label className={ADMIN_LABEL_CLASS}>{label}</label>
              <input
                value={draft.navigation[key]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    navigation: { ...draft.navigation, [key]: e.target.value },
                  })
                }
                className={ADMIN_FIELD_CLASS}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

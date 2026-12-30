import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { Attraction, AttractionCategory } from '../../types';
import { AttractionArtwork } from '../AttractionArtwork';

interface AttractionsPageProps {
  onSelectAttraction: (attraction: Attraction) => void;
  onOpenBooking: (preferredAttraction?: string) => void;
}

const CATEGORIES: AttractionCategory[] = [
  'All',
  'Space & Cinema',
  'Science Galleries',
  'Natural History',
  'Outdoor & Interactive',
];

export function AttractionsPage({
  onSelectAttraction,
  onOpenBooking,
}: AttractionsPageProps) {
  const { cms } = useCms();
  const [activeCategory, setActiveCategory] =
    useState<AttractionCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? cms.attractions
      : cms.attractions.filter((item) => item.category === activeCategory);

  return (
    <div className="animate-page-in pt-24 sm:pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 space-y-6 border-b border-white/10">
        <p
          className="text-xs font-mono tracking-[0.2em]"
          style={{ color: cms.theme.primaryColor }}
        >
          {cms.attractions.length} Signature Experiences
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <h1 className="text-4xl sm:text-5xl leading-tight">
              Attractions &amp; Experiences
            </h1>
            <p className="cms-body-copy text-base text-[#C4CBE0]">
              Journey from deep-space nebulae and prehistoric worlds to kinetic
              physics halls, maritime heritage, and open-air botanical
              sculptures.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            data-btn-style={cms.layout.buttonStyle}
            className="cms-btn-primary inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.08em] self-start lg:self-auto whitespace-nowrap cursor-pointer"
          >
            {cms.navigation.ctaLabel}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div
          className="flex flex-wrap items-center gap-2 pt-4"
          role="tablist"
          aria-label="Filter attractions by category"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className="px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border"
                style={{
                  borderColor: active
                    ? cms.theme.primaryColor
                    : 'rgba(255,255,255,0.12)',
                  backgroundColor: active
                    ? `color-mix(in srgb, ${cms.theme.primaryColor} 18%, transparent)`
                    : cms.theme.cardBgColor,
                  color: active ? cms.theme.primaryColor : '#B7C0D4',
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group luxury-panel luxury-panel-hover flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#070B18]">
                <AttractionArtwork
                  attraction={item}
                  className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D1C]/82 via-transparent to-transparent pointer-events-none" />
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
                  <h2 className="text-xl sm:text-2xl">{item.title}</h2>
                  <p
                    className="text-xs opacity-85"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    {item.subtitle}
                  </p>
                  <p className="cms-body-copy text-sm text-[#B7C0D4] pt-1">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectAttraction(item)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] transition-colors cursor-pointer"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    Explore More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(item.title)}
                    className="text-xs text-[#A7B0C4] hover:text-[#F5F3EE] transition-colors cursor-pointer"
                  >
                    Plan Pass
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

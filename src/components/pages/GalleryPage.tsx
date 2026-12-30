import { useState } from 'react';
import { Expand } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { GalleryCategory } from '../../types';
import { ResilientImage } from '../AttractionArtwork';

interface GalleryPageProps {
  onOpenLightbox: (index: number) => void;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Architecture',
  'Space & Astronomy',
  'Exhibitions',
  'Prehistoric Models',
  'Innovation & Park',
];

export function GalleryPage({ onOpenLightbox }: GalleryPageProps) {
  const { cms } = useCms();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  const visibleItems =
    activeCategory === 'All'
      ? cms.gallery
      : cms.gallery.filter((item) => item.category === activeCategory);

  return (
    <div className="animate-page-in pt-24 sm:pt-28 pb-24">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 space-y-6 border-b border-white/10">
        <p
          className="text-xs font-mono tracking-[0.2em]"
          style={{ color: cms.theme.primaryColor }}
        >
          Photographic Monograph
        </p>
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">Gallery</h1>
          <p className="cms-body-copy text-base text-[#C4CBE0]">
            Explore curated architectural and exhibition visuals celebrating the
            geodesic dome, deep-space cinema, kinetic science, prehistoric
            models, and illuminated parklands. Select any frame to inspect in
            full lightbox view.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2 pt-3"
          role="tablist"
          aria-label="Filter gallery images"
        >
          {GALLERY_CATEGORIES.map((category) => {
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => {
            const originalIndex = cms.gallery.findIndex(
              (g) => g.id === item.id
            );
            const isHeroSpan = activeCategory === 'All' && idx === 0;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(originalIndex)}
                className={`group relative overflow-hidden border border-white/12 hover:border-[#D4AF37]/50 transition-all duration-300 text-left bg-[#070B18] cursor-pointer ${
                  isHeroSpan ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070F]/92 via-[#05070F]/25 to-transparent" />

                <div className="absolute top-4 right-4 w-9 h-9 bg-[#05070F]/70 border border-white/20 text-[#F5F3EE] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-1">
                  <p
                    className="text-[11px] font-mono"
                    style={{ color: cms.theme.primaryColor }}
                  >
                    {item.figure} · {item.category}
                  </p>
                  <h2 className="text-xl">{item.title}</h2>
                  <p className="text-xs sm:text-sm text-[#C4CBE0] line-clamp-2 max-w-xl">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#8E98B0] mt-10 text-center">
          Conceptual architectural photography displayed for preview. Manage or
          replace photographs anytime from the Admin Panel.
        </p>
      </section>
    </div>
  );
}

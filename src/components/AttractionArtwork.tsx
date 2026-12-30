import { useState } from 'react';
import { Compass, Layers, Sparkles } from 'lucide-react';
import type { Attraction } from '../types';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Science City Kolkata',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0E1630] via-[#1B1240] to-[#070A16] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 text-[#D4AF37]/80 mb-3" strokeWidth={1.3} />
        <p className="font-display text-sm tracking-wide text-[#F5F3EE]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface AttractionArtworkProps {
  attraction: Attraction;
  className?: string;
}

export function AttractionArtwork({
  attraction,
  className = 'w-full h-full',
}: AttractionArtworkProps) {
  if (attraction.image) {
    return (
      <ResilientImage
        src={attraction.image}
        alt={`${attraction.title} — ${attraction.subtitle}`}
        fallbackTitle={attraction.title}
        className={`${className} object-cover`}
      />
    );
  }

  if (attraction.artworkVariant === 'exploration') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0A1128] via-[#1A1344] to-[#060913] flex items-center justify-center ${className}`}
        aria-label={`${attraction.title} geometric architectural illustration`}
      >
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="expGlow" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#3B2378" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#05070F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#expGlow)" />
          <g stroke="#D4AF37" strokeOpacity="0.38" fill="none" strokeWidth="0.9">
            <circle cx="200" cy="150" r="112" />
            <circle cx="200" cy="150" r="82" strokeDasharray="3 5" />
            <circle cx="200" cy="150" r="52" strokeOpacity="0.65" />
            <ellipse cx="200" cy="150" rx="126" ry="44" transform="rotate(-22 200 150)" />
            <ellipse cx="200" cy="150" rx="126" ry="44" transform="rotate(22 200 150)" />
            <line x1="200" y1="22" x2="200" y2="278" strokeOpacity="0.28" />
            <line x1="60" y1="150" x2="340" y2="150" strokeOpacity="0.28" />
          </g>
          <g fill="#EBD07A">
            <circle cx="200" cy="150" r="4.5" />
            <circle cx="272" cy="112" r="3" />
            <circle cx="132" cy="186" r="2.5" />
            <circle cx="246" cy="196" r="2.2" fill="#F5F3EE" />
          </g>
        </svg>
        <div className="absolute inset-x-0 bottom-5 px-6 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#EBD07A]/85">
          <span>Exhibit Plate · 04</span>
          <Compass className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.4} />
        </div>
      </div>
    );
  }

  if (attraction.artworkVariant === 'stereoscopic') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#070B19] via-[#22144C] to-[#0B1228] flex items-center justify-center ${className}`}
        aria-label={`${attraction.title} stereoscopic prism illustration`}
      >
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="stereoGlow" cx="50%" cy="50%" r="52%">
              <stop offset="0%" stopColor="#6D4AFF" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#D4AF37" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#05070F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#stereoGlow)" />
          <g fill="none" strokeWidth="1.1">
            <polygon
              points="200,52 292,150 200,248 108,150"
              stroke="#D4AF37"
              strokeOpacity="0.65"
            />
            <polygon
              points="214,64 306,162 214,260 122,162"
              stroke="#B8A2FF"
              strokeOpacity="0.4"
            />
            <polygon
              points="186,40 278,138 186,236 94,138"
              stroke="#F5F3EE"
              strokeOpacity="0.32"
            />
            <line x1="200" y1="52" x2="200" y2="248" stroke="#D4AF37" strokeOpacity="0.25" />
            <line x1="108" y1="150" x2="292" y2="150" stroke="#D4AF37" strokeOpacity="0.25" />
          </g>
          <circle cx="200" cy="150" r="14" stroke="#EBD07A" strokeWidth="1" fill="none" />
          <circle cx="200" cy="150" r="4" fill="#EBD07A" />
        </svg>
        <div className="absolute inset-x-0 bottom-5 px-6 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#EBD07A]/85">
          <span>Exhibit Plate · 06</span>
          <Layers className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.4} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#09122B] via-[#1B1342] to-[#070B18] flex items-center justify-center ${className}`}
      aria-label={`${attraction.title} harmonic wave illustration`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="waveGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#05070F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#waveGlow)" />
        <g fill="none" strokeWidth="1.05">
          <path
            d="M0,150 Q50,70 100,150 T200,150 T300,150 T400,150"
            stroke="#EBD07A"
            strokeOpacity="0.7"
          />
          <path
            d="M0,150 Q50,95 100,150 T200,150 T300,150 T400,150"
            stroke="#D4AF37"
            strokeOpacity="0.45"
          />
          <path
            d="M0,150 Q50,230 100,150 T200,150 T300,150 T400,150"
            stroke="#A48BFF"
            strokeOpacity="0.42"
          />
          <path
            d="M0,150 Q50,198 100,150 T200,150 T300,150 T400,150"
            stroke="#F5F3EE"
            strokeOpacity="0.28"
          />
        </g>
        <g fill="#EBD07A">
          <circle cx="100" cy="150" r="3" />
          <circle cx="200" cy="150" r="4" />
          <circle cx="300" cy="150" r="3" />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-5 px-6 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#EBD07A]/85">
        <span>Exhibit Plate · 08</span>
        <Sparkles className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.4} />
      </div>
    </div>
  );
}

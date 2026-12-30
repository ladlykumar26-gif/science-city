import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1480);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070F] transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Loading Science City Kolkata"
    >
      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <div className="relative">
          <div className="w-20 h-20 rounded-full border border-[#D4AF37]/25 animate-slow-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <BrandMark className="w-11 h-11" />
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="font-display text-lg sm:text-xl tracking-[0.22em] text-[#F5F3EE]">
            Science City Kolkata
          </p>
          <p className="text-xs tracking-[0.16em] text-[#A7B0C4]">
            J.B.S. Haldane Avenue · West Bengal
          </p>
        </div>

        <div className="w-48 h-px bg-[#1E2642] overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-[#9F8128] via-[#EBD07A] to-[#9F8128] animate-progress-sweep" />
        </div>
      </div>
    </div>
  );
}

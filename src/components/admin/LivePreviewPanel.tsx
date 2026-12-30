import { useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import type { SiteCmsData } from '../../../shared/cmsTypes';
import { CmsPreviewProvider } from '../../context/CmsContext';
import type { PageId } from '../../types';
import { PublicSite } from '../PublicSite';

interface LivePreviewPanelProps {
  draft: SiteCmsData;
}

type DeviceMode = 'desktop' | 'tablet' | 'mobile';

const DEVICE_WIDTH: Record<DeviceMode, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
};

export function LivePreviewPanel({ draft }: LivePreviewPanelProps) {
  const [device, setDevice] = useState<DeviceMode>('desktop');
  const [previewPage, setPreviewPage] = useState<PageId>('home');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0B1124] border border-[#D4AF37]/20 p-4">
        <div className="flex items-center gap-2">
          {(
            [
              { id: 'desktop', label: 'Desktop', icon: Monitor },
              { id: 'tablet', label: 'Tablet', icon: Tablet },
              { id: 'mobile', label: 'Mobile', icon: Smartphone },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setDevice(id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border cursor-pointer transition-colors ${
                device === id
                  ? 'border-[#D4AF37] bg-[#D4AF37]/16 text-[#EBD07A]'
                  : 'border-white/12 text-[#B7C0D4] hover:border-white/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['home', 'Home'],
              ['about', 'About'],
              ['attractions', 'Attractions'],
              ['gallery', 'Gallery'],
              ['visitor-info', 'Visitor Info'],
              ['contact', 'Contact'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPreviewPage(id)}
              className={`px-3 py-1.5 text-xs cursor-pointer transition-colors ${
                previewPage === id
                  ? 'text-[#EBD07A] bg-[#D4AF37]/14 border border-[#D4AF37]/40'
                  : 'text-[#A7B0C4] hover:text-[#F5F3EE] border border-transparent'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#03050C] border border-white/12 p-3 sm:p-5 overflow-x-auto flex justify-center">
        <div
          className="border border-[#D4AF37]/25 overflow-hidden bg-[#05070F] transition-all duration-300 shadow-2xl"
          style={{ width: DEVICE_WIDTH[device], maxWidth: '100%' }}
        >
          <div className="h-[72vh] overflow-y-auto">
            <CmsPreviewProvider cms={draft}>
              <PublicSite
                currentPage={previewPage}
                onNavigate={(p) => {
                  if (p !== 'admin') setPreviewPage(p);
                }}
              />
            </CmsPreviewProvider>
          </div>
        </div>
      </div>
    </div>
  );
}

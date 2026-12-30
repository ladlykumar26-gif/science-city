import { useState } from 'react';
import { buildCmsCssVars, useCms } from '../context/CmsContext';
import type { Attraction, PageId } from '../types';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { Footer } from './Footer';
import { AttractionModal, BookingModal, LightboxModal } from './Modals';
import { Navbar } from './Navbar';
import { AboutPage } from './pages/AboutPage';
import { AttractionsPage } from './pages/AttractionsPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { VisitorInfoPage } from './pages/VisitorInfoPage';

interface PublicSiteProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function PublicSite({ currentPage, onNavigate }: PublicSiteProps) {
  const { cms, isPreview } = useCms();
  const [selectedAttraction, setSelectedAttraction] =
    useState<Attraction | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingAttraction, setBookingAttraction] = useState<
    string | undefined
  >(undefined);

  const openBooking = (preferredAttraction?: string) => {
    setBookingAttraction(preferredAttraction);
    setBookingOpen(true);
  };

  return (
    <div
      className="cms-public-root min-h-screen flex flex-col"
      style={buildCmsCssVars(cms)}
    >
      <Navbar
        currentPage={currentPage}
        onNavigate={onNavigate}
        onOpenBooking={() => openBooking()}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            key="home"
            onNavigate={onNavigate}
            onSelectAttraction={setSelectedAttraction}
            onOpenLightbox={setLightboxIndex}
            onOpenBooking={openBooking}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage key="about" onNavigate={onNavigate} />
        )}
        {currentPage === 'attractions' && (
          <AttractionsPage
            key="attractions"
            onSelectAttraction={setSelectedAttraction}
            onOpenBooking={openBooking}
          />
        )}
        {currentPage === 'gallery' && (
          <GalleryPage key="gallery" onOpenLightbox={setLightboxIndex} />
        )}
        {currentPage === 'visitor-info' && (
          <VisitorInfoPage
            key="visitor-info"
            onOpenBooking={() => openBooking()}
          />
        )}
        {currentPage === 'contact' && <ContactPage key="contact" />}
      </main>

      <Footer
        onNavigate={onNavigate}
        onOpenBooking={() => openBooking()}
      />

      {!isPreview && (
        <FloatingWhatsApp onGoToContact={() => onNavigate('contact')} />
      )}

      <AttractionModal
        attraction={selectedAttraction}
        onClose={() => setSelectedAttraction(null)}
        onBookTickets={openBooking}
      />

      <LightboxModal
        items={cms.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialAttraction={bookingAttraction}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

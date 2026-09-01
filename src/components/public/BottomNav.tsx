import React from 'react';
import { usePharmacy, PublicPage } from '../../context/PharmacyContext';
import {
  Home,
  Grid,
  MessageCircle,
  Stethoscope,
  PhoneCall,
  BookOpen
} from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { publicPage, setPublicPage, getWhatsAppUrl } = usePharmacy();

  const navItems: { id: PublicPage; label: string; icon: React.ReactNode }[] = [
    {
      id: 'beranda',
      label: 'Beranda',
      icon: <Home className="w-5 h-5" />
    },
    {
      id: 'katalog',
      label: 'Katalog',
      icon: <Grid className="w-5 h-5" />
    },
    // Center WhatsApp is handled separately
    {
      id: 'layanan',
      label: 'Layanan',
      icon: <Stethoscope className="w-5 h-5" />
    },
    {
      id: 'kontak',
      label: 'Kontak',
      icon: <PhoneCall className="w-5 h-5" />
    }
  ];

  const handleNavClick = (page: PublicPage) => {
    setPublicPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 px-3 py-1.5 sm:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
      aria-label="Navigasi Bawah Mobile"
    >
      <div className="flex items-center justify-around relative max-w-md mx-auto">
        {/* Item 1: Beranda */}
        <button
          onClick={() => handleNavClick('beranda')}
          className={`flex flex-col items-center justify-center min-w-[56px] py-1 transition-colors ${
            publicPage === 'beranda'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Home className={`w-5 h-5 ${publicPage === 'beranda' ? 'text-emerald-700 stroke-[2.5]' : ''}`} />
          <span className="text-[10px] mt-0.5 tracking-tight font-medium">Beranda</span>
        </button>

        {/* Item 2: Katalog */}
        <button
          onClick={() => handleNavClick('katalog')}
          className={`flex flex-col items-center justify-center min-w-[56px] py-1 transition-colors ${
            publicPage === 'katalog' || publicPage === 'detail-obat' || publicPage === 'detail_obat'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Grid className={`w-5 h-5 ${publicPage === 'katalog' || publicPage === 'detail-obat' || publicPage === 'detail_obat' ? 'text-emerald-700 stroke-[2.5]' : ''}`} />
          <span className="text-[10px] mt-0.5 tracking-tight font-medium">Katalog</span>
        </button>

        {/* Center: Elevate WhatsApp Quick Action Button */}
        <div className="relative -top-4 flex flex-col items-center">
          <a
            href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya ingin konsultasi atau pesan obat.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-lg shadow-emerald-600/40 border-3 border-white active:scale-95 transition-transform"
            aria-label="Konsultasi WhatsApp Apoteker"
          >
            <MessageCircle className="w-6 h-6 fill-white" />
          </a>
          <span className="text-[9px] font-bold text-emerald-800 tracking-tight mt-0.5">
            Tanya WA
          </span>
        </div>

        {/* Item 3: Layanan */}
        <button
          onClick={() => handleNavClick('layanan')}
          className={`flex flex-col items-center justify-center min-w-[56px] py-1 transition-colors ${
            publicPage === 'layanan'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Stethoscope className={`w-5 h-5 ${publicPage === 'layanan' ? 'text-emerald-700 stroke-[2.5]' : ''}`} />
          <span className="text-[10px] mt-0.5 tracking-tight font-medium">Layanan</span>
        </button>

        {/* Item 4: Kontak */}
        <button
          onClick={() => handleNavClick('kontak')}
          className={`flex flex-col items-center justify-center min-w-[56px] py-1 transition-colors ${
            publicPage === 'kontak'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <PhoneCall className={`w-5 h-5 ${publicPage === 'kontak' ? 'text-emerald-700 stroke-[2.5]' : ''}`} />
          <span className="text-[10px] mt-0.5 tracking-tight font-medium">Kontak</span>
        </button>
      </div>
    </nav>
  );
};

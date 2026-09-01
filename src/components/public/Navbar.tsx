import React, { useState } from 'react';
import { usePharmacy, PublicPage } from '../../context/PharmacyContext';
import {
  Phone,
  Clock,
  MapPin,
  Menu,
  X,
  Search,
  Lock,
  MessageCircle,
  Pill,
  Heart,
  ChevronRight
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    publicPage,
    setPublicPage,
    setIsPublicMode,
    pharmacyInfo,
    getWhatsAppUrl,
    setCatalogSearchQuery
  } = usePharmacy();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearchInput, setQuickSearchInput] = useState('');

  const menuItems: { id: PublicPage; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'katalog', label: 'Katalog Obat' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'artikel', label: 'Artikel Kesehatan' },
    { id: 'tentang', label: 'Tentang Kami' },
    { id: 'kontak', label: 'Kontak & Lokasi' },
  ];

  const handleNavClick = (page: PublicPage) => {
    setPublicPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearchInput.trim()) {
      setCatalogSearchQuery(quickSearchInput.trim());
      setPublicPage('katalog');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100/80 shadow-xs">
      {/* Top Emergency & Operation Alert Bar */}
      <div className="bg-emerald-900 text-emerald-50 px-4 py-1.5 text-xs font-medium border-b border-emerald-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-emerald-200">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Buka Setiap Hari: 08:00 - 22:00 WIB</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-emerald-200">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>Jl. Kesehatan Raya No. 128, Bandung</span>
            </span>
            <span className="hidden md:inline-block bg-emerald-800/80 px-2 py-0.5 rounded text-[11px] text-emerald-300 font-mono">
              SIA: {pharmacyInfo.siaNumber}
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <a
              href={`tel:${pharmacyInfo.phone}`}
              className="hidden lg:flex items-center gap-1 hover:text-emerald-300 transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>{pharmacyInfo.phone}</span>
            </a>
            <div className="h-3 w-px bg-emerald-700 hidden lg:block" />
            <button
              onClick={() => setIsPublicMode(false)}
              className="flex items-center gap-1 bg-emerald-800/90 hover:bg-emerald-700 text-emerald-100 hover:text-white px-2.5 py-0.5 rounded transition-all text-xs font-medium cursor-pointer shadow-xs"
              title="Akses Dashboard Pemilik & Staff Farmasi"
            >
              <Lock className="w-3 h-3 text-emerald-300" />
              <span>Portal Staf & Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Left: Mobile Menu Trigger + Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 -ml-1 rounded-xl text-slate-700 hover:bg-slate-100 lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer transition-colors"
              aria-label={mobileMenuOpen ? 'Tutup Menu' : 'Buka Menu Navigasi'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-emerald-700" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo & Brand Identity */}
            <div
              onClick={() => handleNavClick('beranda')}
              className="flex items-center gap-2 sm:gap-3 cursor-pointer group select-none"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform shrink-0">
                <Pill className="w-5 h-5 sm:w-6 sm:h-6 transform -rotate-45" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                    Apotek Sehat
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Resmi
                  </span>
                </div>
                <p className="text-[10px] sm:text-xs text-slate-500 hidden sm:block">
                  Kesehatan Keluarga & Pelayanan Apoteker Berlisensi
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Menu Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => {
              const isActive = publicPage === item.id || 
                (item.id === 'katalog' && publicPage === 'detail-obat') ||
                (item.id === 'artikel' && publicPage === 'detail-artikel');
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 font-bold border border-emerald-200/60'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Action: WhatsApp CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya ingin berkonsultasi mengenai obat dan ketersediaan stok.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-sm shadow-emerald-600/20 hover:shadow-md hover:shadow-emerald-600/30 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>

          {/* Mobile Right Action Icons (Search + WhatsApp) */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              onClick={() => {
                setPublicPage('katalog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Cari Obat di Katalog"
              title="Cari Obat"
            >
              <Search className="w-5 h-5 text-slate-700" />
            </button>
            <a
              href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya ingin bertanya ketersediaan obat.')}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white min-w-[44px] min-h-[44px] flex items-center justify-center shadow-xs"
              aria-label="Chat WhatsApp Apoteker"
              title="Chat WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 shadow-xl space-y-4 animate-in slide-in-from-top-2 duration-200">
          {/* Quick Search on Mobile */}
          <form onSubmit={handleQuickSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Cari obat, misal: Paracetamol, Vitamin C..."
              value={quickSearchInput}
              onChange={(e) => setQuickSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          </form>

          {/* Links list */}
          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive = publicPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-base font-semibold ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={getWhatsAppUrl('Halo Apotek Sehat Bersama, saya ingin konsultasi resep.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-xl font-bold text-sm shadow-sm"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Chat Apoteker di WhatsApp</span>
            </a>

            <button
              onClick={() => {
                setIsPublicMode(false);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-medium text-xs transition-colors"
            >
              <Lock className="w-4 h-4 text-slate-500" />
              <span>Masuk Portal Dashboard Staff / Admin</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

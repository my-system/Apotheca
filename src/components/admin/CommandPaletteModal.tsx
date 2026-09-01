import React, { useState, useEffect, useRef } from 'react';
import { usePharmacy, AdminTab } from '../../context/PharmacyContext';
import {
  Search,
  Pill,
  Percent,
  BookOpen,
  Store,
  Users,
  LayoutDashboard,
  Tags,
  Stethoscope,
  Plus,
  Zap,
  AlertTriangle,
  Globe,
  ArrowRight,
  CornerDownLeft,
  X
} from 'lucide-react';

export const CommandPaletteModal: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    medicines,
    promos,
    articles,
    setAdminTab,
    setIsPublicMode,
    setIsQuickStockUpdateOpen
  } = usePharmacy();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global keydown listener for Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(!isCommandPaletteOpen);
      } else if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  // Search Results
  const trimmed = query.trim().toLowerCase();

  // Navigation pages list
  const pagesList: { id: AdminTab | 'public'; title: string; desc: string; icon: React.ReactNode }[] = [
    { id: 'overview', title: 'Dashboard Utama', desc: 'Ringkasan performa & stok obat', icon: <LayoutDashboard className="w-4 h-4 text-emerald-600" /> },
    { id: 'obat', title: 'Manajemen Obat & Stok', desc: 'Kelola katalog obat, harga, dan ketersediaan', icon: <Pill className="w-4 h-4 text-emerald-600" /> },
    { id: 'kategori', title: 'Kategori Obat', desc: 'Pengelompokan golongan obat', icon: <Tags className="w-4 h-4 text-teal-600" /> },
    { id: 'promo', title: 'Promo & Diskon', desc: 'Kelola penawaran khusus dan banner', icon: <Percent className="w-4 h-4 text-amber-600" /> },
    { id: 'layanan', title: 'Layanan Apotek', desc: 'Cek kesehatan, tensi, dan antar obat', icon: <Stethoscope className="w-4 h-4 text-blue-600" /> },
    { id: 'artikel', title: 'Artikel & Edukasi', desc: 'Edukasi kesehatan dari Apoteker', icon: <BookOpen className="w-4 h-4 text-purple-600" /> },
    { id: 'info', title: 'Info & Profil Apotek', desc: 'Alamat, kontak WhatsApp, jam buka', icon: <Store className="w-4 h-4 text-slate-600" /> },
    { id: 'staff', title: 'Manajemen Staf', desc: 'Kelola akun apoteker & asisten', icon: <Users className="w-4 h-4 text-indigo-600" /> },
    { id: 'public', title: 'Lihat Website Publik', desc: 'Buka tampilan etalase bagi pelanggan', icon: <Globe className="w-4 h-4 text-emerald-600" /> }
  ];

  const matchedPages = trimmed
    ? pagesList.filter((p) => p.title.toLowerCase().includes(trimmed) || p.desc.toLowerCase().includes(trimmed))
    : [];

  const matchedMedicines = trimmed
    ? medicines.filter(
        (m) =>
          m.name.toLowerCase().includes(trimmed) ||
          m.genericName.toLowerCase().includes(trimmed) ||
          m.category.toLowerCase().includes(trimmed)
      ).slice(0, 5)
    : [];

  const matchedPromos = trimmed
    ? promos.filter((p) => p.title.toLowerCase().includes(trimmed) || (p.discountText && p.discountText.toLowerCase().includes(trimmed))).slice(0, 3)
    : [];

  const matchedArticles = trimmed
    ? articles.filter((a) => a.title.toLowerCase().includes(trimmed) || a.category.toLowerCase().includes(trimmed)).slice(0, 3)
    : [];

  // Build flattened selectable items
  interface FlatItem {
    id: string;
    type: 'action' | 'page' | 'medicine' | 'promo' | 'article';
    title: string;
    subtitle?: string;
    icon?: React.ReactNode;
    action: () => void;
  }

  const flatItems: FlatItem[] = [];

  if (!trimmed) {
    // Quick Actions
    flatItems.push(
      {
        id: 'qa-quick-stock',
        type: 'action',
        title: 'Update Stok Cepat (Floor Mode)',
        subtitle: 'Buka antarmuka kilat 1-klik untuk update stok',
        icon: <Zap className="w-4 h-4 text-amber-500" />,
        action: () => {
          setIsCommandPaletteOpen(false);
          setIsQuickStockUpdateOpen(true);
        }
      },
      {
        id: 'qa-add-med',
        type: 'action',
        title: 'Tambah Obat Baru',
        subtitle: 'Input data obat, kategori, harga & stok',
        icon: <Plus className="w-4 h-4 text-emerald-600" />,
        action: () => {
          setIsCommandPaletteOpen(false);
          setAdminTab('obat');
        }
      },
      {
        id: 'qa-low-stock',
        type: 'action',
        title: 'Periksa Obat Stok Menipis & Habis',
        subtitle: 'Lihat daftar obat yang butuh restock segera',
        icon: <AlertTriangle className="w-4 h-4 text-amber-600" />,
        action: () => {
          setIsCommandPaletteOpen(false);
          setAdminTab('obat');
        }
      },
      {
        id: 'qa-add-promo',
        type: 'action',
        title: 'Buat Promo Baru',
        subtitle: 'Pasang banner diskon atau promo tebus murah',
        icon: <Percent className="w-4 h-4 text-teal-600" />,
        action: () => {
          setIsCommandPaletteOpen(false);
          setAdminTab('promo');
        }
      }
    );

    // Default top pages
    pagesList.slice(0, 4).forEach((p) => {
      flatItems.push({
        id: 'page-' + p.id,
        type: 'page',
        title: p.title,
        subtitle: p.desc,
        icon: p.icon,
        action: () => {
          setIsCommandPaletteOpen(false);
          if (p.id === 'public') {
            setIsPublicMode(true);
          } else {
            setAdminTab(p.id);
          }
        }
      });
    });
  } else {
    // Matched Medicines
    matchedMedicines.forEach((m) => {
      flatItems.push({
        id: 'med-' + m.id,
        type: 'medicine',
        title: m.name,
        subtitle: `${m.category} • Sisa: ${m.stockCount} ${m.unit.split('@')[0]} • ${m.stockStatus.toUpperCase()}`,
        icon: <img src={m.image} alt={m.name} className="w-6 h-6 rounded-md object-contain bg-slate-50 border border-slate-200" />,
        action: () => {
          setIsCommandPaletteOpen(false);
          setAdminTab('obat');
        }
      });
    });

    // Matched Pages
    matchedPages.forEach((p) => {
      flatItems.push({
        id: 'page-' + p.id,
        type: 'page',
        title: p.title,
        subtitle: p.desc,
        icon: p.icon,
        action: () => {
          setIsCommandPaletteOpen(false);
          if (p.id === 'public') {
            setIsPublicMode(true);
          } else {
            setAdminTab(p.id);
          }
        }
      });
    });

    // Matched Promos
    matchedPromos.forEach((pr) => {
      flatItems.push({
        id: 'promo-' + pr.id,
        type: 'promo',
        title: pr.title,
        subtitle: `Promo Diskon: ${pr.discountText || 'Aktif'}`,
        icon: <Percent className="w-4 h-4 text-amber-500" />,
        action: () => {
          setIsCommandPaletteOpen(false);
          setAdminTab('promo');
        }
      });
    });

    // Matched Articles
    matchedArticles.forEach((art) => {
      flatItems.push({
        id: 'art-' + art.id,
        type: 'article',
        title: art.title,
        subtitle: `Artikel Edukasi • ${art.category}`,
        icon: <BookOpen className="w-4 h-4 text-purple-500" />,
        action: () => {
          setIsCommandPaletteOpen(false);
          setAdminTab('artikel');
        }
      });
    });
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (flatItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const current = flatItems[selectedIndex];
      if (current) current.action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4 animate-in fade-in-50 duration-150"
      onClick={() => setIsCommandPaletteOpen(false)}
    >
      <div
        className="bg-white w-full max-w-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50/70">
          <Search className="w-5 h-5 text-emerald-600 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Cari obat, promo, artikel, atau menu (Ctrl+K)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-600">
            ESC
          </span>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1 divide-y-0">
          {flatItems.length === 0 ? (
            <div className="py-10 text-center text-slate-400 space-y-1">
              <Search className="w-8 h-8 mx-auto text-slate-300" />
              <p className="font-bold text-slate-700 text-sm">Tidak ada hasil pencarian</p>
              <p className="text-xs">Coba ketik kata kunci yang lebih umum</p>
            </div>
          ) : (
            <div>
              <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                {trimmed ? 'Hasil Pencarian Terkait' : 'Aksi Cepat & Navigasi'}
              </div>

              {flatItems.map((item, idx) => {
                const isSelected = selectedIndex === idx;

                return (
                  <div
                    key={item.id}
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className={`font-bold text-xs sm:text-sm truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                          {item.title}
                        </p>
                        {item.subtitle && (
                          <p className={`text-[11px] truncate ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-white/20 text-white">
                          <span>Buka</span>
                          <CornerDownLeft className="w-3 h-3" />
                        </span>
                      ) : (
                        <ArrowRight className="w-4 h-4 text-slate-300" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px]">↑</kbd>
              <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px]">↓</kbd>
              <span>Navigasi</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded font-mono text-[10px]">Enter</kbd>
              <span>Pilih</span>
            </span>
          </div>
          <span>Apotek Sehat Bersama</span>
        </div>
      </div>
    </div>
  );
};
